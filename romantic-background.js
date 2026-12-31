(function () {
    if (document.getElementById("romantic-3d-bg")) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.id = "romantic-3d-bg";
    document.body.appendChild(renderer.domElement);

    const count = window.innerWidth < 700 ? 420 : 650;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
        positions[i * 3 + 2] = -Math.random() * 15;

        colors[i * 3] = 0.95;
        colors[i * 3 + 1] = 0.32 + Math.random() * 0.25;
        colors[i * 3 + 2] = 0.48 + Math.random() * 0.35;
    }

    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const starMaterial = new THREE.PointsMaterial({
        size: 0.105,
        vertexColors: true,
        transparent: true,
        opacity: 0.82,
        sizeAttenuation: true
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    const heartShape = new THREE.Shape();
    heartShape.moveTo(0, 0.18);
    heartShape.bezierCurveTo(0, 0.18, -0.48, 0.72, -0.9, 0.32);
    heartShape.bezierCurveTo(-1.34, -0.1, -0.78, -0.82, 0, -1.25);
    heartShape.bezierCurveTo(0.78, -0.82, 1.34, -0.1, 0.9, 0.32);
    heartShape.bezierCurveTo(0.48, 0.72, 0, 0.18, 0, 0.18);

    const heartGeometry = new THREE.ExtrudeGeometry(heartShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelSize: 0.045,
        bevelThickness: 0.04,
        bevelSegments: 2
    });
    heartGeometry.center();

    const hearts = [];
    const heartCount = window.innerWidth < 700 ? 10 : 18;
    for (let i = 0; i < heartCount; i++) {
        const heartMaterial = new THREE.MeshBasicMaterial({
            color: i % 3 === 0 ? 0xffbad0 : i % 3 === 1 ? 0xff6f9b : 0xb9a7df,
            transparent: true,
            opacity: 0.4 + Math.random() * 0.28,
            side: THREE.DoubleSide
        });

        const heart = new THREE.Mesh(heartGeometry, heartMaterial);
        heart.position.set(
            (Math.random() - 0.5) * 18,
            (Math.random() - 0.5) * 14,
            -Math.random() * 12
        );
        heart.scale.setScalar(0.11 + Math.random() * 0.22);
        heart.rotation.z = Math.random() * Math.PI;
        heart.userData.phase = Math.random() * Math.PI * 2;
        heart.userData.speed = 0.001 + Math.random() * 0.0025;
        hearts.push(heart);
        scene.add(heart);
    }

    const pointer = { x: 0, y: 0 };
    const parallax = { x: 0, y: 0 };
    const smoothX = window.gsap
        ? window.gsap.quickTo(parallax, "x", { duration: 1.1, ease: "power3.out" })
        : value => { parallax.x += (value - parallax.x) * 0.04; };
    const smoothY = window.gsap
        ? window.gsap.quickTo(parallax, "y", { duration: 1.1, ease: "power3.out" })
        : value => { parallax.y += (value - parallax.y) * 0.04; };

    function updatePointer(clientX, clientY) {
        pointer.x = (clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(clientY / window.innerHeight) * 2 + 1;
    }

    window.addEventListener("mousemove", event => {
        updatePointer(event.clientX, event.clientY);
    }, { passive: true });

    window.addEventListener("touchmove", event => {
        if (event.touches.length) {
            updatePointer(event.touches[0].clientX, event.touches[0].clientY);
        }
    }, { passive: true });

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();

    function updateParticles(elapsed) {
        smoothX(pointer.x);
        smoothY(pointer.y);

        stars.rotation.y = elapsed * 0.012 + parallax.x * 0.05;
        stars.rotation.x = elapsed * 0.004 - parallax.y * 0.04;

        hearts.forEach((heart, index) => {
            heart.rotation.y += heart.userData.speed;
            heart.rotation.z += heart.userData.speed * 0.45;
            heart.position.y += Math.sin(elapsed * 0.42 + heart.userData.phase) * 0.0012;
            heart.position.x += index % 2 ? 0.0007 : -0.0007;

            if (heart.position.x > 9) heart.position.x = -9;
            if (heart.position.x < -9) heart.position.x = 9;
        });

        camera.position.x = parallax.x * 0.45;
        camera.position.y = parallax.y * 0.35;
        camera.lookAt(0, 0, 0);
    }

    function animate() {
        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();
        if (!reducedMotion) {
            updateParticles(elapsed);
        }

        renderer.render(scene, camera);
    }

    animate();
})();
