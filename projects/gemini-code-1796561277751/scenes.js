export default {
  hook(s) {
    s.icon('plane', { id: 'jet', x: s.cx, y: s.safe.top + s.safe.h * 0.25, size: 120, color: 'accent', at: -1 });
    s.text('F-16 DOWN', { x: s.cx, y: s.safe.top + s.safe.h * 0.40, size: 76, bold: true, color: 'red', at: -1 });
    s.text('Strait of Hormuz', { x: s.cx, y: s.safe.top + s.safe.h * 0.49, size: 44, color: 'muted', at: 'Hormuz' });
    s.box('Robot Boat First Responder', { id: 'boat', x: s.cx, y: s.safe.top + s.safe.h * 0.70, size: 40, icon: 'ship', color: 'teal', at: 'robot' });
  },

  context(s) {
    s.text('Mission Investigation', { x: s.cx, y: s.safe.top + s.safe.h * 0.18, size: 52, bold: true, at: 0 });
    s.box('Location: Coast of Oman', { id: 'loc', x: s.cx, y: s.safe.top + s.safe.h * 0.38, w: 720, h: 140, icon: 'map-pin', color: 'blue', at: 'Oman' });
    s.box('Cause: Friendly Fire Inquiry', { id: 'cause', x: s.cx, y: s.safe.top + s.safe.h * 0.60, w: 720, h: 140, icon: 'alert-triangle', color: 'orange', at: 'friendly' });
    s.annotate('cause', { type: 'highlight', color: 'orange', at: 'missiles' });
  },

  mechanism(s) {
    s.text('Autonomous Rescue Operation', { x: s.cx, y: s.safe.top + s.safe.h * 0.12, size: 48, bold: true, at: 0 });
    s.box('1. Pilot Ejection', { id: 'n1', x: s.cx, y: s.safe.top + s.safe.h * 0.28, w: 680, h: 110, icon: 'user', color: 'muted', at: 0.3 });
    s.box('2. Drone Boat Secures', { id: 'n2', x: s.cx, y: s.safe.top + s.safe.h * 0.50, w: 680, h: 110, icon: 'ship', color: 'teal', at: 'drone' });
    s.box('3. Air Force Extraction', { id: 'n3', x: s.cx, y: s.safe.top + s.safe.h * 0.72, w: 680, h: 110, icon: 'shield', color: 'accent', at: 'rescue' });
    s.arrow('n1', 'n2', { label: 'navigates', at: 'navigated' });
    s.arrow('n2', 'n3', { label: 'hands off', at: 'pickup' });
  },

  proof_or_impact(s) {
    s.text('Record in Contested Waters', { x: s.cx, y: s.safe.top + s.safe.h * 0.15, size: 50, bold: true, at: 0 });
    s.box('June 2026: 2 Aviators Rescued', { id: 'b1', x: s.cx, y: s.safe.top + s.safe.h * 0.36, w: 760, h: 130, icon: 'life-buoy', color: 'blue', at: 'second' });
    s.box('December 2026: F-16 Pilot', { id: 'b2', x: s.cx, y: s.safe.top + s.safe.h * 0.54, w: 760, h: 130, icon: 'plane', color: 'green', at: 'vessel' });
    s.box('No Hostile Missiles Detected', { id: 'b3', x: s.cx, y: s.safe.top + s.safe.h * 0.74, w: 760, h: 120, icon: 'shield-check', color: 'teal', at: 'detected' });
  },

  takeaway(s) {
    s.icon('shield-check', { id: 'shield', x: s.cx, y: s.safe.top + s.safe.h * 0.30, size: 140, color: 'teal', at: 0 });
    s.text('Proven Autonomous Rescue', { x: s.cx, y: s.safe.top + s.safe.h * 0.48, size: 54, bold: true, color: 'ink', at: 0 });
    s.box('Saving Lives in Contested Waters', { x: s.cx, y: s.safe.top + s.safe.h * 0.65, w: 760, h: 130, icon: 'anchor', color: 'accent', at: 'saving' });
  }
};