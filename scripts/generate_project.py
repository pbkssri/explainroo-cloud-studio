import os
import re
import sys
import json
import glob
import subprocess
from google import genai
from google.genai import types

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

with open("AGENTS.md", "r", encoding="utf-8") as f:
    EXPLAINROO_RULES = f.read()

SYSTEM_PROMPT = f"""
You are an expert Explainroo video producer. Your job is to convert a raw topic into three valid Explainroo files: `video.json`, `script.md`, and `scenes.js`.

Follow these strict Explainroo framework rules:
{EXPLAINROO_RULES}

CRITICAL OUTPUT FORMAT:
Return ONLY valid JSON with three keys: "video_json", "script_md", and "scenes_js".
- "video_json": string containing valid JSON (e.g. {{"title": "...", "voice": "af_heart", "fps": 30}})
- "script_md": string containing the narration with [scene:id] markers matching scenes.js
- "scenes_js": string containing valid ES module JavaScript exporting the scenes array/object required by Explainroo. Do NOT reference external local images unless standard shapes/text are used.
"""

def generate_files(topic_text, error_feedback=""):
    prompt = f"Create a complete 45-60 second vertical (9:16) explainer video for this topic:\n\n{topic_text}"
    if error_feedback:
        prompt += f"\n\nPREVIOUS ATTEMPT FAILED `explainroo check` WITH THIS ERROR. FIX IT:\n{error_feedback}"

    response = client.models.generate_content(
        model="gemini-2.5-pro",
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            temperature=0.4,
        ),
    )
    return json.loads(response.text)

def main():
    topic_files = sorted(glob.glob("topics/*.txt"))
    if not topic_files:
        print("No topic files found.")
        return

    for topic_path in topic_files:
        slug = re.sub(r"[^a-zA-Z0-9_-]", "_", os.path.splitext(os.path.basename(topic_path))[0]).lower()
        project_dir = os.path.join("projects", slug)

        if os.path.exists(os.path.join(project_dir, ".rendered")):
            print(f"Skipping already rendered project: {slug}")
            continue

        print(f"Generating Explainroo project for topic: {slug}")
        with open(topic_path, "r", encoding="utf-8") as f:
            topic_text = f.read().strip()

        os.makedirs(project_dir, exist_ok=True)
        error_feedback = ""

        for attempt in range(1, 4):
            print(f"  Attempt {attempt} generating files...")
            files = generate_files(topic_text, error_feedback)

            with open(os.path.join(project_dir, "video.json"), "w", encoding="utf-8") as f:
                f.write(files["video_json"] if isinstance(files["video_json"], str) else json.dumps(files["video_json"], indent=2))
            with open(os.path.join(project_dir, "script.md"), "w", encoding="utf-8") as f:
                f.write(files["script_md"])
            with open(os.path.join(project_dir, "scenes.js"), "w", encoding="utf-8") as f:
                f.write(files["scenes_js"])

            res = subprocess.run(
                ["node", "bin/explainroo.js", "check", project_dir],
                capture_output=True, text=True
            )
            if res.returncode == 0:
                print(f"  [PASS] {slug} passed explainroo check!")
                break
            else:
                error_feedback = (res.stderr or res.stdout)[-1000:]
                print(f"  [RETRY] Check failed: {error_feedback}")
                if attempt == 3:
                    print(f"  [ABORT] {slug} failed validation after 3 attempts.")
                    sys.exit(1)

if __name__ == "__main__":
    main()
