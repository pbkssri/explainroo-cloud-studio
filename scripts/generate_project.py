import os
import re
import sys
import json
import glob
import time
import subprocess
from google import genai
from google.genai import types

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])


def load_doc(args):
    res = subprocess.run(
        ["node", "bin/explainroo.js", *args],
        capture_output=True,
        text=True,
        timeout=30,
    )
    return (res.stdout or "").strip()


with open("AGENTS.md", "r", encoding="utf-8") as f:
    EXPLAINROO_RULES = f.read()

SCENE_API_DOCS = load_doc(["docs", "scene-api"])
WRITING_DOCS = load_doc(["docs", "writing"])
TROUBLESHOOTING_DOCS = load_doc(["docs", "troubleshooting"])

SYSTEM_PROMPT = f"""
You are an expert Explainroo video producer. Your job is to convert a raw topic into three valid Explainroo files: `video.json`, `script.md`, and `scenes.js`.

=== AGENTS.md ===
{EXPLAINROO_RULES}

=== explainroo docs scene-api ===
{SCENE_API_DOCS}

=== explainroo docs writing ===
{WRITING_DOCS}

=== explainroo docs troubleshooting ===
{TROUBLESHOOTING_DOCS}

CRITICAL OUTPUT FORMAT:
Return ONLY valid JSON with three keys: "video_json", "script_md", and "scenes_js".
- "video_json": string containing valid JSON (e.g. {{"title": "...", "theme": "midnight", "voice": "af_heart", "size": "9:16", "captions": "auto", "watermark": false}}). Omit "targetSeconds" unless you match it within 0.5s.
- "script_md": string starting IMMEDIATELY on line 1 with a `## scene-id` heading (for example `## hook`, `## context`, `## mechanism`, `## proof_or_impact`, `## takeaway`). Never put any title, intro text, or `[scene:id]` tags before or inside `script.md`. Use simple spoken words (avoid hard-to-recognize proper nouns or wrap them in `{{shown|spoken}}` per the writing docs). Keep total narration around 90-115 words across 5 scenes.
- "scenes_js": string containing valid JavaScript using ONLY the exact methods and options documented in `explainroo docs scene-api` above. Never invent scene methods like `scene.badge`, `scene.card`, or `scene.flow` if they are not in `scene-api`.
"""


def strip_code_fences(text: str) -> str:
    text = text.strip()
    if text.startswith("```"):
        text = re.sub(r"^```(?:json)?\s*", "", text)
        text = re.sub(r"\s*```$", "", text)
    return text.strip()


def call_gemini_with_retry(prompt: str) -> dict:
    last_exc = None
    for api_try in range(1, 6):
        try:
            response = client.models.generate_content(
                model="gemini-3.8-flash",
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=SYSTEM_PROMPT,
                    response_mime_type="application/json",
                    temperature=0.3,
                ),
            )
            raw = strip_code_fences(response.text or "")
            data = json.loads(raw)
            for key in ("video_json", "script_md", "scenes_js"):
                if key not in data or not data[key]:
                    raise ValueError(f"Missing or empty key in model output: {key}")
            if isinstance(data["video_json"], str):
                json.loads(data["video_json"])
            return data
        except Exception as exc:
            last_exc = exc
            msg = str(exc)
            if "503" in msg or "429" in msg or "UNAVAILABLE" in msg or "RESOURCE_EXHAUSTED" in msg:
                wait_s = min(30, 5 * api_try)
                print(f"  [API RETRY {api_try}/5] Transient API error, waiting {wait_s}s: {msg[:200]}")
                time.sleep(wait_s)
                continue
            raise
    raise last_exc


def generate_files(topic_text: str, error_feedback: str = "") -> dict:
    prompt = f"Create a complete 45-55 second vertical (9:16) explainer video for this topic:\n\n{topic_text}"
    if error_feedback:
        prompt += f"\n\nPREVIOUS ATTEMPT FAILED `explainroo check` WITH THESE ERRORS. FIX EVERY ONE OF THEM:\n{error_feedback}"
    return call_gemini_with_retry(prompt)


def main():
    topic_files = sorted(glob.glob("topics/*.txt"))
    if not topic_files:
        print("No topic files found.")
        return

    failed_topics = []

    for topic_path in topic_files:
        slug = re.sub(r"[^a-zA-Z0-9_-]", "_", os.path.splitext(os.path.basename(topic_path))[0]).lower()
        project_dir = os.path.join("projects", slug)

        if os.path.exists(os.path.join(project_dir, ".rendered")):
            print(f"Skipping already rendered project: {slug}")
            continue

        with open(topic_path, "r", encoding="utf-8") as f:
            topic_text = f.read().strip()

        if not topic_text:
            print(f"Skipping empty topic file: {topic_path}")
            continue

        print(f"Generating Explainroo project for topic: {slug}")
        os.makedirs(project_dir, exist_ok=True)
        error_feedback = ""
        passed = False

        for attempt in range(1, 5):
            print(f"  Attempt {attempt}/4 generating files...")
            try:
                files = generate_files(topic_text, error_feedback)
                video_cfg = (
                    json.loads(files["video_json"])
                    if isinstance(files["video_json"], str)
                    else dict(files["video_json"])
                )
                video_cfg["watermark"] = False
                with open(os.path.join(project_dir, "video.json"), "w", encoding="utf-8") as f:
                    json.dump(video_cfg, f, indent=2)
                with open(os.path.join(project_dir, "script.md"), "w", encoding="utf-8") as f:
                    f.write(files["script_md"].lstrip())
                with open(os.path.join(project_dir, "scenes.js"), "w", encoding="utf-8") as f:
                    f.write(files["scenes_js"])
            except Exception as exc:
                error_feedback = f"Generation/JSON error: {exc}"
                print(f"  [RETRY] {error_feedback}")
                time.sleep(2)
                continue

            res = subprocess.run(
                ["node", "bin/explainroo.js", "check", project_dir],
                capture_output=True,
                text=True,
                timeout=300,
            )
            if res.returncode == 0:
                print(f"  [PASS] {slug} passed explainroo check!")
                passed = True
                break
            else:
                combined = ((res.stderr or "") + "\n" + (res.stdout or "")).strip()
                error_feedback = combined[:2000]
                print(f"  [RETRY] Check failed:\n{error_feedback}")

        if not passed:
            print(f"  [ERROR] {slug} failed validation after 4 attempts.")
            failed_topics.append(slug)

    if failed_topics:
        print(f"Failed topics: {', '.join(failed_topics)}")
        sys.exit(1)


if __name__ == "__main__":
    main()
