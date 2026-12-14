// Three.js hero: emerald crystal + gold wireframe geometry orbiting the avatar.
// Desktop/fine-pointer only; mobile keeps the CSS orbs + avatar image.
const host = document.querySelector<HTMLElement>('.hero-3d');
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (host && fine && !reduced) {
  import('three').then((THREE) => {
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    host.append(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 9;
    const group = new THREE.Group();
    scene.add(group);
    // Emerald crystal core
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.15, 0),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, metalness: 0.1, roughness: 0.15, transparent: true, opacity: 0.85, emissive: 0x064e3b }),
    );
    crystal.position.set(2.5, 1.9, -1);
    group.add(crystal);
    // Gold torus ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.9, 0.035, 16, 140),
      new THREE.MeshStandardMaterial({ color: 0xc9a96e, metalness: 1, roughness: 0.25 }),
    );
    ring.rotation.x = 1.15; ring.position.y = -0.4;
    group.add(ring);
    const ring2 = ring.clone();
    ring2.scale.setScalar(0.78); ring2.rotation.x = 0.6; ring2.rotation.y = 0.8;
    group.add(ring2);
    // Floating wireframe polyhedra
    const shapes: InstanceType<typeof THREE.Mesh>[] = [];
    const geos = [new THREE.IcosahedronGeometry(0.42, 0), new THREE.TetrahedronGeometry(0.5, 0), new THREE.OctahedronGeometry(0.38, 0)];
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(geos[i % 3], new THREE.MeshBasicMaterial({ color: 0xe8cf9a, wireframe: true, transparent: true, opacity: 0.75 }));
      const a = (i / 9) * Math.PI * 2;
      m.position.set(Math.cos(a) * 3.4, Math.sin(a) * 2.4, (Math.random() - 0.5) * 2);
      m.userData = { a, speed: 0.15 + Math.random() * 0.25, bob: Math.random() * Math.PI * 2 };
      shapes.push(m); group.add(m);
    }
    // Gold particles
    const count = 420, pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) { pos[i*3] = (Math.random()-0.5)*11; pos[i*3+1] = (Math.random()-0.5)*8; pos[i*3+2] = (Math.random()-0.5)*4 - 1; }
    const pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    group.add(new THREE.Points(pgeo, new THREE.PointsMaterial({ color: 0xd9be82, size: 0.045, transparent: true, opacity: 0.8 })));
    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const gold = new THREE.PointLight(0xffd98a, 60); gold.position.set(4, 3, 5); scene.add(gold);
    const emerald = new THREE.PointLight(0x10b981, 40); emerald.position.set(-4, -2, 4); scene.add(emerald);
    let mx = 0, my = 0;
    host.parentElement?.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize(); new ResizeObserver(resize).observe(host);
    let visible = true;
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(host);
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      if (!visible) return;
      const t = clock.getElapsedTime();
      crystal.rotation.y = t * 0.6; crystal.rotation.x = Math.sin(t * 0.5) * 0.3;
      crystal.position.y = 1.9 + Math.sin(t * 1.2) * 0.18;
      ring.rotation.z = t * 0.18; ring2.rotation.z = -t * 0.24;
      shapes.forEach((s) => {
        s.rotation.x = t * s.userData.speed * 2; s.rotation.y = t * s.userData.speed * 3;
        s.position.y += Math.sin(t * 1.4 + s.userData.bob) * 0.0022;
      });
      group.rotation.y += ((mx * 0.28) - group.rotation.y) * 0.05;
      group.rotation.x += ((my * 0.18) - group.rotation.x) * 0.05;
      renderer.render(scene, camera);
    });
    host.classList.add('is-live');
  }).catch(() => { /* CSS orbs remain */ });
}

// Scroll reveal
const revealEls = document.querySelectorAll('.section-heading, .project-card, .service-card, .next-project, .research-card, .contact-section, .about-grid > *, .hero-copy > *');
if ('IntersectionObserver' in window && !reduced) {
  revealEls.forEach((el, i) => { el.classList.add('reveal'); (el as HTMLElement).style.transitionDelay = `${(i % 4) * 70}ms`; });
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
}
