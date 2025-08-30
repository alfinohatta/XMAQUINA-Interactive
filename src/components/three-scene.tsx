"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const ThreeScene = ({ isHero = false }: { isHero?: boolean }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = isHero ? 8 : 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Softer shadows
    currentMount.appendChild(renderer.domElement);

    // Controls
    let controls: OrbitControls | null = null;
    if (isHero) {
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.4;
      controls.minPolarAngle = Math.PI / 3;
      controls.maxPolarAngle = 2 * Math.PI / 3;
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambientLight);
    
    const spotLight = new THREE.SpotLight(0x00aaff, 25, 60, Math.PI / 7, 0.5);
    spotLight.position.set(0, 20, 15);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 2048;
    spotLight.shadow.mapSize.height = 2048;
    spotLight.shadow.bias = -0.001; // Mitigate shadow acne
    scene.add(spotLight);

    const pointLight = new THREE.PointLight(0xff00ff, 15);
    pointLight.position.set(-15, 5, -15);
    scene.add(pointLight);

    let mainObject: THREE.Group | null = null;
    if (isHero) {
      mainObject = new THREE.Group();
      
      const coreMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xcccccc,
        metalness: 0.9,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9,
      });

      const coreGeometry = new THREE.IcosahedronGeometry(1, 2);
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      core.castShadow = true;
      core.receiveShadow = true;
      mainObject.add(core);

      const ring1 = new THREE.RingGeometry(1.8, 2, 64);
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0x00aaff,
        metalness: 0.8,
        roughness: 0.3,
        side: THREE.DoubleSide
      });
      const ringMesh1 = new THREE.Mesh(ring1, ringMaterial);
      ringMesh1.rotation.x = Math.PI / 2;
      ringMesh1.receiveShadow = true;
      mainObject.add(ringMesh1);

      const ring2 = new THREE.RingGeometry(2.3, 2.4, 64);
      const ringMesh2 = new THREE.Mesh(ring2, ringMaterial);
      ringMesh2.rotation.x = Math.PI / 2;
      ringMesh2.rotation.y = 0.5;
      ringMesh2.receiveShadow = true;
      mainObject.add(ringMesh2);

      for (let i = 0; i < 8; i++) {
        const satelliteGeo = new THREE.SphereGeometry(0.1, 16, 16);
        const satelliteMat = new THREE.MeshStandardMaterial({
          color: Math.random() > 0.5 ? 0x00aaff : 0xff00ff,
          metalness: 1.0,
          roughness: 0.2,
        });
        const satellite = new THREE.Mesh(satelliteGeo, satelliteMat);
        const angle = (i / 8) * Math.PI * 2;
        satellite.position.x = Math.sin(angle) * 2.15;
        satellite.position.z = Math.cos(angle) * 2.15;
        satellite.castShadow = true;
        mainObject.add(satellite);
      }

      scene.add(mainObject);
    }

    // Floor for shadows
    const floorGeometry = new THREE.PlaneGeometry(50, 50);
    const floorMaterial = new THREE.ShadowMaterial({ opacity: 0.35 });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5;
    floor.receiveShadow = true;
    if(isHero) scene.add(floor);

    // Particle System
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = isHero ? 1500 : 700;
    const posArray = new Float32Array(particlesCnt * 3);

    for (let i = 0; i < particlesCnt * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * (isHero ? 40 : 25);
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xffffff,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId: number;
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        if (mainObject) {
          mainObject.children[1].rotation.z = -elapsedTime * 0.2;
          mainObject.children[2].rotation.z = elapsedTime * 0.1;
        }

        const positions = particleMesh.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particlesCnt * 3; i += 3) {
            positions[i + 1] -= 0.008;
            if (positions[i + 1] < -(isHero ? 20: 12)) {
                positions[i+1] = (isHero ? 20: 12);
            }
        }
        particleMesh.geometry.attributes.position.needsUpdate = true;

        if (controls) {
          controls.update();
        }

        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
        camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
        window.removeEventListener('resize', handleResize);
        window.cancelAnimationFrame(frameId);
        controls?.dispose();
        if (currentMount) {
            currentMount.removeChild(renderer.domElement);
        }
        
        scene.traverse(object => {
            if (object instanceof THREE.Mesh) {
                object.geometry.dispose();
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    };
  }, [isHero]);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
};

export default ThreeScene;
