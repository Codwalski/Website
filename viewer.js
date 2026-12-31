import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import bytes from './model/aircraft.glb';

// Display colors under the hero lighting, keyed by Blender material.
const palette = {
  Birch: 0xb28555, Walnut: 0x815931, Carbon: 0x383539,
  Rubber: 0x222124, Anodised: 0x626164, 'Machined aluminium': 0xaaa6a2,
  Brass: 0xaa8132, PCB: 0x27342a, Connector: 0x243484,
  Orchid: 0xb584b0, Straw: 0xc8c58f, 'Amber film': 0xdfca9c,
  'Rotor envelope': 0x999694
};

function finish(mat) {
  mat.color.setHex(palette[mat.name] ?? mat.color.getHex());
  mat.metalness *= .55;
  mat.roughness = .56;
  if (mat.transparent) {
    mat.depthWrite = false;
    mat.opacity = mat.name === 'Amber film' ? .38 : .10;
  }
  if (mat.name === 'Carbon') {
    // Diagonal fiber bands in model coordinates so the weave stays on the tubes.
    mat.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec3 pointOnTube;\n' +
        shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n pointOnTube = position;');
      shader.fragmentShader = 'varying vec3 pointOnTube;\n' +
        shader.fragmentShader.replace('#include <color_fragment>', `
          #include <color_fragment>
          float along = pointOnTube.x + pointOnTube.z;
          float weave = sin(40.0 * (along + 1.5 * pointOnTube.y))
                      * cos(25.0 * (along - 1.5 * pointOnTube.y));
          diffuseColor.rgb *= 1.03 + .98 * weave;
        `);
    };
  }
}

async function init() {
  const frame = document.querySelector('#airframe');
  const canvas = frame.querySelector('canvas');
  const renderer = new T.WebGLRenderer({ canvas, antialias:true, alpha:true });
  const scene = new T.Scene();
  const model = await new GLTFLoader().parseAsync(bytes.buffer, '');
  const groups = new Map();
  const edges = [];
  const corners = [];
  // Keep small per-part bounds for framing before batching by material.
  model.scene.updateMatrixWorld();
  model.scene.traverse(part => {
    if (!part.isMesh) return;
    const mat = part.material;
    const geo = part.geometry.clone().applyMatrix4(part.matrixWorld);
    geo.deleteAttribute('uv');
    geo.computeBoundingBox();
    const { min, max } = geo.boundingBox;
    for (const x of [min.x, max.x])
      for (const y of [min.y, max.y])
        for (const z of [min.z, max.z]) corners.push(new T.Vector3(x, y, z));

    if (!groups.has(mat)) groups.set(mat, []);
    groups.get(mat).push(geo);
    if (!/Bolt|Pin|wrap|Recess|insert/.test(part.name)) {
      edges.push(new T.EdgesGeometry(geo, 34));
    }
  });
  for (const [mat, parts] of groups) {
    finish(mat);
    scene.add(new T.Mesh(mergeGeometries(parts), mat));
  }
  scene.add(new T.LineSegments(mergeGeometries(edges),
    new T.LineBasicMaterial({color:0x0d0908,transparent:true,opacity:.81})));
  scene.add(new T.HemisphereLight(0xfffbf8,0xe4dfe2,1.63));
  const key = new T.DirectionalLight(0xfffdfa,1.91);
  key.position.set(5,9,4);
  scene.add(key);

  const camera = new T.OrthographicCamera(-5,5,3,-3,.1,100);
  const { clamp, damp } = T.MathUtils;
  const homePitch = .48;
  let yaw = Math.atan2(13,12), pitch = homePitch;
  let panX = 0, panY = 0, scale = 1;
  const bounds = new T.Box3();
  const point = new T.Vector3();

  function draw() {
    camera.rotation.set(-pitch, yaw, 0, 'YXZ');
    camera.position.set(0,0,20).applyQuaternion(camera.quaternion);
    camera.updateMatrixWorld();
    bounds.makeEmpty();
    for (const corner of corners) {
      bounds.expandByPoint(point.copy(corner).applyMatrix4(camera.matrixWorldInverse));
    }
    // Steep views need extra vertical room. Limit both pan axes to the
    // remaining margins so even the tail and wheel tips stay in the frame.
    const { min, max } = bounds;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    scale = Math.max(11.42/w, (max.x-min.x+.54)/w, (max.y-min.y+.54)/h);
    const halfW = w*scale/2, halfH = h*scale/2;
    panX = clamp(panX, max.x-halfW+.25, min.x+halfW-.25);
    const lift = .46 * Math.cos(pitch);
    panY = clamp(panY, max.y-halfH+.25-lift, min.y+halfH-.25-lift);
    camera.left = panX-halfW;
    camera.right = panX+halfW;
    camera.top = panY+lift+halfH;
    camera.bottom = panY+lift-halfH;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, visible = false, drag = null;
  let last = 0, resumeAt = performance.now()+1400, request = 0;
  function schedule() {
    if (visible && !request && !paused && !drag) request = requestAnimationFrame(tick);
  }
  function tick(now) {
    request = 0;
    if (!visible || paused || drag) return;
    const dt = Math.min(.05, (now-last)/1000);
    last = now;
    if (now > resumeAt) {
      yaw += dt * .14 * Math.min(1, (now-resumeAt)/900);
      pitch = damp(pitch, homePitch, 2, dt);
      panX = damp(panX, 0, 3, dt);
      panY = damp(panY, 0, 3, dt);
      draw();
    }
    schedule();
  }
  function resumeLater() {
    resumeAt = performance.now()+3500;
    schedule();
  }
  reduced.onchange = () => { paused = reduced.matches; schedule(); };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(frame);

  canvas.oncontextmenu = event => event.preventDefault();
  canvas.onpointerdown = event => {
    if (!event.isPrimary || drag) return;
    if (event.button === 1) event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    drag = { id:event.pointerId, x:event.clientX, y:event.clientY, pan:event.button !== 0 };
  };
  canvas.onpointermove = event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (drag.pan) {
      panX -= dx*scale;
      panY += dy*scale;
    } else {
      yaw -= dx * Math.PI*2/canvas.clientWidth;
      pitch = clamp(pitch+dy*Math.PI/canvas.clientHeight, -Math.PI/2, Math.PI/2);
      panX = panY = 0;
    }
    draw();
  };
  canvas.onlostpointercapture = event => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    resumeLater();
  };
  canvas.onkeydown = event => {
    switch (event.key) {
      case ' ': paused = !paused; break;
      case 'ArrowLeft': yaw -= .15; break;
      case 'ArrowRight': yaw += .15; break;
      case 'ArrowUp': pitch = Math.min(Math.PI/2, pitch+.15); break;
      case 'ArrowDown': pitch = Math.max(-Math.PI/2, pitch-.15); break;
      default: return;
    }
    event.preventDefault();
    draw();
    if (event.key === ' ') schedule();
    else resumeLater();
  };

  function resize() {
    renderer.setPixelRatio(Math.min(2, Math.max(1.5, devicePixelRatio)));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    draw();
  }
  canvas.hidden = false;
  resize();
  const fallback = frame.querySelector('img');
  if (fallback) fallback.hidden = true;
  new ResizeObserver(resize).observe(canvas);
}
init().catch(console.error);

