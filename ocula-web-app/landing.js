// =========================================================================
// OCULA — Interactive Editorial Landing Experience Controller
// =========================================================================

const OCULA_LANDING = {
    activeVector: 'all',
    activeMetaStep: 0,
    activePlanScale: 'community',
    matrixViewMode: 'runway',
    matrixCategory: 'all',
    faqCategory: 'all',
    globeState: {
        scene: null,
        camera: null,
        renderer: null,
        earthMesh: null,
        atmosphereMesh: null,
        isDragging: false,
        prevMouse: { x: 0, y: 0 },
        rot: { x: 0.28, y: -1.4 },
        targetRot: { x: 0.28, y: -1.4 },
        animId: null
    },

    vectorConfigs: {
        all: {
            label: 'ALL 7 VECTORS ACTIVE',
            colorHex: 0x00f0ff,
            badgeText: '7 Vectors • Nominal',
            metric1Lbl: 'Composite AQI',
            metric1Val: '78 Moderate',
            metric2Lbl: 'Active Mesh',
            metric2Val: 'ESP32 COM3 • 50ms',
            caption: 'Full-spectrum orbital & ground sensor fusion active across 60+ hotspots.'
        },
        flood: {
            label: 'HYDROLOGICAL // FLOOD',
            colorHex: 0x2997ff,
            badgeText: 'Yamuna & Assam Basins',
            metric1Lbl: 'River Gauge',
            metric1Val: '+2.4m Surge Watch',
            metric2Lbl: 'Warning Lead',
            metric2Val: '4.5 Hrs Ahead',
            caption: 'River basin ultrasound probes & rainfall saturation telemetry locked.'
        },
        wildfire: {
            label: 'THERMAL // WILDFIRE',
            colorHex: 0xff5e3a,
            badgeText: 'MODIS Thermal IR',
            metric1Lbl: 'Thermal Anomaly',
            metric1Val: '384K Hotspot',
            metric2Lbl: 'Flame IR',
            metric2Val: '760–1100nm Lock',
            caption: 'Infrared flame spectrum + canopy humidity inversion tracking.'
        },
        landslide: {
            label: 'GEOPHYSICAL // LANDSLIDE',
            colorHex: 0xf59e0b,
            badgeText: 'Wayanad & Ghats Belt',
            metric1Lbl: 'InSAR Deform',
            metric1Val: '+0.82mm Shear',
            metric2Lbl: 'Seismic FFT',
            metric2Val: '8–18 Hz Bedrock',
            caption: 'Crown scarp ADXL345 micro-tremor & pore-pressure slope stability active.'
        },
        aqi: {
            label: 'ATMOSPHERIC // AQI',
            colorHex: 0x30d158,
            badgeText: 'Sentinel-5P AOD',
            metric1Lbl: 'PM2.5 / VOC',
            metric1Val: '29.0 µg/m³',
            metric2Lbl: 'MQ-135 Sync',
            metric2Val: '115200 Baud Live',
            caption: 'Continuous particulate, CO2, and photochemical smog dispersion.'
        }
    },

    metaSteps: [
        {
            pct: 25,
            badge: 'STAGE 01 // 25% INGESTED',
            caption: 'ESP32 SPI DMA (ADXL345, MQ-135, DHT11) + Sentinel-5P orbital pass locked.',
            m1Lbl: 'Baud Rate', m1Val: '115,200 bps',
            m2Lbl: 'Sensors', m2Val: '5 Channels',
            m3Lbl: 'Sampling', m3Val: '20 Hz Edge'
        },
        {
            pct: 50,
            badge: 'STAGE 02 // 50% VALIDATED',
            caption: 'CRC-16 packet verification & Kalman outlier filtering on local microcontroller.',
            m1Lbl: 'Packet Loss', m1Val: '< 0.02%',
            m2Lbl: 'Integrity', m2Val: 'SHA-256 Chain',
            m3Lbl: 'Edge Latency', m3Val: '18 ms'
        },
        {
            pct: 75,
            badge: 'STAGE 03 // 75% AI TRIAGED',
            caption: 'TinyML FFT shear tremor inference + PyKrige 2D spatial blind-spot interpolation.',
            m1Lbl: 'AI Engine', m1Val: 'TFLite INT8',
            m2Lbl: 'Confidence', m2Val: '94.2%',
            m3Lbl: 'Blind Spots', m3Val: 'Interpolated'
        },
        {
            pct: 100,
            badge: 'STAGE 04 // 100% DISPATCHED',
            caption: 'Sub-1.2s LoRaWAN downlink siren actuation + live 3D GIS command alert.',
            m1Lbl: 'Actuation', m1Val: '< 1.2 sec',
            m2Lbl: 'Siren Output', m2Val: '85–100 dB',
            m3Lbl: 'GIS Sync', m3Val: 'Live Active'
        }
    ],

    hazards: [
        {
            num: '01',
            id: 'flood',
            category: 'hydrological',
            catLabel: 'HYDROLOGICAL',
            catColor: '#2997FF',
            icon: 'fa-water',
            title: 'Flood Inundation',
            desc: 'Real-time river basin water-level probes fused with rainfall saturation telemetry for early bank-breach alerts.',
            metric: 'Lead: 4.5 Hrs',
            specs: { sensitivity: 94, latency: 96, coverage: 88 },
            sensor: 'Ultrasonic + Analog Water Probe',
            threshold: 'Stage-3 Critical > 2.4m above datum'
        },
        {
            num: '02',
            id: 'landslide',
            category: 'geophysical',
            catLabel: 'GEOPHYSICAL',
            catColor: '#F59E0B',
            icon: 'fa-hill-rockslide',
            title: 'Landslide Shear',
            desc: 'Crown-scarp ADXL345 seismic shear monitoring (8–18 Hz) combined with InSAR slope deformation radar.',
            metric: 'FFT: 8–18 Hz',
            specs: { sensitivity: 97, latency: 98, coverage: 84 },
            sensor: 'ADXL345 3-Axis SPI + InSAR',
            threshold: 'Shear Tremor > 0.45g RMS or +0.8mm/hr'
        },
        {
            num: '03',
            id: 'wildfire',
            category: 'atmospheric',
            catLabel: 'THERMAL IR',
            catColor: '#FF453A',
            icon: 'fa-fire-flame-curved',
            title: 'Wildfire Thermal',
            desc: 'Instant 760–1100nm infrared flame detection paired with MODIS orbital thermal anomaly verification.',
            metric: 'IR: 760–1100nm',
            specs: { sensitivity: 92, latency: 95, coverage: 91 },
            sensor: 'IR Flame Diode + MODIS Pass',
            threshold: 'Radiative Power > 360K + Low RH'
        },
        {
            num: '04',
            id: 'aqi',
            category: 'atmospheric',
            catLabel: 'ATMOSPHERIC',
            catColor: '#30D158',
            icon: 'fa-smog',
            title: 'Particulate AQI',
            desc: 'Continuous PM2.5, PM10, CO2, and VOC gas telemetry streamed directly via WebSerial at 115200 baud.',
            metric: '115200 Baud',
            specs: { sensitivity: 91, latency: 99, coverage: 95 },
            sensor: 'MQ-135 Electrochemical + Laser PM',
            threshold: 'Severe Alert > 300 AQI / 250 µg/m³'
        },
        {
            num: '05',
            id: 'earthquake',
            category: 'geophysical',
            catLabel: 'SEISMIC',
            catColor: '#BF5AF2',
            icon: 'fa-house-crack',
            title: 'Seismic P-Wave',
            desc: 'High-frequency triaxial P-wave onset detection triggering autonomous piezo sirens before S-wave arrival.',
            metric: 'Actuation < 1.2s',
            specs: { sensitivity: 96, latency: 99, coverage: 82 },
            sensor: 'Triaxial MEMS Accelerometer',
            threshold: 'STA/LTA Ratio > 4.2 Trigger'
        },
        {
            num: '06',
            id: 'heatwave',
            category: 'atmospheric',
            catLabel: 'THERMAL STRESS',
            catColor: '#FF9F0A',
            icon: 'fa-temperature-high',
            title: 'Wet-Bulb Heatwave',
            desc: 'Hyper-local Wet-Bulb Globe Temperature (WBGT) modeling protecting outdoor labor & vulnerable districts.',
            metric: 'WBGT Live',
            specs: { sensitivity: 89, latency: 92, coverage: 96 },
            sensor: 'DHT11 / SHT31 + Solar Flux',
            threshold: 'Critical WBGT > 33.5°C'
        },
        {
            num: '07',
            id: 'blindspot',
            category: 'geophysical',
            catLabel: 'AI ENGINE',
            catColor: '#00F0FF',
            icon: 'fa-eye-slash',
            title: 'Blind-Spot Radar',
            desc: 'PyKrige 2D spatial interpolation & Flower federated AI filling dark-zone gaps between physical stations.',
            metric: '94% AI Conf.',
            specs: { sensitivity: 95, latency: 90, coverage: 98 },
            sensor: 'Federated Kriging + Orbital AOD',
            threshold: 'Coverage Gap Variance > 15%'
        }
    ],

    planSets: {
        community: [
            {
                name: 'Edge Node Kit',
                duration: '1 CHILD NODE • OFF-GRID',
                bullets: ['ESP32 + ADXL345 + MQ-135 + DHT11', '85–100 dB Piezo Siren + OLED', '5W Solar + LiFePO4 Battery'],
                price: '₹3,500',
                featured: false
            },
            {
                name: 'Catchment Cluster',
                duration: '1 PARENT + 15 CHILD NODES',
                bullets: ['Covers 5–10 km² Valley Corridor', 'Raspberry Pi 3B+ SX1276 Gateway', 'Sub-1.2s LoRaWAN Edge Actuation'],
                price: '₹60,000',
                featured: true
            },
            {
                name: 'Command Portal',
                duration: 'WEB + AUDIT HUB + WEBSERIAL',
                bullets: ['Instant USB Plug-and-Play Telemetry', '3D Planetary Twin & 7-Layer GIS', 'SHA-256 Audit Hub & Killswitch'],
                price: 'Open Source',
                featured: false
            }
        ],
        district: [
            {
                name: 'Corridor Mesh (5×)',
                duration: '5 CLUSTERS • 80 SENSING POINTS',
                bullets: ['Monitors 50 km² Ghat/River Belt', 'ChirpStack LoRaWAN Federation', 'PyKrige Cross-Cluster Interpolation'],
                price: '₹3.0 Lakh',
                featured: false
            },
            {
                name: 'District Blanket',
                duration: '20 CLUSTERS • 320 NODES',
                bullets: ['Replaces 1× ₹1.75 Cr Fixed Station', 'Federated Flower (flwr) Edge AI', '24/7 NOC Audit Hub Integration'],
                price: '₹12.0 Lakh',
                featured: true
            },
            {
                name: 'Rapid Relief Mobile',
                duration: 'PORTABLE USB + SAT BACKHAUL',
                bullets: ['Zero-Install Chrome WebSerial UI', 'Offline Tactical Grid Fallback', 'Automated SMS & Siren Dispatch'],
                price: '₹45,000',
                featured: false
            }
        ],
        statewide: [
            {
                name: 'Regional Federation',
                duration: '100+ CLUSTERS • MULTI-DISTRICT',
                bullets: ['Sentinel-5P & MODIS Orbital Sync', 'Immutable Merkle Audit Provenance', 'SDMA / NDRF Command Hooks'],
                price: '₹60.0 Lakh',
                featured: false
            },
            {
                name: 'Statewide Grid (291×)',
                duration: '4,360+ SENSING NODES',
                bullets: ['4,375× Lower Cost per Sensing Point', 'Equivalent to 1 Legacy CAAQMS Budget', 'Full Autonomous AI Blind-Spot Mesh'],
                price: '₹1.75 Cr',
                featured: true
            },
            {
                name: 'Research & API Tier',
                duration: 'OPEN TELEMETRY & FASTAPI',
                bullets: ['MIT-Licensed Web & Edge Stack', 'Real-Time WebSocket & MQTT Feeds', 'Custom Model Weights Integration'],
                price: 'Custom / Free',
                featured: false
            }
        ]
    },

    init() {
        const landing = document.getElementById('landing-page');
        if (!landing) return;

        this.initPreloader();
        this.initCursorRing();
        this.initHeroGlobe();
        this.initVectorPills();
        this.initMetamorphosis();
        this.renderHazardMatrix();
        this.initMatrixControls();
        this.renderPlans('community');
        this.initPlanSwitcher();
        this.initFaq();
        this.initScrollReveal();
    },

    initPreloader() {
        const preloader = document.getElementById('ocula-preloader');
        if (!preloader) return;
        const isAuth = document.documentElement.classList.contains('is-authenticated');
        if (isAuth || sessionStorage.getItem('ocula_preloader_seen') === '1') {
            preloader.style.display = 'none';
            return;
        }
        sessionStorage.setItem('ocula_preloader_seen', '1');
        setTimeout(() => {
            preloader.classList.add('is-done');
            setTimeout(() => { preloader.style.display = 'none'; }, 700);
        }, 800);
    },

    initCursorRing() {
        const ring = document.getElementById('ocula-cursor-ring');
        if (!ring || window.matchMedia('(hover: none)').matches) return;

        document.addEventListener('mousemove', (e) => {
            ring.style.left = e.clientX + 'px';
            ring.style.top = e.clientY + 'px';
            ring.classList.add('is-visible');
        });

        document.addEventListener('mouseleave', () => ring.classList.remove('is-visible'));

        const interactiveSelector = 'a, button, .hazard-matrix-card, .marquee-serif-item, .hero-vector-pill, .meta-step-btn';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(interactiveSelector)) ring.classList.add('is-hover');
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(interactiveSelector)) ring.classList.remove('is-hover');
        });
    },

    initHeroGlobe() {
        const container = document.getElementById('hero-globe-container');
        if (!container || typeof THREE === 'undefined') return;

        const w = container.clientWidth || 400;
        const h = container.clientHeight || 350;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
        camera.position.z = 2.85;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Ambient + Directional Sun
        scene.add(new THREE.AmbientLight(0xffffff, 0.65));
        const dirLight = new THREE.DirectionalLight(0xffffff, 1.15);
        dirLight.position.set(4, 2, 4);
        scene.add(dirLight);

        // Earth Sphere
        const geo = new THREE.SphereGeometry(1, 48, 48);
        const texLoader = new THREE.TextureLoader();
        const daySrc = window.EARTH_TEXTURE_DAY || 'assets/earth_day.jpg';
        const earthTex = texLoader.load(daySrc);
        const mat = new THREE.MeshPhongMaterial({
            map: earthTex,
            specular: new THREE.Color(0x1e3a5f),
            shininess: 14
        });
        const earthMesh = new THREE.Mesh(geo, mat);
        scene.add(earthMesh);

        // Atmosphere Glow Ring
        const atmosGeo = new THREE.SphereGeometry(1.045, 48, 48);
        const atmosMat = new THREE.MeshBasicMaterial({
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.16,
            side: THREE.BackSide
        });
        const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
        scene.add(atmosMesh);

        // Orbital Ring
        const ringGeo = new THREE.TorusGeometry(1.26, 0.006, 8, 96);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x2997ff, transparent: true, opacity: 0.45 });
        const orbitRing = new THREE.Mesh(ringGeo, ringMat);
        orbitRing.rotation.x = Math.PI / 2.6;
        orbitRing.rotation.y = 0.25;
        scene.add(orbitRing);

        this.globeState.scene = scene;
        this.globeState.camera = camera;
        this.globeState.renderer = renderer;
        this.globeState.earthMesh = earthMesh;
        this.globeState.atmosphereMesh = atmosMesh;

        // Drag interaction
        const dom = renderer.domElement;
        dom.addEventListener('pointerdown', (e) => {
            this.globeState.isDragging = true;
            this.globeState.prevMouse = { x: e.clientX, y: e.clientY };
        });
        window.addEventListener('pointermove', (e) => {
            if (!this.globeState.isDragging) return;
            const dx = e.clientX - this.globeState.prevMouse.x;
            const dy = e.clientY - this.globeState.prevMouse.y;
            this.globeState.targetRot.y += dx * 0.007;
            this.globeState.targetRot.x = Math.max(-1.1, Math.min(1.1, this.globeState.targetRot.x + dy * 0.007));
            this.globeState.prevMouse = { x: e.clientX, y: e.clientY };
        });
        window.addEventListener('pointerup', () => {
            this.globeState.isDragging = false;
        });

        window.addEventListener('resize', () => {
            if (!container.clientWidth) return;
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });

        const animate = () => {
            this.globeState.animId = requestAnimationFrame(animate);
            if (!this.globeState.isDragging) {
                this.globeState.targetRot.y += 0.0022;
            }
            this.globeState.rot.x += (this.globeState.targetRot.x - this.globeState.rot.x) * 0.08;
            this.globeState.rot.y += (this.globeState.targetRot.y - this.globeState.rot.y) * 0.08;
            earthMesh.rotation.x = this.globeState.rot.x;
            earthMesh.rotation.y = this.globeState.rot.y;
            orbitRing.rotation.z += 0.0018;
            renderer.render(scene, camera);
        };
        animate();
    },

    initVectorPills() {
        const pills = document.querySelectorAll('.hero-vector-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                pills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                const key = pill.dataset.vector || 'all';
                this.selectHeroVector(key);
            });
        });
    },

    selectHeroVector(key) {
        const cfg = this.vectorConfigs[key] || this.vectorConfigs.all;
        this.activeVector = key;

        if (this.globeState.atmosphereMesh) {
            this.globeState.atmosphereMesh.material.color.setHex(cfg.colorHex);
        }
        const badge = document.getElementById('hero-globe-badge');
        const m1Lbl = document.getElementById('hero-hud-m1-lbl');
        const m1Val = document.getElementById('hero-hud-m1-val');
        const m2Lbl = document.getElementById('hero-hud-m2-lbl');
        const m2Val = document.getElementById('hero-hud-m2-val');
        const cap = document.getElementById('hero-globe-caption');

        if (badge) badge.textContent = cfg.badgeText;
        if (m1Lbl) m1Lbl.textContent = cfg.metric1Lbl;
        if (m1Val) m1Val.textContent = cfg.metric1Val;
        if (m2Lbl) m2Lbl.textContent = cfg.metric2Lbl;
        if (m2Val) m2Val.textContent = cfg.metric2Val;
        if (cap) cap.textContent = cfg.caption;
    },

    initMetamorphosis() {
        const stepBtns = document.querySelectorAll('.meta-step-btn');
        stepBtns.forEach((btn, idx) => {
            btn.addEventListener('click', () => this.setMetaStep(idx));
        });

        const prevBtn = document.getElementById('meta-prev-btn');
        const nextBtn = document.getElementById('meta-next-btn');
        if (prevBtn) prevBtn.addEventListener('click', () => this.setMetaStep((this.activeMetaStep + 3) % 4));
        if (nextBtn) nextBtn.addEventListener('click', () => this.setMetaStep((this.activeMetaStep + 1) % 4));

        this.setMetaStep(0);
        this.startMetaCanvasAnimation();
    },

    setMetaStep(idx) {
        this.activeMetaStep = idx;
        const data = this.metaSteps[idx];
        if (!data) return;

        document.querySelectorAll('.meta-step-btn').forEach((b, i) => {
            b.classList.toggle('active', i === idx);
        });

        const fill = document.getElementById('meta-progress-fill');
        const pctTxt = document.getElementById('meta-pct-text');
        const badge = document.getElementById('meta-fill-badge');
        const caption = document.getElementById('meta-live-caption');

        if (fill) fill.style.width = data.pct + '%';
        if (pctTxt) pctTxt.textContent = data.pct + '% COMPLETE';
        if (badge) badge.textContent = data.badge;
        if (caption) caption.textContent = data.caption;

        const m1L = document.getElementById('meta-m1-lbl'), m1V = document.getElementById('meta-m1-val');
        const m2L = document.getElementById('meta-m2-lbl'), m2V = document.getElementById('meta-m2-val');
        const m3L = document.getElementById('meta-m3-lbl'), m3V = document.getElementById('meta-m3-val');
        if (m1L) { m1L.textContent = data.m1Lbl; m1V.textContent = data.m1Val; }
        if (m2L) { m2L.textContent = data.m2Lbl; m2V.textContent = data.m2Val; }
        if (m3L) { m3L.textContent = data.m3Lbl; m3V.textContent = data.m3Val; }
    },

    startMetaCanvasAnimation() {
        const canvas = document.getElementById('meta-pipeline-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let t = 0;

        const draw = () => {
            const w = canvas.width = canvas.clientWidth || 500;
            const h = canvas.height = canvas.clientHeight || 230;
            ctx.clearRect(0, 0, w, h);

            // Subtle grid
            ctx.strokeStyle = 'rgba(41, 151, 255, 0.09)';
            ctx.lineWidth = 1;
            for (let x = 0; x < w; x += 36) {
                ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
            }
            for (let y = 0; y < h; y += 36) {
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
            }

            // Dual telemetry waveform responding to activeMetaStep
            const amp = 18 + this.activeMetaStep * 11;
            const freq = 0.02 + this.activeMetaStep * 0.006;

            ctx.beginPath();
            ctx.strokeStyle = '#00F0FF';
            ctx.lineWidth = 2.4;
            for (let x = 0; x < w; x++) {
                const y = h / 2 + Math.sin(x * freq + t) * amp * Math.cos(x * 0.008 - t * 0.4);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            ctx.beginPath();
            ctx.strokeStyle = '#F59E0B';
            ctx.lineWidth = 1.6;
            for (let x = 0; x < w; x++) {
                const y = h / 2 + Math.cos(x * (freq * 1.3) - t * 1.2) * (amp * 0.65);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            t += 0.045;
            requestAnimationFrame(draw);
        };
        draw();
    },

    renderHazardMatrix() {
        const track = document.getElementById('matrix-cards-track');
        if (!track) return;

        const query = (document.getElementById('matrix-search-input')?.value || '').toLowerCase().trim();
        const filtered = this.hazards.filter(h => {
            const catMatch = this.matrixCategory === 'all' || h.category === this.matrixCategory;
            const textMatch = !query ||
                h.title.toLowerCase().includes(query) ||
                h.desc.toLowerCase().includes(query) ||
                h.sensor.toLowerCase().includes(query);
            return catMatch && textMatch;
        });

        track.classList.toggle('is-grid', this.matrixViewMode === 'grid');
        const arrows = document.getElementById('matrix-scroll-arrows');
        if (arrows) arrows.style.display = this.matrixViewMode === 'runway' ? 'flex' : 'none';

        if (!filtered.length) {
            track.innerHTML = `<div style="padding:36px;color:var(--lp-text-muted);font-family:var(--lp-font-mono);">No hazard vectors matched "${query}".</div>`;
            return;
        }

        track.innerHTML = filtered.map(h => `
            <article class="hazard-matrix-card" onclick="OCULA_LANDING.openHazardModal('${h.id}')">
                <span class="hazard-card-index">${h.num}</span>
                <div>
                    <div class="hazard-card-top">
                        <span class="hazard-cat-badge" style="background:${h.catColor}22;color:${h.catColor};border:1px solid ${h.catColor}55;">
                            ${h.catLabel}
                        </span>
                    </div>
                    <div class="hazard-card-icon-hero" style="background:${h.catColor}18;color:${h.catColor};">
                        <i class="fas ${h.icon}"></i>
                    </div>
                    <h3 class="hazard-card-title">${h.title}</h3>
                    <p class="hazard-card-desc">${h.desc}</p>
                </div>
                <div class="hazard-card-footer">
                    <span class="hazard-card-metric">${h.metric}</span>
                    <button type="button" class="hazard-inspect-btn">Specs →</button>
                </div>
            </article>
        `).join('');
    },

    initMatrixControls() {
        const search = document.getElementById('matrix-search-input');
        if (search) search.addEventListener('input', () => this.renderHazardMatrix());

        document.querySelectorAll('.matrix-view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.matrix-view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.matrixViewMode = btn.dataset.view;
                this.renderHazardMatrix();
            });
        });

        document.querySelectorAll('.matrix-filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.matrix-filter-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                this.matrixCategory = pill.dataset.cat;
                this.renderHazardMatrix();
            });
        });

        const track = document.getElementById('matrix-cards-track');
        const leftBtn = document.getElementById('matrix-scroll-left');
        const rightBtn = document.getElementById('matrix-scroll-right');
        if (leftBtn && track) leftBtn.addEventListener('click', () => track.scrollBy({ left: -310, behavior: 'smooth' }));
        if (rightBtn && track) rightBtn.addEventListener('click', () => track.scrollBy({ left: 310, behavior: 'smooth' }));

        // Escape key dismissal for modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeHazardModal();
        });
    },

    openHazardModal(id) {
        const h = this.hazards.find(item => item.id === id);
        const modal = document.getElementById('hazard-spec-modal');
        if (!h || !modal) return;

        document.getElementById('modal-hazard-cat').textContent = h.catLabel;
        document.getElementById('modal-hazard-title').textContent = `${h.num} — ${h.title}`;
        document.getElementById('modal-hazard-desc').textContent = h.desc;
        document.getElementById('modal-hazard-sensor').textContent = h.sensor;
        document.getElementById('modal-hazard-threshold').textContent = h.threshold;

        document.getElementById('modal-bar-sens').style.width = h.specs.sensitivity + '%';
        document.getElementById('modal-val-sens').textContent = h.specs.sensitivity + '%';
        document.getElementById('modal-bar-lat').style.width = h.specs.latency + '%';
        document.getElementById('modal-val-lat').textContent = h.specs.latency + '%';
        document.getElementById('modal-bar-cov').style.width = h.specs.coverage + '%';
        document.getElementById('modal-val-cov').textContent = h.specs.coverage + '%';

        modal.classList.add('is-open');
    },

    closeHazardModal() {
        const modal = document.getElementById('hazard-spec-modal');
        if (modal) modal.classList.remove('is-open');
    },

    renderPlans(scale) {
        const grid = document.getElementById('plans-cards-grid');
        if (!grid) return;
        const plans = this.planSets[scale] || this.planSets.community;
        grid.innerHTML = plans.map(p => `
            <div class="plan-card ${p.featured ? 'plan-featured' : ''}">
                <div>
                    <div class="plan-slot-header"></div>
                    <h3>${p.name}</h3>
                    <span class="plan-duration-pill">${p.duration}</span>
                    <ul class="plan-bullets">
                        ${p.bullets.map(b => `<li><i class="fas fa-check"></i><span>${b}</span></li>`).join('')}
                    </ul>
                </div>
                <div>
                    <div class="plan-divider"></div>
                    <div class="plan-price">${p.price}</div>
                    <button type="button" class="btn-ocula-primary" style="width:100%;justify-content:center;" onclick="AURA_APP.openLoginModal()">
                        <span>Launch Control Panel</span>
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `).join('');
    },

    initPlanSwitcher() {
        document.querySelectorAll('.plan-switch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.plan-switch-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderPlans(btn.dataset.scale);
            });
        });
    },

    initFaq() {
        document.querySelectorAll('.faq-trigger').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.faq-item');
                const wasOpen = item.classList.contains('is-open');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('is-open'));
                if (!wasOpen) item.classList.add('is-open');
            });
        });

        document.querySelectorAll('.faq-filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.faq-filter-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                const cat = pill.dataset.faqCat;
                document.querySelectorAll('.faq-item').forEach(item => {
                    const show = cat === 'all' || item.dataset.faqCat === cat;
                    item.style.display = show ? 'block' : 'none';
                });
            });
        });
    },

    initScrollReveal() {
        const els = document.querySelectorAll('.ocula-reveal');
        if (!('IntersectionObserver' in window)) {
            els.forEach(el => el.classList.add('is-revealed'));
            return;
        }
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        els.forEach(el => obs.observe(el));
    }
};

window.OCULA_LANDING = OCULA_LANDING;
document.addEventListener('DOMContentLoaded', () => {
    OCULA_LANDING.init();
});
