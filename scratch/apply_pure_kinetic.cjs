const fs = require('fs');
const path = 'go-app/templates/pages/profil_tentang.html';
let c = fs.readFileSync(path, 'utf8');

// ============================================================
// 1. CSS REPLACEMENT
// ============================================================
const cssStartMarker = '    /* ===== Filosofi Lambang AI UNMUL';
const cssEndMarker = '    /* ===== Backstage Gallery 3D Stage';

const cssi = c.indexOf(cssStartMarker);
const cssj = c.indexOf(cssEndMarker);
if (cssi < 0 || cssj < 0) { console.error('CSS markers not found'); process.exit(1); }

const newCSS = `    /* ===== Filosofi Lambang AI UNMUL: Pure Polos & Kinetic Center Build ===== */
    .lambang-scrolly-viewport {
        position: -webkit-sticky;
        position: sticky;
        top: 5.25rem;
        min-height: calc(100vh - 5.25rem);
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: center;
        padding: 0.5rem 1.5rem 1.5rem;
        box-sizing: border-box;
        z-index: 10;
    }
    @media (max-width: 640px) {
        .lambang-scrolly-viewport {
            top: 4rem;
            min-height: calc(100vh - 4rem);
            padding: 0.5rem 0.75rem 1rem;
        }
    }

    /* Pure Polos 2-Column Container (NO CARDS, NO BORDERS) */
    .pure-showcase-container {
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1fr;
        gap: 2rem;
        align-items: center;
        padding-top: 0.5rem;
    }
    @media (min-width: 768px) {
        .pure-showcase-container {
            grid-template-columns: 260px 1fr;
            gap: 3.5rem;
            padding-top: 1rem;
        }
    }

    /* Emblem Rig: Floating Cleanly in Space */
    .logo-stage-pure {
        position: relative;
        width: 100%;
        max-width: 260px;
        aspect-ratio: 1 / 1;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
    }

    .logo-ambient-spotlight {
        position: absolute;
        width: 240px;
        height: 240px;
        border-radius: 9999px;
        filter: blur(75px);
        opacity: 0.22;
        pointer-events: none;
        transition: background-color 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    [data-theme="ai_unmul"] .logo-ambient-spotlight,
    [data-theme="ai_unmul_light"] .logo-ambient-spotlight,
    .light .logo-ambient-spotlight {
        opacity: 0.15;
        filter: blur(65px);
    }

    .logo-camera-rig {
        position: relative;
        width: 250px;
        height: 250px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform-origin: center center;
        transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
        will-change: transform;
    }
    @media (max-width: 767px) {
        .logo-camera-rig {
            width: 210px;
            height: 210px;
        }
    }

    .logo-anatomi-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        opacity: 0;
        transform: scale(0.98);
        transition: opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.45s ease;
        pointer-events: none;
        user-select: none;
        will-change: opacity, transform;
    }
    .logo-anatomi-layer.is-base {
        opacity: 0.28;
        transform: scale(1);
    }
    [data-theme="ai_unmul"] .logo-anatomi-layer.is-base,
    [data-theme="ai_unmul_light"] .logo-anatomi-layer.is-base,
    .light .logo-anatomi-layer.is-base {
        opacity: 0.18;
    }
    .logo-anatomi-layer.is-active {
        opacity: 1;
        transform: scale(1);
        filter: drop-shadow(0 0 20px var(--layer-glow, rgba(225, 29, 72, 0.35)));
    }

    /* Animata Kinetic Center Build Text Animation */
    .kinetic-target {
        will-change: transform, opacity, filter;
        transition: opacity 0.36s cubic-bezier(0.2, 0.8, 0.2, 1),
                    transform 0.36s cubic-bezier(0.2, 0.8, 0.2, 1),
                    filter 0.36s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .kinetic-target.kinetic-exit {
        opacity: 0 !important;
        transform: translateY(-8px) scale(0.99) !important;
        filter: blur(3px) !important;
        transition-duration: 0.22s;
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    .kinetic-target.kinetic-enter {
        opacity: 0 !important;
        transform: translateY(12px) scale(0.985) !important;
        filter: blur(4px) !important;
    }

    /* Staggered transition delays for cinematic kinetic build */
    .kinetic-delay-1 { transition-delay: 0.00s; }
    .kinetic-delay-2 { transition-delay: 0.04s; }
    .kinetic-delay-3 { transition-delay: 0.08s; }
    .kinetic-delay-4 { transition-delay: 0.12s; }
    .kinetic-delay-5 { transition-delay: 0.16s; }

    /* Minimal chapter track indicator (clean, pure, no card) */
    .pure-chapter-indicator {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-bottom: 1.25rem;
    }
    .pure-chapter-step {
        width: 28px;
        height: 3px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.15);
        transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        cursor: pointer;
    }
    [data-theme="ai_unmul"] .pure-chapter-step,
    [data-theme="ai_unmul_light"] .pure-chapter-step,
    .light .pure-chapter-step {
        background: rgba(0, 0, 0, 0.12);
    }
    .pure-chapter-step.is-active {
        width: 48px;
        background: var(--active-ch-color, #e11d48);
        box-shadow: 0 0 10px var(--active-ch-color, #e11d48);
    }

    /* Pure essence quote line (no card background, just clean typography) */
    .pure-quote-line {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        margin-top: 1.5rem;
        padding-left: 1rem;
        border-left: 2px solid var(--active-ch-color, #e11d48);
        transition: border-color 0.4s ease;
    }

`;

c = c.substring(0, cssi) + newCSS + c.substring(cssj);

// ============================================================
// 2. HTML REPLACEMENT
// ============================================================
const htmlStartMarker = '        <!-- ================= 4. BEDAH ANATOMI LAMBANG';
const htmlEndStr = '</section>';

const htmli = c.indexOf(htmlStartMarker);
if (htmli < 0) { console.error('HTML start marker not found'); process.exit(1); }
let htmlj = c.indexOf(htmlEndStr, htmli);
if (htmlj < 0) { console.error('HTML end marker not found'); process.exit(1); }
htmlj += htmlEndStr.length;

const newHTML = `        <!-- ================= 4. BEDAH ANATOMI LAMBANG (PURE POLOS & KINETIC BUILD) ================= -->
        <section class="relative w-full scroll-mt-28" id="lambangSection" aria-label="Filosofi Lambang Resmi">
            <!-- Pinned Scroll Track: 280vh track ensures peaceful, accurate scroll pacing -->
            <div id="scrollyTrack" class="relative" style="height: 280vh;">
                <!-- Sticky Scrollytelling Viewport: PURE POLOS (No Card in Card) -->
                <div class="lambang-scrolly-viewport">
                    
                    <!-- Section Header -->
                    <div class="text-center mb-3 sm:mb-5">
                        <h2 class="text-2xl sm:text-3xl font-black tracking-tight">
                            Filosofi Lambang <span class="text-gradient-brand">AI UNMUL</span>
                        </h2>
                        <p class="text-xs sm:text-sm opacity-60 max-w-md mx-auto mt-1 leading-relaxed">
                            Setiap elemen simbolik merangkum identitas, arah juang, dan semangat kekeluargaan mahasiswa Informatika.
                        </p>
                    </div>

                    <!-- Pure Polos 2-Column Showcase: Logo & Text ONLY -->
                    <div class="pure-showcase-container" id="pureShowcase">

                        <!-- Left: Floating Emblem Rig -->
                        <div class="flex items-center justify-center">
                            <div class="logo-stage-pure" id="logoStageClean">
                                <div id="scrollyAmbientGlow" class="logo-ambient-spotlight" style="background-color: #8D021F;"></div>
                                <div id="logoCameraRig" class="logo-camera-rig">
                                    <img src="/static/images/logo/logo_anatomi_base_grey.png" 
                                         alt="Insignia Resmi AI UNMUL Base Grayscale" 
                                         class="logo-anatomi-layer is-base" />
                                    <img src="/static/images/logo/logo_anatomi_tulisan.png" 
                                         alt="Tulisan Melengkung" 
                                         class="logo-anatomi-layer is-active" 
                                         data-layer="0" />
                                    <img src="/static/images/logo/logo_anatomi_4pilar.png" 
                                         alt="4 Orang Bergandengan" 
                                         class="logo-anatomi-layer" 
                                         data-layer="1" />
                                    <img src="/static/images/logo/logo_anatomi_prosesor.png" 
                                         alt="Prosesor Komputer" 
                                         class="logo-anatomi-layer" 
                                         data-layer="2" />
                                    <img src="/static/images/logo/logo_anatomi_otak.png" 
                                         alt="Simbol Otak Manusia" 
                                         class="logo-anatomi-layer" 
                                         data-layer="3" />
                                    <img src="/static/images/logo/logo_anatomi_buku.png" 
                                         alt="Buku Terbuka" 
                                         class="logo-anatomi-layer" 
                                         data-layer="4" />
                                    <img src="/static/images/logo/logo_anatomi_full.png" 
                                         alt="Kesatuan Lambang Utuh" 
                                         class="logo-anatomi-layer" 
                                         data-layer="5" />
                                </div>
                            </div>
                        </div>

                        <!-- Right: Kinetic Narrative Text (Pure typography, no box) -->
                        <div class="flex flex-col justify-center" id="lambangSwapStage">
                            
                            <!-- Slim Chapter Track (Clickable bar segments) -->
                            <div class="pure-chapter-indicator" id="chapterSteps" style="--active-ch-color: #e11d48;">
                                <div class="pure-chapter-step is-active" onclick="goToChapter(0)" title="01 Tulisan"></div>
                                <div class="pure-chapter-step" onclick="goToChapter(1)" title="02 4 Pilar"></div>
                                <div class="pure-chapter-step" onclick="goToChapter(2)" title="03 Prosesor"></div>
                                <div class="pure-chapter-step" onclick="goToChapter(3)" title="04 Otak"></div>
                                <div class="pure-chapter-step" onclick="goToChapter(4)" title="05 Buku"></div>
                                <div class="pure-chapter-step" onclick="goToChapter(5)" title="06 Sirkuit"></div>
                            </div>

                            <!-- Kicker / Badge -->
                            <div class="kinetic-target kinetic-delay-1 flex items-center gap-2 mb-2">
                                <span class="text-[11px] font-mono uppercase tracking-widest font-bold" id="swapKicker" style="color: #e11d48;">
                                    Elemen 01 dari 06 &bull; AD Bab V Pasal 9
                                </span>
                            </div>

                            <!-- Title -->
                            <h3 class="kinetic-target kinetic-delay-2 text-2xl sm:text-3xl font-black mb-1.5 leading-tight tracking-tight text-base-content" id="swapTitle">
                                Tulisan Melengkung
                            </h3>

                            <!-- Subtitle -->
                            <h4 class="kinetic-target kinetic-delay-3 text-sm sm:text-base font-semibold opacity-60 mb-3.5" id="swapSubtitle">
                                Payung Aspirasi Mahasiswa
                            </h4>

                            <!-- Body -->
                            <p class="kinetic-target kinetic-delay-4 text-sm sm:text-base opacity-80 leading-relaxed max-w-xl mb-2" id="swapBody">
                                Tulisan &ldquo;ASSOCIATION OF INFORMATICS&rdquo; yang melengkung membentuk kubah menyerupai payung yang menaungi seluruh mahasiswa Informatika. Simbol ini menegaskan mandat himpunan sebagai rumah aspirasi yang senantiasa mengadvokasi, melindungi, dan menyalurkan segenap potensi akademik maupun non-akademik.
                            </p>

                            <!-- Pure Quote Line (No card background) -->
                            <div class="kinetic-target kinetic-delay-5 pure-quote-line" id="swapQuoteLine" style="--active-ch-color: #e11d48;">
                                <p class="text-xs sm:text-sm opacity-90 italic leading-relaxed" id="swapIntisariText">
                                    &ldquo;Rumah aspirasi, advokasi, dan perlindungan segenap potensi mahasiswa.&rdquo;
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>`;

c = c.substring(0, htmli) + newHTML + c.substring(htmlj);

// ============================================================
// 3. JAVASCRIPT REPLACEMENT
// ============================================================
const jsStartMarker = '    // ===== Positional Scrollytelling: Filosofi Lambang AI UNMUL';
const jsi = c.indexOf(jsStartMarker);
if (jsi < 0) { console.error('JS start marker not found'); process.exit(1); }

// Find closing })(); for this block
let jsj = -1;
let depth = 0;
const lines = c.substring(jsi).split('\n');
let charCount = 0;
for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('(function()')) depth++;
    if (lines[i].trim() === '})();' && depth > 0) {
        depth--;
        if (depth === 0) {
            charCount += lines[i].length + 1;
            jsj = jsi + charCount;
            break;
        }
    }
    charCount += lines[i].length + 1;
}

if (jsj < 0) { console.error('JS end marker not found'); process.exit(1); }

const newJS = `    // ===== Positional Scrollytelling: Filosofi Lambang AI UNMUL (Pure Polos & Kinetic Center Build) =====
    (function() {
        const chapters = [
            {
                kicker: "Elemen 01 dari 06 \u2022 AD Bab V Pasal 9",
                title: "Tulisan Melengkung",
                subtitle: "Payung Aspirasi Mahasiswa",
                body: "Tulisan \u201cASSOCIATION OF INFORMATICS\u201d yang melengkung membentuk kubah menyerupai payung yang menaungi seluruh mahasiswa Informatika. Simbol ini menegaskan mandat himpunan sebagai rumah aspirasi yang senantiasa mengadvokasi, melindungi, dan menyalurkan segenap potensi akademik maupun non-akademik.",
                intisari: "\u201cRumah aspirasi, advokasi, dan perlindungan segenap potensi mahasiswa.\u201d",
                color: '#e11d48',
                lightColor: '#8D021F',
                glow: 'rgba(225, 29, 72, 0.4)',
                camera: 'scale(1.03) translateY(-4px)'
            },
            {
                kicker: "Elemen 02 dari 06 \u2022 AD Bab V Pasal 9",
                title: "4 Orang Bergandengan",
                subtitle: "Pilar Sinergi Kekeluargaan",
                body: "Empat figur yang saling merangkul di setiap sudut melambangkan persatuan empat pilar civitas akademika: Mahasiswa, Dosen, Tenaga Kependidikan, dan Alumni. Kebersamaan erat ini mencerminkan asas kekeluargaan dan gotong royong yang menjadi napas perjuangan organisasi.",
                intisari: "\u201cSinergi empat pilar civitas akademika dalam ikatan gotong royong.\u201d",
                color: '#10b981',
                lightColor: '#009B4C',
                glow: 'rgba(16, 185, 129, 0.4)',
                camera: 'scale(1.04) translateY(-2px)'
            },
            {
                kicker: "Elemen 03 dari 06 \u2022 AD Bab V Pasal 9",
                title: "Unit Prosesor Komputer",
                subtitle: "Pusat Logika & Gerak Serempak",
                body: "Unit prosesor mikro di bagian pusat lambang merefleksikan daya komputasi, ketepatan logika, dan keselarasan gerak. Seperti prosesor yang mengorkestrasi miliaran instruksi secara serempak, AI UNMUL bergerak terstruktur dan adaptif di garda terdepan era komputasi modern.",
                intisari: "\u201cOrkestrasi gerak terstruktur dan ketepatan nalar komputasi.\u201d",
                color: '#f43f5e',
                lightColor: '#8D021F',
                glow: 'rgba(244, 63, 94, 0.4)',
                camera: 'scale(1.05) translateY(-2px)'
            },
            {
                kicker: "Elemen 04 dari 06 \u2022 AD Bab V Pasal 9",
                title: "Simbol Otak Manusia",
                subtitle: "Daya Nalar Kritis & Integritas",
                body: "Dua belahan hemisfer otak melambangkan kapasitas intelektual tak terbatas, daya nalar kritis, dan etika kecerdasan buatan. Mahasiswa Informatika dituntut untuk tidak hanya cakap dalam sintaksis kode, tetapi juga memiliki kepekaan nalar dan integritas moral dalam berinovasi.",
                intisari: "\u201cKeseimbangan kecerdasan intelektual, inovasi sains, dan etika moral.\u201d",
                color: '#eab308',
                lightColor: '#b45309',
                glow: 'rgba(234, 179, 8, 0.4)',
                camera: 'scale(1.04) translateY(-4px)'
            },
            {
                kicker: "Elemen 05 dari 06 \u2022 AD Bab V Pasal 9",
                title: "Buku Terbuka",
                subtitle: "Khazanah Ilmu & Fondasi Tri Dharma",
                body: "Hamparan buku terbuka di alas lambang menjadi fondasi utama tempat berdirinya seluruh teknologi: khazanah ilmu pengetahuan dan etika akademis. Menjadi pengingat abadi bahwa segala karya teknologi harus berakar pada Tri Dharma Perguruan Tinggi demi kemaslahatan masyarakat.",
                intisari: "\u201cLandasan ilmu pengetahuan dan pengabdian Tri Dharma Perguruan Tinggi.\u201d",
                color: '#e11d48',
                lightColor: '#8D021F',
                glow: 'rgba(225, 29, 72, 0.4)',
                camera: 'scale(1.04) translateY(-6px)'
            },
            {
                kicker: "Elemen 06 dari 06 \u2022 AD Bab V Pasal 9",
                title: "Sirkuit Segi Delapan",
                subtitle: "Kesatuan Harmoni 8 Penjuru Nusantara",
                body: "Bentuk segi delapan merefleksikan 8 penjuru mata angin pembawa keberkahan dan kemakmuran nusantara, berpadu jalur sirkuit bus data digital. Menyimbolkan bahwa alumni dan karya inovasi AI UNMUL siap menyebar membawa dampak positif nyata ke seantero penjuru negeri.",
                intisari: "\u201cEkspansi kemaslahatan karya teknologi ke delapan penjuru nusantara.\u201d",
                color: '#10b981',
                lightColor: '#009B4C',
                glow: 'rgba(16, 185, 129, 0.4)',
                camera: 'scale(1.01) translateY(0px)'
            }
        ];

        let activeIdx = 0;
        let isProgrammatic = false;
        let progTimer = null;

        const rig = document.getElementById('logoCameraRig');
        const layers = Array.from(document.querySelectorAll('.logo-anatomi-layer[data-layer]'));
        const ambientGlow = document.getElementById('scrollyAmbientGlow');
        const scrollyTrack = document.getElementById('scrollyTrack');
        const chapterSteps = document.getElementById('chapterSteps');
        const quoteLine = document.getElementById('swapQuoteLine');

        // Swap target elements
        const swapKicker = document.getElementById('swapKicker');
        const swapTitle = document.getElementById('swapTitle');
        const swapSubtitle = document.getElementById('swapSubtitle');
        const swapBody = document.getElementById('swapBody');
        const swapIntisariText = document.getElementById('swapIntisariText');

        const animTargets = Array.from(document.querySelectorAll('.kinetic-target'));

        function isDarkMode() {
            return document.documentElement.classList.contains('dark') ||
                   document.documentElement.getAttribute('data-theme') === 'ai_unmul_dark';
        }

        function setChapter(targetIdx, smooth = true, direction = 1) {
            if (targetIdx < 0 || targetIdx >= chapters.length) return;
            const prevIdx = activeIdx;
            const changed = (targetIdx !== prevIdx);
            activeIdx = targetIdx;
            const ch = chapters[targetIdx];
            if (!ch) return;
            const themeColor = isDarkMode() ? ch.color : ch.lightColor;

            // 1. Camera Rig gentle movement
            if (rig) {
                rig.style.transform = ch.camera;
            }

            // 2. High-res anatomical layers
            layers.forEach((layer, i) => {
                const isActive = (i === targetIdx);
                layer.classList.toggle('is-active', isActive);
                if (isActive) {
                    layer.style.setProperty('--layer-glow', ch.glow);
                }
            });

            // 3. Ambient diffuse glow
            if (ambientGlow) {
                ambientGlow.style.backgroundColor = themeColor;
            }

            // 4. Slim chapter indicator steps
            if (chapterSteps) {
                chapterSteps.style.setProperty('--active-ch-color', themeColor);
                const steps = chapterSteps.querySelectorAll('.pure-chapter-step');
                steps.forEach((step, i) => {
                    step.classList.toggle('is-active', i === targetIdx);
                });
            }

            if (quoteLine) {
                quoteLine.style.setProperty('--active-ch-color', themeColor);
            }

            // 5. Animata Kinetic Center Build text animation
            if (!changed) {
                if (swapKicker) swapKicker.style.color = themeColor;
                return;
            }

            if (!smooth) {
                if (swapKicker) {
                    swapKicker.textContent = ch.kicker;
                    swapKicker.style.color = themeColor;
                }
                if (swapTitle) swapTitle.textContent = ch.title;
                if (swapSubtitle) swapSubtitle.textContent = ch.subtitle;
                if (swapBody) swapBody.textContent = ch.body;
                if (swapIntisariText) swapIntisariText.textContent = ch.intisari;
                return;
            }

            // Exit animation: glide upwards with subtle blur
            animTargets.forEach(el => {
                el.classList.remove('kinetic-enter');
                el.classList.add('kinetic-exit');
            });

            setTimeout(() => {
                // Update text content
                if (swapKicker) {
                    swapKicker.textContent = ch.kicker;
                    swapKicker.style.color = themeColor;
                }
                if (swapTitle) swapTitle.textContent = ch.title;
                if (swapSubtitle) swapSubtitle.textContent = ch.subtitle;
                if (swapBody) swapBody.textContent = ch.body;
                if (swapIntisariText) swapIntisariText.textContent = ch.intisari;

                // Enter animation: glide up from below with blur resolve
                animTargets.forEach(el => {
                    el.classList.remove('kinetic-exit');
                    el.classList.add('kinetic-enter');
                });

                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        animTargets.forEach(el => {
                            el.classList.remove('kinetic-enter');
                        });
                    });
                });
            }, 180);
        }

        // Expose globally so step indicators or script can call
        window.goToChapter = function(targetIdx) {
            if (targetIdx < 0 || targetIdx >= chapters.length) return;
            const dir = targetIdx >= activeIdx ? 1 : -1;
            setChapter(targetIdx, true, dir);

            if (scrollyTrack) {
                const stickyTop = window.innerWidth <= 640 ? 64 : 84;
                const trackTop = window.scrollY + scrollyTrack.getBoundingClientRect().top;
                const pinnedStart = trackTop - stickyTop;
                const viewport = scrollyTrack.querySelector('.lambang-scrolly-viewport');
                const viewportH = viewport ? viewport.offsetHeight : window.innerHeight;
                const maxScroll = scrollyTrack.offsetHeight - viewportH;
                
                if (maxScroll > 0) {
                    const targetScroll = pinnedStart + ((targetIdx + 0.5) / chapters.length) * maxScroll;
                    isProgrammatic = true;
                    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                    clearTimeout(progTimer);
                    progTimer = setTimeout(() => {
                        isProgrammatic = false;
                    }, 700);
                }
            }
        };

        // Continuous Scrollytelling
        let ticking = false;
        function onScroll() {
            if (isProgrammatic || !scrollyTrack) return;
            if (!ticking) {
                requestAnimationFrame(() => {
                    const stickyTop = window.innerWidth <= 640 ? 64 : 84;
                    const rect = scrollyTrack.getBoundingClientRect();
                    const scrolled = stickyTop - rect.top;
                    const viewport = scrollyTrack.querySelector('.lambang-scrolly-viewport');
                    const viewportH = viewport ? viewport.offsetHeight : window.innerHeight;
                    const maxScroll = scrollyTrack.offsetHeight - viewportH;
                    
                    if (maxScroll > 0) {
                        const progress = Math.min(Math.max(scrolled / maxScroll, 0), 0.999);
                        const targetIdx = Math.floor(progress * chapters.length);
                        if (targetIdx !== activeIdx && targetIdx >= 0 && targetIdx < chapters.length) {
                            setChapter(targetIdx, true, targetIdx > activeIdx ? 1 : -1);
                        }
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true });

        // Touch Swipe
        const stage = document.getElementById('lambangSwapStage');
        if (stage) {
            let touchStartX = 0;
            let touchStartY = 0;
            stage.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchStartY = e.touches[0].clientY;
                }
            }, { passive: true });

            stage.addEventListener('touchend', (e) => {
                if (e.changedTouches.length === 1) {
                    const deltaX = e.changedTouches[0].clientX - touchStartX;
                    const deltaY = e.changedTouches[0].clientY - touchStartY;
                    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
                        window.goToChapter(activeIdx + (deltaX < 0 ? 1 : -1));
                    }
                }
            }, { passive: true });
        }

        // Theme Mutation Observer
        const themeObs = new MutationObserver(() => setChapter(activeIdx, false));
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

        // Initial setup
        setChapter(0, false);
    })();
`;

c = c.substring(0, jsi) + newJS + c.substring(jsj);

fs.writeFileSync(path, c, 'utf8');
console.log('Successfully applied Pure Polos & Kinetic Center Build to profil_tentang.html!');

