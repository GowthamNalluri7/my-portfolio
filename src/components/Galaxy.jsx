import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Galaxy() {
  const mountRef = useRef(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060913, 0.0022);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 60;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.id = "bg-canvas";
    mount.appendChild(renderer.domElement);

    // Create a spiral galaxy-ish particle cloud
    const particles = 12000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particles * 3);
    const colors = new Float32Array(particles * 3);

    const colorInside = new THREE.Color("#a78bfa"); // violet-300
    const colorOutside = new THREE.Color("#60a5fa"); // blue-400

    const branches = 4;
    const radius = 80;
    const spin = 1.2;
    const randomness = 0.6;

    for (let i = 0; i < particles; i++) {
      const r = Math.random() * radius;
      const branchAngle = ((i % branches) / branches) * Math.PI * 2;
      const spinAngle = r * spin;

      // position
      const randomX =
        Math.pow(Math.random(), 2) *
        (Math.random() < 0.5 ? 1 : -1) *
        randomness *
        r;
      const randomY =
        Math.pow(Math.random(), 2) *
        (Math.random() < 0.5 ? 1 : -1) *
        randomness *
        0.6 *
        r;
      const randomZ =
        Math.pow(Math.random(), 2) *
        (Math.random() < 0.5 ? 1 : -1) *
        randomness *
        r;

      const x = Math.cos(branchAngle + spinAngle) * r + randomX;
      const y = randomY * 0.4;
      const z = Math.sin(branchAngle + spinAngle) * r + randomZ;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // color blend from center to edge
      const mixed = colorInside.clone();
      mixed.lerp(colorOutside, r / radius);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.06,
      sizeAttenuation: true,
      depthWrite: false,
      transparent: true,
      opacity: 0.9,
      vertexColors: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // subtle parallax
    const mouse = { x: 0, y: 0 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    const onScroll = () => (scrollRef.current = window.scrollY);
    window.addEventListener("scroll", onScroll);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let raf;
    const animate = () => {
      // gentle rotation
      points.rotation.y += 0.0008;
      points.rotation.x = Math.sin(performance.now() * 0.00005) * 0.15;

      // parallax based on mouse + scroll
      camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
      camera.position.y +=
        (-mouse.y + scrollRef.current * 0.0008 - camera.position.y) * 0.02;

      renderer.setClearColor(0x0b1220, 1);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      mount.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} aria-hidden />;
}
