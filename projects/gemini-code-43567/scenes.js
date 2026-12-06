export default {
  hook(s) {
    s.box('F-16 DOWN', {
      id: 'status',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.35,
      w: 700,
      h: 180,
      size: 64,
      color: 'red',
      icon: 'alert-triangle',
      iconColor: 'red',
      at: -1,
    });
    s.text('Strait of Hormuz', {
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.48,
      size: 42,
      color: 'muted',
      at: 0,
    });
    s.icon('ship', {
      id: 'boat',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.65,
      size: 160,
      color: 'accent',
      bg: 'circle',
      at: '#robot',
      label: 'Robot Boat First on Scene',
      labelSize: 44,
    });
  },

  context(s) {
    s.title('Incident Report', { y: s.safe.top + s.safe.h * 0.22, size: 56, at: 0 });
    s.box('Coast of Oman\nDecember 4 Ejection', {
      id: 'loc',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.42,
      w: 800,
      h: 200,
      size: 44,
      icon: 'map-pin',
      color: 'blue',
      at: 0,
    });
    s.box('Friendly Fire Inquiry\nInvestigating Cause', {
      id: 'cause',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.62,
      w: 800,
      h: 200,
      size: 44,
      icon: 'help-circle',
      color: 'orange',
      at: '#probe',
    });
  },

  mechanism(s) {
    s.title('Rescue Sequence', { y: s.safe.top + s.safe.h * 0.16, size: 54, at: 0 });
    s.box('Pilot Ejects in Water', {
      id: 'step1',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.32,
      w: 760,
      h: 120,
      size: 40,
      icon: 'user',
      color: 'blue',
      at: 0,
    });
    s.box('Drone Boat Secures Pilot', {
      id: 'step2',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.52,
      w: 760,
      h: 120,
      size: 40,
      icon: 'ship',
      color: 'accent',
      at: '#navigate',
    });
    s.arrow('step1', 'step2', { at: '#navigate' });
    s.box('Rescue Team Extraction', {
      id: 'step3',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.72,
      w: 760,
      h: 120,
      size: 40,
      icon: 'shield',
      color: 'green',
      at: '#extract',
    });
    s.arrow('step2', 'step3', { at: '#extract' });
  },

  proof_or_impact(s) {
    s.title('2nd Rescue in 2026', { y: s.safe.top + s.safe.h * 0.2, size: 54, at: 0 });
    s.box('June 2026\n2 Army Aviators Saved', {
      id: 'rescue1',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.38,
      w: 780,
      h: 180,
      size: 42,
      icon: 'check-circle',
      color: 'teal',
      at: 0,
    });
    s.box('December 2026\n1 F-16 Pilot Secured', {
      id: 'rescue2',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.58,
      w: 780,
      h: 180,
      size: 42,
      icon: 'check-circle',
      color: 'accent',
      at: '#rescued',
    });
    s.note('No enemy missile flash detected', {
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.74,
      size: 36,
      at: '#rescued',
    });
  },

  takeaway(s) {
    s.icon('shield-check', {
      id: 'shield',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.32,
      size: 140,
      color: 'green',
      bg: 'circle',
      at: 0,
    });
    s.box('Operational Search & Rescue', {
      id: 'status',
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.5,
      w: 800,
      h: 150,
      size: 44,
      color: 'accent',
      at: 0,
    });
    s.text('Autonomous boats are now active\nin contested waters.', {
      x: s.cx,
      y: s.safe.top + s.safe.h * 0.66,
      size: 44,
      align: 'center',
      at: '#active',
    });
  }
};