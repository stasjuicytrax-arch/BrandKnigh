import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, CanvasTexture, Curve,
  EquirectangularReflectionMapping, Mesh, MeshStandardMaterial, PerspectiveCamera,
  PMREMGenerator, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from 'three';

class Fold extends Curve {
  getPoint(fraction, target = new Vector3()) {
    const t = fraction * 2 * Math.PI;
    const radius = 1.18 + .52 * Math.cos(3 * t + .18);
    return target.set(
      radius * Math.cos(2 * t),
      radius * Math.sin(2 * t) * .92,
      .57 * Math.sin(3 * t + .18) + .105 * Math.cos(t),
    );
  }
}

function polishedBand() {
  const path = new Fold();
  const segments = 256;
  const sides = 26;
  const frames = path.computeFrenetFrames(segments, true);
  const positions = [];
  const indices = [];
  const cross = new Vector3();

  for (let i = 0; i <= segments; i++) {
    const fraction = i / segments;
    const t = fraction * Math.PI * 2;
    const center = path.getPointAt(fraction);
    const twist = t * 1.5 + .52 * Math.cos(t * 3);
    const width = .30 + .083 * Math.sin(3 * t + .7) + .04 * Math.cos(5 * t);
    const height = .171 + .032 * Math.cos(3 * t - .8);
    for (let j = 0; j < sides; j++) {
      const angle = j / sides * Math.PI * 2;
      const x = width * Math.cos(angle);
      const y = height * Math.sin(angle);
      cross.copy(center)
        .addScaledVector(frames.normals[i], x * Math.cos(twist) - y * Math.sin(twist))
        .addScaledVector(frames.binormals[i], x * Math.sin(twist) + y * Math.cos(twist));
      positions.push(cross.x, cross.y, cross.z);
      if (i === segments) continue;
      const a = i * sides + j;
      const b = i * sides + (j + 1) % sides;
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function studioTexture() {
  const lightbox = document.createElement('canvas');
  lightbox.width = 1024;
  lightbox.height = 512;
  const context = lightbox.getContext('2d');
  const room = context.createLinearGradient(0, 0, 0, 512);
  room.addColorStop(0, '#f5f7f6');
  room.addColorStop(.28, '#aeb2b4');
  room.addColorStop(.49, '#25282a');
  room.addColorStop(.59, '#5d6062');
  room.addColorStop(.76, '#c6c7c7');
  room.addColorStop(1, '#e4e6e3');
  context.fillStyle = room;
  context.fillRect(0, 0, 1024, 512);

  context.fillStyle = '#090b0d';
  context.fillRect(154, 110, 125, 245);
  context.fillRect(715, 133, 186, 233);
  context.fillStyle = '#ffffff';
  context.fillRect(24, 64, 130, 337);
  context.fillRect(327, 76, 222, 164);
  context.fillRect(578, 35, 83, 390);
  context.fillRect(840, 71, 27, 331);
  context.fillRect(907, 220, 91, 174);
  context.fillStyle = '#f1f3eb';
  context.fillRect(197, 287, 223, 51);
  context.fillRect(677, 254, 67, 25);

  const texture = new CanvasTexture(lightbox);
  texture.mapping = EquirectangularReflectionMapping;
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function makeSculpture(canvas, pixelRatio = 1, detail = false) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, .1, 50);
  camera.position.z = detail ? 7.7 : 7.2;
  const source = studioTexture();
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromEquirectangular(source);
  scene.environment = environment.texture;
  source.dispose();
  generator.dispose();

  const geometry = polishedBand();
  const material = new MeshStandardMaterial({ color: 0xf0f0ee, metalness: 1, roughness: .145, envMapIntensity: 1.13 });
  const object = new Mesh(geometry, material);
  scene.add(object);
  let size = 0;

  function draw(progress = 1) {
    const width = canvas.clientWidth;
    if (!width) return;
    if (size !== width) {
      size = width;
      renderer.setSize(size, size, false);
    }

    const turn = Math.sin(Math.PI * progress) * (1 - .25 * progress);
    object.rotation.set(
      detail ? .95 : .49 - .28 * turn,
      detail ? -.62 : -.33 + .47 * turn,
      detail ? .37 : -.42 + .09 * turn,
    );
    renderer.render(scene, camera);
  }

  function dispose() {
    geometry.dispose();
    material.dispose();
    environment.dispose();
    renderer.dispose();
  }

  return { draw, dispose };
}
