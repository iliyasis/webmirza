import * as THREE from 'three';
import { add, damp, group, rbox, standard } from './utils.js';

/**
 * "Mini Mirza" — a soft chibi mascot: dark hair, mustard hoodie (customisable)
 * and teal headphones. Built entirely from primitives so it stays tiny.
 */
export function createCharacter(options = {}) {
  const root = group(null, { name: 'mini-mirza' });
  root.userData.hotspotId = 'character';

  const hoodieColor = new THREE.Color(options.hoodieColor || '#e3a43b');
  const hoodieMat = standard(hoodieColor.clone(), { roughness: 0.9 });
  const hoodieShadeMat = standard(hoodieColor.clone().multiplyScalar(0.82), { roughness: 0.92 });
  const skinMat = standard(0xf5c8a2, { roughness: 0.78 });
  const skinShadeMat = standard(0xeab48c, { roughness: 0.8 });
  const hairMat = standard(0x2d293c, { roughness: 0.72 });
  const pantsMat = standard(0x34405f, { roughness: 0.9 });
  const shoeMat = standard(0xfff1dc, { roughness: 0.85 });
  const shoeAccentMat = standard(0xe0654f, { roughness: 0.8 });
  const phoneMat = standard(0x3d7d85, { roughness: 0.55 });
  const phoneAccentMat = standard(0xf2b24c, { roughness: 0.5 });
  const eyeMat = standard(0x241f33, { roughness: 0.35 });
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const blushMat = standard(0xf29a8f, { roughness: 0.9, transparent: true, opacity: 0.55 });
  const darkMat = standard(0x3b2f3d, { roughness: 0.7 });

  // ---------- legs & shoes ----------
  const legs = group(root);
  [-1, 1].forEach((side) => {
    add(legs, new THREE.CapsuleGeometry(0.125, 0.3, 6, 12), pantsMat, { pos: [side * 0.17, 0.42, 0], cast: true });
    const shoe = add(legs, rbox(0.3, 0.2, 0.46, 0.09, 4), shoeMat, { pos: [side * 0.17, 0.11, 0.06], cast: true });
    shoe.rotation.y = side * 0.08;
    add(legs, rbox(0.31, 0.06, 0.48, 0.03), shoeAccentMat, { pos: [side * 0.17, 0.035, 0.06], cast: false });
    add(legs, rbox(0.14, 0.05, 0.02, 0.02), shoeAccentMat, { pos: [side * 0.17, 0.13, 0.29], cast: false });
  });

  // ---------- torso (hoodie) ----------
  const upper = group(root);
  const torso = add(upper, rbox(0.82, 0.78, 0.56, 0.24, 5), hoodieMat, { pos: [0, 1.02, 0], cast: true, receive: true });
  // paper-bag hem
  add(upper, rbox(0.84, 0.14, 0.58, 0.07, 3), hoodieShadeMat, { pos: [0, 0.66, 0], cast: true });
  // kangaroo pocket
  add(upper, rbox(0.46, 0.24, 0.1, 0.08, 3), hoodieShadeMat, { pos: [0, 0.9, 0.27], cast: false });
  // hood bunched behind the neck
  const hood = add(upper, new THREE.SphereGeometry(0.3, 18, 14), hoodieShadeMat, { pos: [0, 1.34, -0.18], scale: [1.35, 0.72, 0.9], cast: true });
  hood.rotation.x = 0.3;
  add(upper, rbox(0.5, 0.16, 0.24, 0.08, 3), hoodieMat, { pos: [0, 1.38, -0.06], cast: false });
  // drawstrings
  [-1, 1].forEach((side) => {
    const s = add(upper, new THREE.CapsuleGeometry(0.022, 0.2, 4, 6), whiteMat, { pos: [side * 0.11, 1.2, 0.3], rot: [0.1, 0, side * 0.12], cast: false });
    add(s, new THREE.SphereGeometry(0.04, 8, 8), whiteMat, { pos: [0, -0.13, 0], cast: false });
  });

  // ---------- arms ----------
  const makeArm = (side) => {
    const arm = group(upper, { pos: [side * 0.45, 1.28, 0] });
    add(arm, new THREE.CapsuleGeometry(0.135, 0.36, 6, 12), hoodieMat, { pos: [side * 0.04, -0.3, 0.02], cast: true });
    add(arm, new THREE.CylinderGeometry(0.15, 0.15, 0.12, 14), hoodieShadeMat, { pos: [side * 0.05, -0.52, 0.02], cast: false });
    add(arm, new THREE.SphereGeometry(0.135, 16, 14), skinMat, { pos: [side * 0.06, -0.66, 0.04], cast: true });
    // thumb nub
    add(arm, new THREE.SphereGeometry(0.055, 10, 8), skinMat, { pos: [side * -0.02, -0.64, 0.14], cast: false });
    return arm;
  };
  const armLeft = makeArm(-1);
  const armRight = makeArm(1);
  armLeft.rotation.z = -0.24;
  armRight.rotation.z = 0.24;

  // ---------- head ----------
  const head = group(upper, { pos: [0, 1.9, 0] });
  add(head, new THREE.CylinderGeometry(0.15, 0.18, 0.2, 14), skinShadeMat, { pos: [0, -0.42, 0], cast: false });
  const skull = add(head, new THREE.SphereGeometry(0.5, 32, 24), skinMat, { scale: [1, 0.94, 0.94], cast: true, receive: true });
  // ears
  [-1, 1].forEach((side) => add(head, new THREE.SphereGeometry(0.1, 12, 10), skinMat, { pos: [side * 0.49, -0.04, 0.02], scale: [0.6, 1, 0.8], cast: false }));

  // hair: back cap, top volume, fringe, side tufts
  add(head, new THREE.SphereGeometry(0.515, 28, 20), hairMat, { pos: [0, 0.07, -0.07], scale: [1.03, 0.98, 1.0], cast: true });
  const fringe = [
    { p: [-0.26, 0.25, 0.33], s: [0.24, 0.19, 0.16], r: [0, 0, 0.5] },
    { p: [-0.05, 0.31, 0.37], s: [0.26, 0.2, 0.16], r: [0, 0, 0.1] },
    { p: [0.17, 0.28, 0.35], s: [0.23, 0.19, 0.16], r: [0, 0, -0.35] },
    { p: [0.34, 0.16, 0.27], s: [0.17, 0.22, 0.15], r: [0, 0, -0.55] },
    { p: [-0.42, 0.08, 0.2], s: [0.15, 0.24, 0.16], r: [0, 0, 0.4] },
  ];
  fringe.forEach((f) => add(head, new THREE.SphereGeometry(1, 16, 12), hairMat, { pos: f.p, scale: f.s, rot: f.r, cast: false }));
  // cheeky top tuft
  const tuft = add(head, new THREE.ConeGeometry(0.1, 0.24, 8), hairMat, { pos: [0.05, 0.55, 0.05], rot: [0.1, 0, -0.35], cast: false });

  // headphones
  const bandArc = 3.05;
  const band = add(head, new THREE.TorusGeometry(0.53, 0.052, 12, 40, bandArc), phoneMat, { pos: [0, 0.03, -0.01], rot: [0, 0, (Math.PI - bandArc) / 2], cast: true });
  band.castShadow = false;
  [-1, 1].forEach((side) => {
    const cup = add(head, new THREE.CylinderGeometry(0.19, 0.19, 0.13, 22), phoneMat, { pos: [side * 0.53, 0.0, 0.0], rot: [0, 0, Math.PI / 2], cast: true });
    cup.castShadow = false;
    add(head, new THREE.CylinderGeometry(0.12, 0.12, 0.15, 20), phoneAccentMat, { pos: [side * 0.535, 0.0, 0.0], rot: [0, 0, Math.PI / 2], cast: false });
    add(head, new THREE.CylinderGeometry(0.055, 0.055, 0.17, 14), phoneMat, { pos: [side * 0.54, 0.0, 0.0], rot: [0, 0, Math.PI / 2], cast: false });
  });

  // face
  const eyeGroups = [];
  [-1, 1].forEach((side) => {
    const eye = group(head, { pos: [side * 0.175, -0.01, 0.445] });
    add(eye, new THREE.SphereGeometry(0.068, 18, 16), eyeMat, { scale: [0.9, 1.16, 0.5], cast: false });
    add(eye, new THREE.SphereGeometry(0.024, 10, 8), whiteMat, { pos: [side * -0.022, 0.035, 0.03], cast: false });
    add(eye, new THREE.SphereGeometry(0.013, 8, 6), whiteMat, { pos: [side * 0.02, -0.028, 0.03], cast: false });
    eyeGroups.push(eye);
    // eyebrow
    add(head, rbox(0.15, 0.04, 0.04, 0.02), hairMat, { pos: [side * 0.18, 0.14, 0.445], rot: [0, 0, side * 0.12], cast: false });
    // blush
    add(head, new THREE.SphereGeometry(0.085, 14, 10), blushMat, { pos: [side * 0.31, -0.1, 0.36], scale: [1.15, 0.68, 0.35], rot: [0, side * 0.55, 0], cast: false });
  });
  // nose
  add(head, new THREE.SphereGeometry(0.032, 10, 8), skinShadeMat, { pos: [0, -0.075, 0.48], cast: false });
  // smile
  const smile = add(head, new THREE.TorusGeometry(0.075, 0.02, 8, 20, Math.PI), darkMat, { pos: [0, -0.135, 0.455], rot: [0.1, 0, Math.PI], cast: false });

  // ---------- animation state ----------
  const state = {
    hover: 0,
    hoverTarget: 0,
    blinkAt: 2.2,
    wave: 0,
  };

  function setHoodieColor(hex) {
    const c = new THREE.Color(hex);
    hoodieMat.color.copy(c);
    hoodieShadeMat.color.copy(c).multiplyScalar(0.82);
  }

  /**
   * @param {number} dt seconds
   * @param {number} t elapsed seconds
   * @param {{hover?: boolean, look?: number}} [opts]
   */
  function update(dt, t, opts = {}) {
    state.hoverTarget = opts.hover ? 1 : 0;
    state.hover = damp(state.hover, state.hoverTarget, 7, dt);

    // breathing + sway
    upper.position.y = Math.sin(t * 1.5) * 0.014;
    upper.rotation.z = Math.sin(t * 0.75) * 0.016;
    upper.rotation.y = Math.sin(t * 0.45) * 0.05;
    torso.rotation.x = Math.sin(t * 1.5 + 0.5) * 0.012;

    // head tilt / nod
    head.rotation.z = Math.sin(t * 0.8) * 0.045 - state.hover * 0.06;
    head.rotation.x = Math.sin(t * 1.05) * 0.025 + state.hover * 0.04;
    head.rotation.y = Math.sin(t * 0.5 + 1) * 0.1 + state.hover * 0.08;
    tuft.rotation.z = -0.35 + Math.sin(t * 2.1) * 0.08;

    // blinking
    if (t > state.blinkAt) {
      const p = (t - state.blinkAt) / 0.16;
      const close = p < 0.5 ? p * 2 : Math.max(0, 1 - (p - 0.5) * 2);
      const sy = 1 - 0.9 * Math.min(1, close);
      eyeGroups.forEach((e) => { e.scale.y = sy; });
      if (p >= 1) {
        eyeGroups.forEach((e) => { e.scale.y = 1; });
        state.blinkAt = t + 2.6 + Math.random() * 2.8;
      }
    }

    // hover: happy smile + wave with the right arm
    state.wave = damp(state.wave, state.hover, 6, dt);
    const baseRight = 0.24;
    armRight.rotation.z = baseRight + state.wave * (2.15 + Math.sin(t * 8.5) * 0.32);
    armRight.rotation.x = -state.wave * 0.25;
    armLeft.rotation.z = -0.24 - Math.sin(t * 1.3) * 0.03 - state.wave * 0.1;
    armLeft.rotation.x = Math.sin(t * 0.9) * 0.04;
    // hands follow arms (groups already include them)
    smile.scale.setScalar(1 + state.wave * 0.25 + Math.sin(t * 1.5) * 0.03);
    root.position.y = Math.abs(Math.sin(t * 1.5)) * 0.015;
  }

  return {
    group: root,
    update,
    setHoodieColor,
    hotspotId: 'character',
  };
}
