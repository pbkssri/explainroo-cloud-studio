export default {
  hook(s) {
    s.badge('URGENT INCIDENT', { x: 'center', y: 320, enter: 'fade' });
    s.text('F-16 Down Near Hormuz', {
      x: 'center',
      y: 450,
      size: 54,
      weight: 'bold',
      align: 'center',
      enter: 'slide-up'
    });
    s.stat('F-16 DOWN', 'Strait of Hormuz Splashdown', {
      x: 'center',
      y: 800,
      size: 68,
      on: 'Hormuz',
      enter: 'pop'
    });
    s.badge('AUTONOMOUS BOAT FIRST ON SCENE', {
      x: 'center',
      y: 1350,
      on: 'robot',
      enter: 'slide-up'
    });
  },

  context(s) {
    s.badge('CRITICAL SITUATION', { x: 'center', y: 320 });
    s.text('Ejection Off Oman Coast', {
      x: 'center',
      y: 440,
      size: 50,
      weight: 'bold',
      align: 'center'
    });
    s.card('Location', 'Coast of Oman · Regional Tensions', {
      x: 'center',
      y: 720,
      width: 820,
      on: 'Oman',
      enter: 'slide-up'
    });
    s.card('Investigation', 'Friendly Fire Probe Underway', {
      x: 'center',
      y: 1120,
      width: 820,
      on: 'friendly',
      enter: 'slide-up'
    });
  },

  mechanism(s) {
    s.badge('AUTONOMOUS RESCUE PROTOCOL', { x: 'center', y: 280 });
    s.text('Eject -> Drone Boat -> Rescue', {
      x: 'center',
      y: 400,
      size: 46,
      weight: 'bold',
      align: 'center'
    });
    s.steps([
      '1. Pilot Ejection in Contested Waters',
      '2. Saronic Drone Boat Reaches Pilot',
      '3. US Air Force Completes Extraction'
    ], {
      x: 'center',
      y: 700,
      width: 840,
      on: 'Saronic',
      enter: 'fade'
    });
  },

  proof(s) {
    s.badge('OPERATIONAL TRACK RECORD', { x: 'center', y: 300 });
    s.text('2nd Drone Boat Rescue in 2026', {
      x: 'center',
      y: 420,
      size: 50,
      weight: 'bold',
      align: 'center'
    });
    s.card('June 2026 Incident', '2 Army Aviators Rescued by Drone USV', {
      x: 'center',
      y: 720,
      width: 820,
      on: 'second',
      enter: 'slide-up'
    });
    s.card('December 2026 Incident', '1 F-16 Pilot Secured Off Oman', {
      x: 'center',
      y: 1100,
      width: 820,
      on: 'Corsair',
      enter: 'slide-up'
    });
  },

  takeaway(s) {
    s.badge('THE FUTURE OF COMBAT SAR', { x: 'center', y: 340, enter: 'pop' });
    s.text('Autonomous Boats Save Lives', {
      x: 'center',
      y: 460,
      size: 52,
      weight: 'bold',
      align: 'center'
    });
    s.card(
      'No Longer Experimental',
      'Unmanned drone boats act immediately in contested seas without endangering additional search crews.',
      {
        x: 'center',
        y: 850,
        width: 860,
        on: 'experimental',
        enter: 'slide-up'
      }
    );
    s.badge('READY IN COMBAT THEATERS', {
      x: 'center',
      y: 1360,
      on: 'saving',
      enter: 'fade'
    });
  }
};
