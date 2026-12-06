export default {
  hook(s) {
    const { top, h } = s.safe;
    s.title('F-16 DOWN', { y: top + h * 0.22, size: 76, color: 'red', at: -1 });
    s.subtitle('Strait of Hormuz Rescue', { y: top + h * 0.30, size: 40, at: 0.5 });
    s.icon('radar', { x: s.cx, y: top + h * 0.50, size: 140, color: 'blue', at: 'down' });
    s.box('Robot Boat Reached Pilot First', {
      id: 'first_card',
      x: s.cx,
      y: top + h * 0.72,
      w: 720,
      h: 110,
      size: 38,
      icon: 'ship',
      color: 'accent',
      at: 'robot'
    });
  },

  context(s) {
    const { top, h } = s.safe;
    s.title('The Incident', { y: top + h * 0.18, size: 68, at: 0 });
    s.box('Location: Coast of Oman\nHeightened Regional Alert', {
      id: 'loc',
      x: s.cx,
      y: top + h * 0.40,
      w: 740,
      h: 150,
      size: 36,
      icon: 'map-pin',
      color: 'blue',
      at: 'pilot'
    });
    s.box('Cause: Friendly Fire Probe\nInvestigating System Failure', {
      id: 'cause',
      x: s.cx,
      y: top + h * 0.64,
      w: 740,
      h: 150,
      size: 36,
      icon: 'shield-alert',
      color: 'orange',
      at: '#probe'
    });
    s.arrow('loc', 'cause', { label: 'inquiry', dashed: true, at: 'investigating' });
  },

  mechanism(s) {
    const { top, h } = s.safe;
    s.title('Rescue Sequence', { y: top + h * 0.16, size: 68, at: 0 });
    s.box('1. Pilot Ejection', {
      id: 'step1',
      x: s.cx,
      y: top + h * 0.32,
      w: 680,
      h: 110,
      size: 36,
      icon: 'plane',
      color: 'muted',
      at: 0.2
    });
    s.box('2. Drone Boat Secures', {
      id: 'step2',
      x: s.cx,
      y: top + h * 0.52,
      w: 680,
      h: 110,
      size: 36,
      icon: 'ship',
      color: 'accent',
      at: 'autonomous'
    });
    s.box('3. Air Force Extraction', {
      id: 'step3',
      x: s.cx,
      y: top + h * 0.72,
      w: 680,
      h: 110,
      size: 36,
      icon: 'shield-check',
      color: 'green',
      at: 'helicopter'
    });
    s.arrow('step1', 'step2', { at: '#secure' });
    s.arrow('step2', 'step3', { at: 'extracted' });
  },

  proof_or_impact(s) {
    const { top, h } = s.safe;
    s.title('Proven Track Record', { y: top + h * 0.18, size: 68, at: 0 });
    s.box('June 2026\n2 Army Aviators Rescued', {
      id: 'june',
      x: s.cx,
      y: top + h * 0.38,
      w: 720,
      h: 140,
      size: 36,
      icon: 'anchor',
      color: 'blue',
      at: 'second'
    });
    s.box('December 2026\n1 F-16 Fighter Pilot Rescued', {
      id: 'dec',
      x: s.cx,
      y: top + h * 0.56,
      w: 720,
      h: 140,
      size: 36,
      icon: 'ship',
      color: 'accent',
      at: 'region'
    });
    s.box('Zero Enemy Missile Flashes Detected', {
      id: 'intel',
      x: s.cx,
      y: top + h * 0.74,
      w: 720,
      h: 110,
      size: 32,
      icon: 'shield-alert',
      color: 'purple',
      at: '#intel'
    });
  },

  takeaway(s) {
    const { top, h } = s.safe;
    s.title('The New Era', { y: top + h * 0.20, size: 76, at: 0 });
    s.icon('shield-check', { x: s.cx, y: top + h * 0.42, size: 140, color: 'accent', at: 'experiment' });
    s.box('Autonomous Naval Rescue\nSaving Lives in Contested Waters', {
      id: 'final_card',
      x: s.cx,
      y: top + h * 0.68,
      w: 740,
      h: 170,
      size: 36,
      color: 'green',
      at: '#saving'
    });
    s.annotate('final_card', { type: 'box', color: 'accent', at: 'contested' });
  }
};