export default {
  hook(s) {
    const { top, h } = s.safe;
    s.box('F-16 DOWN', {
      id: 'alert',
      x: s.cx,
      y: top + h * 0.28,
      w: 620,
      h: 120,
      size: 56,
      color: 'red',
      at: -1,
    });
    s.icon('radio', {
      id: 'radar',
      x: s.cx,
      y: top + h * 0.50,
      size: 140,
      color: 'accent',
      at: 0,
    });
    s.box('Robot Boat First on Scene', {
      id: 'boat_box',
      x: s.cx,
      y: top + h * 0.72,
      w: 720,
      h: 110,
      size: 46,
      icon: 'ship',
      color: 'teal',
      at: '#boat',
    });
  },

  context(s) {
    const { top, h } = s.safe;
    s.title('Incident Off Oman', {
      y: top + h * 0.18,
      size: 58,
      at: 0,
    });
    s.box('Location: Coast of Oman', {
      id: 'loc',
      x: s.cx,
      y: top + h * 0.42,
      w: 720,
      h: 130,
      size: 44,
      icon: 'map-pin',
      color: 'blue',
      at: 0.2,
    });
    s.box('Cause: Friendly Fire Probe', {
      id: 'probe',
      x: s.cx,
      y: top + h * 0.65,
      w: 720,
      h: 130,
      size: 44,
      icon: 'alert-triangle',
      color: 'orange',
      at: '#investigate',
    });
  },

  mechanism(s) {
    const { top, h } = s.safe;
    s.title('Rescue Sequence', {
      y: top + h * 0.15,
      size: 54,
      at: 0,
    });
    s.box('1. Pilot Ejects at Sea', {
      id: 'step1',
      x: s.cx,
      y: top + h * 0.32,
      w: 680,
      h: 100,
      size: 42,
      icon: 'plane',
      color: 'muted',
      at: 0.2,
    });
    s.box('2. Drone Boat Secures', {
      id: 'step2',
      x: s.cx,
      y: top + h * 0.52,
      w: 680,
      h: 100,
      size: 42,
      icon: 'ship',
      color: 'teal',
      at: '#boat',
    });
    s.box('3. Air Force Extracts', {
      id: 'step3',
      x: s.cx,
      y: top + h * 0.72,
      w: 680,
      h: 100,
      size: 42,
      icon: 'shield-check',
      color: 'green',
      at: '#rescue',
    });
    s.arrow('step1', 'step2', { at: '#boat' });
    s.arrow('step2', 'step3', { at: '#rescue' });
  },

  proof_or_impact(s) {
    const { top, h } = s.safe;
    s.title('2026 Drone Rescues', {
      y: top + h * 0.16,
      size: 56,
      at: 0,
    });
    s.box('June 2026: 2 Army Aviators', {
      id: 'case1',
      x: s.cx,
      y: top + h * 0.38,
      w: 720,
      h: 120,
      size: 42,
      icon: 'shield',
      color: 'blue',
      at: 0.2,
    });
    s.box('Dec 2026: 1 F-16 Pilot', {
      id: 'case2',
      x: s.cx,
      y: top + h * 0.58,
      w: 720,
      h: 120,
      size: 42,
      icon: 'plane',
      color: 'teal',
      at: 1.5,
    });
    s.box('Zero Enemy Missiles Detected', {
      id: 'radar_box',
      x: s.cx,
      y: top + h * 0.78,
      w: 720,
      h: 110,
      size: 40,
      icon: 'crosshair',
      color: 'accent',
      at: '#radar',
    });
  },

  takeaway(s) {
    const { top, h } = s.safe;
    s.icon('shield-check', {
      id: 'shield_icon',
      x: s.cx,
      y: top + h * 0.35,
      size: 150,
      color: 'green',
      at: 0,
    });
    s.box('Autonomous Rescue Is Here', {
      id: 'verdict',
      x: s.cx,
      y: top + h * 0.60,
      w: 760,
      h: 130,
      size: 46,
      color: 'accent',
      at: 0.3,
    });
    s.note('Saving lives in contested waters', {
      x: s.cx,
      y: top + h * 0.75,
      size: 38,
      at: '#active',
    });
  },
};