export default {
  hook(scene) {
    scene.badge('Naval Alert', { at: 'American' });
    scene.title('F-16 Down Near Hormuz', { at: 'Hormuz' });
    scene.stat('FIRST ON SCENE', { label: 'Autonomous Drone Boat', at: 'robot' });
  },
  context(scene) {
    scene.title('Ejection Off Oman Coast');
    scene.card({
      title: 'Incident Report',
      items: [
        { label: 'Location', value: 'Coast of Oman' },
        { label: 'Cause', value: 'Friendly Fire Inquiry' }
      ],
      at: 'ejected'
    });
  },
  mechanism(scene) {
    scene.title('Autonomous Extraction', { at: 'risking' });
    scene.flow([
      { title: 'Pilot Ejects', subtitle: 'Splashdown in Gulf' },
      { title: 'Drone Boat Secures', subtitle: 'Saronic USV reaches site' },
      { title: 'Air Force Extracts', subtitle: 'Pararescue recovery' }
    ], { at: 'Saronic' });
  },
  proof_or_impact(scene) {
    scene.title('2nd Rescue in 2026', { at: 'second' });
    scene.grid([
      { title: 'June 2026', value: '2 Army Aviators' },
      { title: 'December 2026', value: '1 F-16 Pilot' }
    ], { at: 'Corsair' });
  },
  takeaway(scene) {
    scene.badge('The Future of SAR', { at: 'Autonomous' });
    scene.title('Autonomous Boats Save Lives', { at: 'drones' });
    scene.card({
      title: 'Mission Proven',
      body: 'Unmanned surface craft protect rescue teams while rapidly securing downed pilots.',
      at: 'actively'
    });
  }
};
