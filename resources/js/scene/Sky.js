import * as THREE from 'three';
import { add, basic, group, radialTexture } from './utils.js';

/**
 * Sky dome, stars, sun and moon. Everything blends between day and night
 * through a single dayFactor (1 = day, 0 = night).
 */
export function createSky() {
  const root = group(null, { name: 'sky' });

  const uniforms = {
    uTop: { value: new THREE.Color('#5aa7e0') },
    uMid: { value: new THREE.Color('#a9d9f2') },
    uBottom: { value: new THREE.Color('#ffdcb8') },
  };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(110, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms,
      vertexShader: /* glsl */`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uBottom;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, -1.0, 1.0);
          vec3 col = mix(uBottom, uMid, smoothstep(-0.08, 0.28, h));
          col = mix(col, uTop, smoothstep(0.22, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }`,
    })
  );
  dome.renderOrder = -10;
  root.add(dome);

  // ---- stars ---------------------------------------------------------------
  const starCount = 380;
  const positions = new Float32Array(starCount * 3);
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < starCount; i++) {
    const az = rnd() * Math.PI * 2;
    const el = Math.asin(0.05 + rnd() * 0.95);
    const r = 100;
    positions[i * 3] = Math.cos(el) * Math.cos(az) * r;
    positions[i * 3 + 1] = Math.sin(el) * r;
    positions[i * 3 + 2] = Math.cos(el) * Math.sin(az) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const starMat = new THREE.PointsMaterial({
    size: 1.5,
    map: radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 32),
    transparent: true,
    opacity: 0,
    depthWrite: false,
    sizeAttenuation: true,
    color: 0xfff6dc,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  root.add(stars);

  // ---- sun / moon ----------------------------------------------------------
  const sunDir = new THREE.Vector3(-0.46, 0.5, -0.73).normalize();
  const moonDir = new THREE.Vector3(0.42, 0.46, -0.78).normalize();

  const glowTex = radialTexture('rgba(255,248,220,1)', 'rgba(255,240,200,0)', 256);
  const sunGroup = group(root);
  sunGroup.position.copy(sunDir.clone().multiplyScalar(92));
  const sunGlow = add(sunGroup, new THREE.PlaneGeometry(60, 60), new THREE.MeshBasicMaterial({
    map: glowTex, transparent: true, opacity: 0.85, depthWrite: false, depthTest: false, fog: false,
    blending: THREE.AdditiveBlending,
  }), { cast: false, receive: false });
  sunGlow.renderOrder = -8;
  const sunDisc = add(sunGroup, new THREE.CircleGeometry(9, 40), basic(0xfff4d6, { depthWrite: false, depthTest: false, fog: false }), { cast: false, receive: false });
  sunDisc.renderOrder = -7;
  sunGroup.lookAt(0, 0, 0);
  add(sunGroup, new THREE.CircleGeometry(3.4, 28), basic(0xffe9b5, { transparent: true, opacity: 0.55, depthWrite: false, depthTest: false, fog: false }), { pos: [-2.4, 1.8, 0.1], cast: false, receive: false });

  const moonGroup = group(root);
  moonGroup.position.copy(moonDir.clone().multiplyScalar(92));
  moonGroup.lookAt(0, 0, 0);
  const moonGlow = add(moonGroup, new THREE.PlaneGeometry(34, 34), new THREE.MeshBasicMaterial({
    map: radialTexture('rgba(200,214,255,1)', 'rgba(200,214,255,0)', 128), transparent: true, opacity: 0,
    depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending,
  }), { cast: false, receive: false });
  moonGlow.renderOrder = -8;
  const moonDisc = add(moonGroup, new THREE.CircleGeometry(6, 36), basic(0xfff8e4, { transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false }), { cast: false, receive: false });
  moonDisc.renderOrder = -7;
  const moonCraterMat = basic(0xe9dfc6, { transparent: true, opacity: 0, depthWrite: false, depthTest: false, fog: false });
  [[-1.6, 1.2, 1.5], [1.8, -0.6, 1.0], [-0.4, -2.2, 0.8], [2.2, 2.0, 0.7]].forEach(([x, y, r]) => {
    const c = add(moonGroup, new THREE.CircleGeometry(r, 16), moonCraterMat, { pos: [x, y, 0.05], cast: false, receive: false });
    c.renderOrder = -6;
  });

  // ---- palettes ------------------------------------------------------------
  const dayTop = new THREE.Color('#5aa7e0');
  const dayMid = new THREE.Color('#a9d9f2');
  const dayBottom = new THREE.Color('#ffdcb8');
  const nightTop = new THREE.Color('#101636');
  const nightMid = new THREE.Color('#2a2f6b');
  const nightBottom = new THREE.Color('#6a4b86');

  function setDayFactor(f) {
    const n = 1 - f;
    uniforms.uTop.value.copy(nightTop).lerp(dayTop, f);
    uniforms.uMid.value.copy(nightMid).lerp(dayMid, f);
    uniforms.uBottom.value.copy(nightBottom).lerp(dayBottom, f);
    starMat.opacity = Math.pow(n, 1.4);
    sunGroup.visible = f > 0.03;
    sunGlow.material.opacity = 0.85 * f;
    sunDisc.material.opacity = f;
    moonGroup.visible = n > 0.03;
    moonGlow.material.opacity = 0.8 * n;
    moonDisc.material.opacity = n;
    moonCraterMat.opacity = n * 0.6;
    stars.rotation.y = (1 - f) * 0.0;
  }

  return {
    group: root,
    setDayFactor,
    update(dt, t) {
      stars.rotation.y = t * 0.004;
      sunGlow.rotation.z = t * 0.02;
    },
  };
}
