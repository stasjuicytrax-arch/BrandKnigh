import {
  ACESFilmicToneMapping, BufferAttribute, BufferGeometry, CanvasTexture, Group,
  EquirectangularReflectionMapping, Mesh, MeshStandardMaterial, PerspectiveCamera,
  PMREMGenerator, Scene, SRGBColorSpace, WebGLRenderer,
} from 'three';

function linkGeometry(width, depth, radial, thickness, exponent) {
  const sweep = 200;
  const sides = 40;
  const positions = [];
  const indices = [];
  const signedPower = (x, power) => Math.sign(x) * Math.abs(x) ** power;
  const profile = Array.from({ length: sides }, (_, j) => {
    const angle = j / sides * 2 * Math.PI;
    return [radial * signedPower(Math.cos(angle), .71), thickness * signedPower(Math.sin(angle), .71)];
  });

  // Sweep a softened rectangular section around the oval centre line.
  for (let i = 0; i < sweep; i++) {
    const t = i / sweep * 2 * Math.PI;
    const x = width * signedPower(Math.cos(t), exponent);
    const y = depth * signedPower(Math.sin(t), exponent);
    const normalX = signedPower(x / width, 2 / exponent - 1) / width;
    const normalY = signedPower(y / depth, 2 / exponent - 1) / depth;
    const normalLength = Math.hypot(normalX, normalY);

    for (let j = 0; j < sides; j++) {
      const [radius, z] = profile[j];
      positions.push(x + radius * normalX / normalLength, y + radius * normalY / normalLength, z);
      const next = (j + 1) % sides;
      const row = i * sides;
      const nextRow = ((i + 1) % sweep) * sides;
      indices.push(row + j, nextRow + j, row + next, row + next, nextRow + j, nextRow + next);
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
  renderer.toneMappingExposure = 1.24;

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, .1, 50);
  camera.position.z = detail ? 7.1 : 8.3;
  const source = studioTexture();
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromEquirectangular(source);
  scene.environment = environment.texture;
  source.dispose();
  generator.dispose();

  const material = new MeshStandardMaterial({ color: 0xf2f2ef, metalness: 1, roughness: .142, envMapIntensity: 1.1 });
  const wide = new Mesh(linkGeometry(1.05, .83, .195, .128, .79), material);
  const slim = new Mesh(linkGeometry(1, .67, .165, .132, .92), material);
  wide.position.x = -.52;
  slim.position.x = .55;
  slim.rotation.x = Math.PI / 2;

  const object = new Group();
  object.add(wide, slim);
  scene.add(object);
  const [pitch, yaw, roll] = detail ? [.62, -.32, -.66] : [-.49, -.41, .67];
  let size = 0;

  function draw(progress = 1) {
    const width = canvas.clientWidth;
    if (!width) return;
    if (size !== width) {
      size = width;
      renderer.setSize(size, size, false);
    }

    const turn = Math.sin(Math.PI * progress) ** 2;
    object.rotation.set(pitch + .21 * turn, yaw + .32 * turn, roll - .14 * turn);
    renderer.render(scene, camera);
  }

  function dispose() {
    wide.geometry.dispose();
    slim.geometry.dispose();
    material.dispose();
    environment.dispose();
    renderer.dispose();
  }

  return { draw, dispose };
}
