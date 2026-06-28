document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    /* ==========================================================================
       1. LIGHT / DARK THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference, otherwise default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        
        // Add rotational animation class to toggle icon
        themeToggleBtn.style.transform = 'scale(0.8) rotate(180deg)';
        setTimeout(() => {
            themeToggleBtn.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
    });

    /* ==========================================================================
       2. MOBILE MENU INTERACTION
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconOpen = mobileMenuBtn.querySelector('.menu-icon-open');
    const menuIconClose = mobileMenuBtn.querySelector('.menu-icon-close');

    function toggleMobileMenu() {
        const isActive = mobileMenu.classList.toggle('active');
        if (isActive) {
            menuIconOpen.style.display = 'none';
            menuIconClose.style.display = 'block';
            mobileMenu.style.animation = 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards';
        } else {
            menuIconOpen.style.display = 'block';
            menuIconClose.style.display = 'none';
        }
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    const mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuIconOpen.style.display = 'block';
            menuIconClose.style.display = 'none';
        });
    });

    /* ==========================================================================
       3. NAVBAR SCROLL EFFECT & SCROLL SPY
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('header, section');

    window.addEventListener('scroll', () => {
        // Adjust navbar sizing/shadow on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Spy active navigation link highlight
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       4. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once animation is triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       5. DETAILS MODAL (LIGHTBOX) DATA & LOGIC
       ========================================================================== */
    const modal = document.getElementById('details-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');

    // Data Store for Projects
    const projectsData = {
        'health-app': {
            title: 'Aplikasi Kesehatan (Kita Sehat)',
            subtitle: 'Flutter & Flask Health Tracker System',
            category: 'Mobile & Web App',
            desc: 'Sistem aplikasi kesehatan mandiri bernama "Kita Sehat". Aplikasi dikembangkan menggunakan Flutter untuk frontend (mobile & web) dengan arsitektur modern yang intuitif, terhubung via RESTful API ke server backend Flask. Fitur utama mencakup pemantauan kesehatan harian (denyut nadi, tekanan darah), kalkulator BMI otomatis, penjadwalan janji temu dengan dokter klinik terdekat, serta pelacakan riwayat resep obat pengguna.',
            tech: ['Flutter (Dart)', 'Flask (Python)', 'MongoDB', 'REST API', 'GetX State'],
            links: {
                frontend: 'https://github.com/faiz-am/cpstons6',
                backend: 'https://github.com/faiz-am/backensehat'
            },
            isRealImage: true,
            imageSrc: 'assets/project-health.png'
        },
        'paud-elfath': {
            title: 'Website PAUD Elfath Kids',
            subtitle: 'School Profile Website with WordPress',
            category: 'WordPress CMS',
            desc: 'Website profil institusi pendidikan anak usia dini (PAUD) Elfath Kids. Menyediakan informasi pendaftaran siswa baru secara online, galeri dokumentasi kegiatan belajar-mengajar, profil tenaga pendidik, serta agenda kegiatan sekolah untuk mempermudah akses informasi bagi wali murid.',
            tech: ['WordPress', 'Elementor', 'PHP', 'Web Design'],
            link: 'https://dev-paud-elfath-kids.pantheonsite.io/',
            isRealImage: true,
            imageSrc: 'assets/project-elfath.png'
        }
    };

    // Data Store for Certificates
    const certificatesData = {
        'dicoding-cloud': {
            title: 'Belajar Dasar Cloud dan Gen AI di AWS',
            provider: 'Dicoding Indonesia',
            type: 'Pelatihan',
            desc: 'Sertifikasi kompetensi pelatihan dasar Cloud Computing dan Generative AI pada platform AWS. Mempelajari konsep dasar Amazon Web Services, komputasi cloud (EC2), jaringan, database (DynamoDB), keamanan (IAM), migrasi, serta kecerdasan buatan dan AI generatif di AWS.',
            id: '2VX3K8353XYQ',
            link: 'https://www.dicoding.com/certificates/2VX3K8353XYQ'
        },
        'dicoding-ai': {
            title: 'Belajar Dasar AI',
            provider: 'Dicoding Indonesia',
            type: 'Pelatihan',
            desc: 'Sertifikasi kompetensi pelatihan dasar Artificial Intelligence. Mempelajari konsep dasar AI, pengenalan data untuk AI, dasar-dasar Machine Learning (Supervised & Unsupervised Learning), serta konsep Deep Learning untuk pemecahan masalah.',
            id: '07Z6J84M2XQR',
            link: 'https://www.dicoding.com/certificates/07Z6J84M2XQR'
        },
        'huawei-hcia': {
            title: 'HCIA-Cloud Service / HCIA-AI Certification',
            provider: 'Huawei Academy',
            type: 'Pelatihan',
            desc: 'Sertifikat pelatihan teknologi resmi dari Huawei Academy (Dapat disesuaikan dengan judul resmi dan deskripsi detail sertifikat Huawei yang Anda miliki).',
            id: '-',
            link: '#'
        }
    };

    function openModal(htmlContent) {
        modalBody.innerHTML = htmlContent;
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
        lucide.createIcons(); // render icons inside modal
    }

    function closeModal() {
        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto'; // restore scroll
    }

    // Bind Project Click Events
    const projectDetailsBtns = document.querySelectorAll('.view-details-btn');
    projectDetailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            const data = projectsData[projectId];
            
            if (data) {
                let imgHtml = '';
                if (data.isRealImage) {
                    imgHtml = `<img src="${data.imageSrc}" alt="${data.title}" class="modal-img">`;
                } else {
                    imgHtml = `
                        <div class="project-placeholder-img ${data.imageType}">
                            <i data-lucide="${data.imageIcon}" style="width: 64px; height: 64px; opacity: 0.7;"></i>
                        </div>
                    `;
                }

                const tagsHtml = data.tech.map(t => `<span class="tag">${t}</span>`).join('');

                // Custom actions layout depending on whether it has links (frontend/backend) or a single link
                let actionsHtml = '';
                if (data.links) {
                    actionsHtml = `
                        <a href="${data.links.frontend}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.9rem;">
                            <i data-lucide="github"></i>
                            <span>GitHub Frontend</span>
                        </a>
                        <a href="${data.links.backend}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.9rem;">
                            <i data-lucide="github"></i>
                            <span>GitHub Backend</span>
                        </a>
                    `;
                } else {
                    const isWebsite = data.link.includes('pantheonsite.io') || data.link.includes('http');
                    const iconName = isWebsite ? 'external-link' : 'github';
                    const buttonText = isWebsite ? 'Kunjungi Website' : 'Lihat Repository';
                    actionsHtml = `
                        <a href="${data.link}" target="_blank" rel="noopener" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.9rem;">
                            <i data-lucide="${iconName}"></i>
                            <span>${buttonText}</span>
                        </a>
                    `;
                }

                const content = `
                    <h3 class="modal-title">${data.title}</h3>
                    <div class="modal-subtitle">${data.subtitle}</div>
                    
                    <div class="modal-img-container">
                        ${imgHtml}
                    </div>
                    
                    <p class="modal-description">${data.desc}</p>
                    
                    <div class="modal-meta-section">
                        <h4 class="modal-meta-title">Teknologi yang Digunakan:</h4>
                        <div class="modal-tags">
                            ${tagsHtml}
                        </div>
                    </div>
                    
                    <div class="modal-actions" style="display: flex; gap: 12px; flex-wrap: wrap;">
                        ${actionsHtml}
                        <button class="btn btn-secondary" onclick="document.getElementById('details-modal').style.display='none'; document.body.style.overflow='auto';" style="padding: 10px 24px; font-size: 0.9rem;">Tutup</button>
                    </div>
                `;
                openModal(content);
            }
        });
    });

    // Bind Certificate Click Events
    const certCards = document.querySelectorAll('.certificate-card');
    certCards.forEach(card => {
        card.addEventListener('click', () => {
            const certId = card.getAttribute('data-cert');
            const data = certificatesData[certId];
            
            if (data) {
                const isCompetition = data.type === 'Kompetisi';
                const iconName = isCompetition ? 'trophy' : 'award';
                const iconColorClass = isCompetition ? 'trophy-color' : '';
                
                // Real credential verification check
                const onclickHandler = data.link && data.link !== '#' 
                    ? `window.open('${data.link}', '_blank')` 
                    : `alert('Tautan verifikasi tidak tersedia atau ini merupakan sertifikat simulasi/placeholder.')`;
                
                const content = `
                    <div style="text-align: center; margin-bottom: 24px;">
                        <div style="width: 80px; height: 80px; border-radius: 50%; background-color: var(--bg-main); border: 2px dashed var(--color-primary); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                            <i data-lucide="${iconName}" class="${iconColorClass}" style="width: 36px; height: 36px; color: var(--color-secondary);"></i>
                        </div>
                        <h3 class="modal-title" style="margin-bottom: 6px;">Sertifikat Resmi</h3>
                        <div class="modal-subtitle" style="margin-bottom: 0;">${data.type}</div>
                    </div>
                    
                    <div style="background-color: var(--bg-main); border: 1px solid var(--border-color); border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px; position: relative; overflow: hidden;">
                        <div style="position: absolute; top: -10px; right: -10px; font-size: 5rem; opacity: 0.03; font-weight: 800; font-family: var(--font-heading); pointer-events: none;">VERIFIED</div>
                        <h4 style="font-size: 1.4rem; color: var(--text-main); margin-bottom: 8px;">${data.title}</h4>
                        <p style="font-weight: 600; color: var(--color-primary); font-size: 0.95rem; margin-bottom: 16px;">Diberikan oleh: ${data.provider}</p>
                        ${data.id && data.id !== '-' ? `<p style="font-size: 0.8rem; color: var(--text-muted); margin-top: -12px; margin-bottom: 16px;">No. Kredensial: <code>${data.id}</code></p>` : ''}
                        <div style="width: 50px; height: 2px; background-color: var(--border-color); margin: 0 auto 16px auto;"></div>
                        <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; max-width: 480px; margin: 0 auto;">${data.desc}</p>
                    </div>
                    
                    <div style="display: flex; justify-content: center; gap: 12px;">
                        <button class="btn btn-primary" onclick="${onclickHandler}" style="padding: 10px 24px; font-size: 0.9rem;">
                            <i data-lucide="external-link"></i>
                            <span>Verifikasi Kredensial</span>
                        </button>
                        <button class="btn btn-secondary" onclick="document.getElementById('details-modal').style.display='none'; document.body.style.overflow='auto';" style="padding: 10px 24px; font-size: 0.9rem;">Kembali</button>
                    </div>
                `;
                openModal(content);
            }
        });
    });

    // Close Modal Bindings
    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);

    // Escape Key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });

    /* ==========================================================================
       6. CONTACT FORM SUBMISSION (SIMULATION)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const btnSubmit = document.getElementById('btn-submit');
    const formStatusMsg = document.getElementById('form-status-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation check
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                showStatusMsg('Mohon isi semua field formulir terlebih dahulu.', 'error');
                return;
            }

            // Lock and show loader on button
            btnSubmit.disabled = true;
            const originalBtnHtml = btnSubmit.innerHTML;
            btnSubmit.innerHTML = `
                <div class="loader-spinner" style="width: 18px; height: 18px; border: 2px solid var(--text-inverse); border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite; margin-right: 8px;"></div>
                <span>Mengirim...</span>
            `;
            
            // Add spin animation dynamically if not present
            if (!document.getElementById('spinner-style')) {
                const styleSheet = document.createElement("style");
                styleSheet.id = 'spinner-style';
                styleSheet.innerText = `
                    @keyframes spin {
                        to { transform: rotate(360deg); }
                    }
                    .loader-spinner { display: inline-block; }
                `;
                document.head.appendChild(styleSheet);
            }

            // Simulate server network request delay (1.2 seconds)
            setTimeout(() => {
                showStatusMsg(`Terima kasih, ${name}! Pesan Anda tentang "${subject}" berhasil dikirim. Riyan akan segera menghubungi Anda.`, 'success');
                contactForm.reset();
                
                // Restore button
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = originalBtnHtml;
                lucide.createIcons(); // re-render icon in button
            }, 1200);
        });
    }

    function showStatusMsg(text, type) {
        formStatusMsg.textContent = text;
        formStatusMsg.className = `status-msg ${type}`;
        formStatusMsg.style.display = 'block';

        // Auto hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formStatusMsg.style.display = 'none';
            }, 5000);
        }
    }
});
