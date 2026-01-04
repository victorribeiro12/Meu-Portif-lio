
        gsap.registerPlugin(ScrollTrigger);

        const card = document.getElementById('card');
        const cardWrapper = document.getElementById('card-wrapper');
        const projects = document.getElementById('projects');
        const projectItems = document.querySelectorAll('.project-item');

        // Mouse Tracking para os botões (Efeito LED)
        const socialBtns = document.querySelectorAll('.social-btn');
        socialBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                btn.style.setProperty('--mouse-x', `${x}px`);
                btn.style.setProperty('--mouse-y', `${y}px`);
            });
        });

        // Mouse Glow para as faces do card principal
        document.querySelectorAll('.card-face').forEach(face => {
            face.addEventListener('mousemove', (e) => {
                const rect = face.getBoundingClientRect();
                face.style.setProperty('--x', `${e.clientX - rect.left}px`);
                face.style.setProperty('--y', `${e.clientY - rect.top}px`);
            });
        });

        // Master Timeline
        const masterTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".scroll-container",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.2,
                anticipatePin: 1
            }
        });

        masterTl.to(card, { rotationY: 180, duration: 2, ease: "power2.inOut" });
        masterTl.to(cardWrapper, { width: "850px", duration: 1.5, ease: "power2.inOut" }, "<");
        masterTl.to({}, { duration: 2.5 });
        masterTl.to(cardWrapper, { z: -1800, rotationX: 60, opacity: 0, filter: "blur(25px)", duration: 2, ease: "power2.in" });
        masterTl.to(projects, { autoAlpha: 1, duration: 0.1 }, "-=1.2");
        masterTl.fromTo(projectItems,
            { opacity: 0, y: 150, z: -500, rotationX: -25, scale: 0.7 },
            { opacity: 1, y: 0, z: 0, rotationX: 0, scale: 1, stagger: 0.25, duration: 2, ease: "back.out(1.5)" },
            "-=1"
        );
        masterTl.to(projectItems, { opacity: 0, y: -150, z: 200, stagger: 0.15, duration: 1.5, ease: "power2.in" }, "+=1");

        // Footer Animation
        const footerTl = gsap.timeline({
            scrollTrigger: {
                trigger: ".footer-section",
                start: "top 80%",
            }
        });
        footerTl.to("#contact-text", { opacity: 1, y: 0, duration: 1.2, ease: "expo.out" });
        footerTl.to("#social-links", { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.8");

        // BG Particles (Three.js)
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas-bg'), alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const starGeo = new THREE.BufferGeometry();
        const starCount = 2500;
        const starPos = new Float32Array(starCount * 3);
        for(let i=0; i<starCount*3; i++) starPos[i] = (Math.random() - 0.5) * 100;
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.PointsMaterial({ size: 0.025, color: 0x555555, transparent: true, opacity: 0.5 });
        const starMesh = new THREE.Points(starGeo, starMat);
        scene.add(starMesh);

        camera.position.z = 50;

        function animate() {
            requestAnimationFrame(animate);
            starMesh.rotation.y += 0.0004;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth/window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });