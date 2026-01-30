/* ============================================
   CYBERSECURITY PORTFOLIO - GLOBAL SCRIPTS
   Pure JavaScript - No Frameworks
   ============================================ */

/* ============================================
   TRANSLATIONS / I18N SYSTEM
   ============================================ */
const translations = {
    en: {
        // Navigation
        nav_home: "Home",
        nav_services: "Services",
        nav_skills: "Skills",
        nav_about: "About Me",
        nav_contact: "Contact",

        // Hero Section
        hero_badge: "Available for Hire",
        hero_title: "Penetration Testing",
        hero_subtitle: "Offensive Security | Ethical Hacking | Red Team",
        hero_description: "I am Younes Boussedari, a cybersecurity student specializing in Penetration Testing. I focus on identifying vulnerabilities, exploiting security weaknesses, and helping organizations strengthen their defenses through ethical hacking.",
        hero_highlight_1: "Web Application Testing",
        hero_highlight_2: "Network Penetration Testing",
        hero_cta_primary: "Get Started",
        hero_cta_secondary: "Learn More",

        // Services Section
        services_title: "Services",
        services_subtitle: "Professional cybersecurity services to protect your organization",
        service_web_title: "Web Application Testing",
        service_web_desc: "Identifying vulnerabilities such as SQL Injection, XSS, authentication flaws, and misconfigurations.",
        service_network_title: "Network Penetration Testing",
        service_network_desc: "Assessing network security by scanning, enumerating, and exploiting services.",
        service_vuln_title: "Vulnerability Scanning",
        service_vuln_desc: "Comprehensive vulnerability assessments using industry-standard tools.",
        service_labs_title: "Ethical Hacking Labs",
        service_labs_desc: "Hands-on lab environments for testing and research.",

        // Skills Section
        skills_title: "Skills & Expertise",
        skills_subtitle: "Technical competencies and specialized knowledge",
        skills_offensive: "Offensive Security",
        skills_defensive: "Defensive Security",
        skills_linux: "Linux & Operations",

        // Tools Section
        tools_title: "Tools & Technologies",
        tools_subtitle: "Industry-standard tools for penetration testing and security analysis",
        tools_offensive: "Offensive Security Tools",
        tools_defensive: "Defensive Security Tools",
        tools_linux: "Linux Core",

        // Articles Section
        articles_title: "Articles & Research",
        articles_subtitle: "Knowledge sharing and technical writeups",
        article_read_more: "Read More",

        // Dashboard Section
        dashboard_title: "Security Dashboard",
        dashboard_stats_labs: "Labs Completed",
        dashboard_stats_tools: "Tools Mastered",
        dashboard_stats_articles: "Articles Written",
        dashboard_stats_skills: "Skills Level",
        dashboard_system_status: "System Status",
        dashboard_recent_activity: "Recent Activity",

        // About Section
        about_title: "About Me",
        about_description: "My name is Younes Boussedari, a cybersecurity student with a strong focus on Penetration Testing and offensive security. I specialize in identifying security weaknesses through structured testing methodologies, simulating real-world attacks, and analyzing how systems fail under adversarial conditions.",
        about_mindset: "Red + Blue Mindset",
        about_mindset_desc: "I focus on understanding how attacks really work, then think like a defender to detect and mitigate them.",

        // Contact Section
        contact_title: "Get In Touch",
        contact_subtitle: "Secure communication channels",
        contact_email: "Email",
        contact_phone: "Phone",
        contact_github: "GitHub",
        contact_linkedin: "LinkedIn",
        contact_twitter: "Twitter",
        contact_instagram: "Instagram",
        contact_whatsapp: "WhatsApp",

        // Login Page
        login_welcome: "Hello, welcome!",
        login_welcome_desc: "Access the secure portal to view detailed reports and resources.",
        login_title: "Sign In",
        login_email: "Email Address",
        login_password: "Password",
        login_remember: "Remember me",
        login_forgot: "Forgot password?",
        login_button: "Login",
        login_no_account: "Not a member yet?",
        login_signup: "Sign up",
        login_view_more: "View more",

        // Footer
        footer_quick_links: "Quick Links",
        footer_services: "Services",
        footer_resources: "Resources",
        footer_contact: "Contact",
        footer_copyright: "© 2024 Younes Boussedari. All rights reserved.",
        disclaimer_title: "Disclaimer",
        disclaimer_text: "All content on this website is for educational and ethical purposes only.",

        // Controls
        controls_theme: "Theme",
        controls_language: "Language",
        controls_accent: "Accent Color",
        controls_font_size: "Font Size",
        controls_density: "Layout Density"
    },
    fr: {
        // Navigation
        nav_home: "Accueil",
        nav_services: "Services",
        nav_skills: "Compétences",
        nav_about: "À Propos",
        nav_contact: "Contact",

        // Hero Section
        hero_badge: "Disponible",
        hero_title: "Tests de Pénétration",
        hero_subtitle: "Sécurité Offensive | Hacking Éthique | Red Team",
        hero_description: "Je suis Younes Boussedari, étudiant en cybersécurité spécialisé dans les tests de pénétration. Je me concentre sur l'identification des vulnérabilités, l'exploitation des failles de sécurité et l'aide aux organisations pour renforcer leurs défenses grâce au hacking éthique.",
        hero_highlight_1: "Tests d'Applications Web",
        hero_highlight_2: "Tests de Pénétration Réseau",
        hero_cta_primary: "Commencer",
        hero_cta_secondary: "En Savoir Plus",

        // Services Section
        services_title: "Services",
        services_subtitle: "Services professionnels de cybersécurité pour protéger votre organisation",
        service_web_title: "Tests d'Applications Web",
        service_web_desc: "Identification des vulnérabilités telles que SQL Injection, XSS, failles d'authentification et mauvaises configurations.",
        service_network_title: "Tests de Pénétration Réseau",
        service_network_desc: "Évaluation de la sécurité du réseau par scanning, énumération et exploitation de services.",
        service_vuln_title: "Scan de Vulnérabilités",
        service_vuln_desc: "Évaluations complètes de vulnérabilités utilisant des outils standards de l'industrie.",
        service_labs_title: "Labs de Hacking Éthique",
        service_labs_desc: "Environnements de laboratoire pour les tests et la recherche.",

        // Skills Section
        skills_title: "Compétences & Expertise",
        skills_subtitle: "Compétences techniques et connaissances spécialisées",
        skills_offensive: "Sécurité Offensive",
        skills_defensive: "Sécurité Défensive",
        skills_linux: "Linux & Opérations",

        // Tools Section
        tools_title: "Outils & Technologies",
        tools_subtitle: "Outils standards de l'industrie pour les tests de pénétration et l'analyse de sécurité",
        tools_offensive: "Outils de Sécurité Offensive",
        tools_defensive: "Outils de Sécurité Défensive",
        tools_linux: "Cœur Linux",

        // Articles Section
        articles_title: "Articles & Recherche",
        articles_subtitle: "Partage de connaissances et writeups techniques",
        article_read_more: "Lire la Suite",

        // Dashboard Section
        dashboard_title: "Tableau de Bord Sécurité",
        dashboard_stats_labs: "Labs Complétés",
        dashboard_stats_tools: "Outils Maîtrisés",
        dashboard_stats_articles: "Articles Écrits",
        dashboard_stats_skills: "Niveau de Compétences",
        dashboard_system_status: "Statut du Système",
        dashboard_recent_activity: "Activité Récente",

        // About Section
        about_title: "À Propos de Moi",
        about_description: "Je m'appelle Younes Boussedari, étudiant en cybersécurité avec un fort intérêt pour les tests de pénétration et la sécurité offensive. Je me spécialise dans l'identification des faiblesses de sécurité par des méthodologies de test structurées, la simulation d'attaques réelles et l'analyse de la façon dont les systèmes échouent dans des conditions adverses.",
        about_mindset: "Mindset Red + Blue",
        about_mindset_desc: "Je me concentre sur la compréhension du fonctionnement réel des attaques, puis je pense comme un défenseur pour les détecter et les atténuer.",

        // Contact Section
        contact_title: "Contactez-Moi",
        contact_subtitle: "Canaux de communication sécurisés",
        contact_email: "Email",
        contact_phone: "Téléphone",
        contact_github: "GitHub",
        contact_linkedin: "LinkedIn",
        contact_twitter: "Twitter",
        contact_instagram: "Instagram",
        contact_whatsapp: "WhatsApp",

        // Login Page
        login_welcome: "Bonjour, bienvenue!",
        login_welcome_desc: "Accédez au portail sécurisé pour consulter les rapports détaillés et les ressources.",
        login_title: "Connexion",
        login_email: "Adresse Email",
        login_password: "Mot de Passe",
        login_remember: "Se souvenir de moi",
        login_forgot: "Mot de passe oublié?",
        login_button: "Connexion",
        login_no_account: "Pas encore membre?",
        login_signup: "S'inscrire",
        login_view_more: "Voir plus",

        // Footer
        footer_quick_links: "Liens Rapides",
        footer_services: "Services",
        footer_resources: "Ressources",
        footer_contact: "Contact",
        footer_copyright: "© 2024 Younes Boussedari. Tous droits réservés.",
        disclaimer_title: "Avertissement",
        disclaimer_text: "Tout le contenu de ce site est à des fins éducatives et éthiques uniquement.",

        // Controls
        controls_theme: "Thème",
        controls_language: "Langue",
        controls_accent: "Couleur d'Accent",
        controls_font_size: "Taille de Police",
        controls_density: "Densité de la Mise en Page"
    },
    ar: {
        // Navigation
        nav_home: "الرئيسية",
        nav_services: "الخدمات",
        nav_skills: "المهارات",
        nav_about: "من أنا",
        nav_contact: "تواصل معي",

        // Hero Section
        hero_badge: "متاح للعمل",
        hero_title: "اختبار الاختراق",
        hero_subtitle: "الأمن الهجومي | الأخلاقي | فريق الأحمر",
        hero_description: "أنا يونس بوسداري، طالب في الأمن السيبراني متخصص في اختبار الاختراق. أركز على تحديد الثغرات، استغلال نقاط الضعف الأمنية، ومساعدة المؤسسات على تعزيز دفاعاتها من خلال الاختراق الأخلاقي.",
        hero_highlight_1: "اختبار تطبيقات الويب",
        hero_highlight_2: "اختبار اختراق الشبكات",
        hero_cta_primary: "ابدأ الآن",
        hero_cta_secondary: "اعرف المزيد",

        // Services Section
        services_title: "الخدمات",
        services_subtitle: "خدمات احترافية للأمن السيبراني لحماية مؤسستك",
        service_web_title: "اختبار تطبيقات الويب",
        service_web_desc: "تحديد الثغرات مثل حقن SQL، XSS، وثغرات المصادقة.",
        service_network_title: "اختبار اختراق الشبكات",
        service_network_desc: "تقييم أمان الشبكات عبر الفحص والتعداد واستغلال الخدمات.",
        service_vuln_title: "فحص الثغرات",
        service_vuln_desc: "تقييمات شاملة للثغرات باستخدام أدوات معيارية.",
        service_labs_title: "مختبرات الاختراق الأخلاقي",
        service_labs_desc: "بيئات معملية للاختبار والبحث.",

        // Skills Section
        skills_title: "المهارات والخبرات",
        skills_subtitle: "الكفاءات التقنية والمعرفة المتخصصة",
        skills_offensive: "الأمن الهجومي",
        skills_defensive: "الأمن الدفاعي",
        skills_linux: "لينكس والعمليات",

        // Tools Section
        tools_title: "الأدوات والتقنيات",
        tools_subtitle: "أدوات معيارية لاختبار الاختراق وتحليل الأمان",
        tools_offensive: "أدوات الأمن الهجومي",
        tools_defensive: "أدوات الأمن الدفاعي",
        tools_linux: "لب لينكس",

        // Articles Section
        articles_title: "المقالات والأبحاث",
        articles_subtitle: "مشاركة المعرفة والشروحات التقنية",
        article_read_more: "اقرأ المزيد",

        // Dashboard Section
        dashboard_title: "لوحة التحكم الأمنية",
        dashboard_stats_labs: "المختبرات المكتملة",
        dashboard_stats_tools: "الأدوات المتقنة",
        dashboard_stats_articles: "المقالات المكتوبة",
        dashboard_stats_skills: "مستوى المهارات",
        dashboard_system_status: "حالة النظام",
        dashboard_recent_activity: "النشاط الأخير",

        // About Section
        about_title: "من أنا",
        about_description: "اسمي يونس بوسداري، طالب في الأمن السيبراني مع تركيز قوي على اختبار الاختراق والأمن الهجومي. أتخصص في تحديد نقاط الضعف الأمنية من خلال منهجيات اختبار منظمة، محاكاة الهجمات الواقعية، وتحليل كيف تفشل الأنظمة في ظروف معادية.",
        about_mindset: "عقلية الأحمر والأزرق",
        about_mindset_desc: "أركز على فهم كيفية عمل الهجمات حقاً، ثم أفكر كمدافع للكشف عنها والتخفيف منها.",

        // Contact Section
        contact_title: "تواصل معي",
        contact_subtitle: "قنوات اتصال آمنة",
        contact_email: "البريد الإلكتروني",
        contact_phone: "الهاتف",
        contact_github: "جيتهب",
        contact_linkedin: "لينكد إن",
        contact_twitter: "تويتر",
        contact_instagram: "إنستغرام",
        contact_whatsapp: "واتساب",

        // Login Page
        login_welcome: "مرحباً، أهلاً بك!",
        login_welcome_desc: "الوصول إلى البوابة الآمنة لعرض التقارير التفصيلية والموارد.",
        login_title: "تسجيل الدخول",
        login_email: "البريد الإلكتروني",
        login_password: "كلمة المرور",
        login_remember: "تذكرني",
        login_forgot: "نسيت كلمة المرور؟",
        login_button: "تسجيل الدخول",
        login_no_account: "لست عضواً بعد؟",
        login_signup: "سجل الآن",
        login_view_more: "عرض المزيد",

        // Footer
        footer_quick_links: "روابط سريعة",
        footer_services: "الخدمات",
        footer_resources: "الموارد",
        footer_contact: "اتصل",
        footer_copyright: "© 2024 يونس بوسداري. جميع الحقوق محفوظة.",
        disclaimer_title: "إخلاء المسؤولية",
        disclaimer_text: "جميع المحتوى على هذا الموقع لأغراض تعليمية وأخلاقية فقط.",

        // Controls
        controls_theme: "المظهر",
        controls_language: "اللغة",
        controls_accent: "لون التمييز",
        controls_font_size: "حجم الخط",
        controls_density: "كثافة التخطيط"
    }
};

/* ============================================
   APP STATE
   ============================================ */
const AppState = {
    theme: localStorage.getItem('theme') || 'dark',
    language: localStorage.getItem('language') || 'en',
    accent: localStorage.getItem('accent') || 'cyan',
    fontSize: localStorage.getItem('fontSize') || 'normal'
};

/* ============================================
   DOM ELEMENTS
   ============================================ */
const DOM = {
    html: document.documentElement,
    body: document.body,
    navbar: document.querySelector('.navbar'),
    menuToggle: document.querySelector('.menu-toggle'),
    navLinks: document.querySelector('.nav-links'),
    controlsPanel: document.querySelector('.controls-panel'),
    themeBtns: document.querySelectorAll('[data-theme-btn]'),
    langBtns: document.querySelectorAll('[data-lang-btn]'),
    accentBtns: document.querySelectorAll('[data-accent]'),
    fontBtns: document.querySelectorAll('[data-font-btn]'),
    searchInput: document.querySelector('.search-bar input')
};

/* ============================================
   INITIALIZATION
   ============================================ */
function init() {
    applyTheme(AppState.theme);
    applyLanguage(AppState.language);
    applyAccent(AppState.accent);
    applyFontSize(AppState.fontSize);
    setupEventListeners();
    setupScrollAnimations();
    setupTypingAnimation();
    setupTerminalLogs();
    setupParticles();
    setupCircuitLines();
    checkNotificationPermission();
}

/* ============================================
   THEME MANAGEMENT
   ============================================ */
function applyTheme(theme) {
    DOM.html.setAttribute('data-theme', theme);
    AppState.theme = theme;
    localStorage.setItem('theme', theme);

    // Update active state
    DOM.themeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.themeBtn === theme);
    });

    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme === 'dark' ? '#0A0E1A' : '#F9FAFB');
    }
}

function toggleTheme() {
    const newTheme = AppState.theme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
}

/* ============================================
   LANGUAGE MANAGEMENT
   ============================================ */
function applyLanguage(lang) {
    AppState.language = lang;
    localStorage.setItem('language', lang);

    // Set direction
    DOM.html.setAttribute('lang', lang);
    DOM.html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Update meta tags
    updateMetaTags(lang);

    // Update active state
    DOM.langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.langBtn === lang);
    });
}

function updateMetaTags(lang) {
    const titles = {
        en: 'Younes Boussedari | Penetration Testing & Cybersecurity',
        fr: 'Younes Boussedari | Tests de Pénétration & Cybersécurité',
        ar: 'يونس بوسداري | اختبار الاختراق والأمن السيبراني'
    };

    const descriptions = {
        en: 'Junior Penetration Tester specializing in web application and network security assessments. Ethical hacking and red team operations.',
        fr: 'Testeur de Pénétration Junior spécialisé dans les évaluations de sécurité des applications web et réseaux. Hacking éthique et opérations Red Team.',
        ar: 'مختبر اختراق مبتدئ متخصص في تقييم أمان تطبيقات الويب والشبكات. الاختراق الأخلاقي وعمليات فريق الأحمر.'
    };

    document.title = titles[lang] || titles.en;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
        metaDescription.setAttribute('content', descriptions[lang] || descriptions.en);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogTitle) ogTitle.setAttribute('content', titles[lang] || titles.en);
    if (ogDescription) ogDescription.setAttribute('content', descriptions[lang] || descriptions.en);
}

/* ============================================
   ACCENT COLOR MANAGEMENT
   ============================================ */
function applyAccent(accent) {
    DOM.html.setAttribute('data-accent', accent);
    AppState.accent = accent;
    localStorage.setItem('accent', accent);

    DOM.accentBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.accent === accent);
    });
}

/* ============================================
   FONT SIZE MANAGEMENT
   ============================================ */
function applyFontSize(size) {
    DOM.html.setAttribute('data-font-size', size);
    AppState.fontSize = size;
    localStorage.setItem('fontSize', size);

    DOM.fontBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.fontBtn === size);
    });
}

/* ============================================
   EVENT LISTENERS
   ============================================ */
function setupEventListeners() {
    // Navbar scroll effect
    if (DOM.navbar) {
        window.addEventListener('scroll', handleNavbarScroll);
    }

    // Mobile menu toggle
    if (DOM.menuToggle && DOM.navLinks) {
        DOM.menuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu on link click
    if (DOM.navLinks) {
        DOM.navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                DOM.navLinks.classList.remove('active');
                if (DOM.menuToggle) DOM.menuToggle.classList.remove('active');
            });
        });
    }

    // Theme buttons
    DOM.themeBtns.forEach(btn => {
        btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
    });

    // Language buttons
    DOM.langBtns.forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.langBtn));
    });

    // Accent buttons
    DOM.accentBtns.forEach(btn => {
        btn.addEventListener('click', () => applyAccent(btn.dataset.accent));
    });

    // Font size buttons
    DOM.fontBtns.forEach(btn => {
        btn.addEventListener('click', () => applyFontSize(btn.dataset.fontBtn));
    });

    // Search functionality
    if (DOM.searchInput) {
        DOM.searchInput.addEventListener('input', handleSearch);
    }

    // Close controls panel on outside click
    document.addEventListener('click', (e) => {
        if (DOM.controlsPanel && !DOM.controlsPanel.contains(e.target)) {
            DOM.controlsPanel.classList.remove('active');
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
}

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        DOM.navbar.classList.add('scrolled');
    } else {
        DOM.navbar.classList.remove('scrolled');
    }
}

function toggleMobileMenu() {
    DOM.menuToggle.classList.toggle('active');
    DOM.navLinks.classList.toggle('active');
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    // Implement search logic
    console.log('Searching for:', query);
}

function handleKeyboardShortcuts(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (DOM.searchInput) {
            DOM.searchInput.focus();
        }
    }

    // Escape to close panels
    if (e.key === 'Escape') {
        if (DOM.controlsPanel) DOM.controlsPanel.classList.remove('active');
        if (DOM.navLinks) DOM.navLinks.classList.remove('active');
        if (DOM.menuToggle) DOM.menuToggle.classList.remove('active');
    }
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

/* ============================================
   TYPING ANIMATION
   ============================================ */
function setupTypingAnimation() {
    const typingElements = document.querySelectorAll('.typing-animation');
    typingElements.forEach(el => {
        el.style.width = '0';
        el.style.animation = 'none';
        el.offsetHeight; // Trigger reflow
        el.style.animation = 'typing 3s steps(40, end), blink 0.75s step-end infinite';
    });
}

/* ============================================
   TERMINAL LOGS SIMULATION
   ============================================ */
function setupTerminalLogs() {
    const terminal = document.querySelector('.terminal-body');
    if (!terminal) return;

    const logs = [
        { text: '> Initializing security scan...', type: '' },
        { text: '> Loading vulnerability database...', type: '' },
        { text: '> Scan complete: 0 critical vulnerabilities found', type: 'success' },
        { text: '> System status: SECURE', type: 'success' },
        { text: '> Monitoring active threats...', type: 'warning' }
    ];

    let index = 0;
    function addLog() {
        if (index < logs.length) {
            const log = logs[index];
            const line = document.createElement('div');
            line.className = `terminal-line ${log.type}`;
            line.textContent = log.text;
            terminal.appendChild(line);
            terminal.scrollTop = terminal.scrollHeight;
            index++;
            setTimeout(addLog, 1000);
        }
    }

    // Start logs after a delay
    setTimeout(addLog, 500);
}

/* ============================================
   PARTICLES ANIMATION
   ============================================ */
function setupParticles() {
    const canvas = document.createElement('canvas');
    canvas.className = 'particles';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';

    document.body.insertBefore(canvas, document.body.firstChild);

    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 50;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            opacity: Math.random() * 0.5 + 0.2
        };
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    }

    function updateParticles() {
        particles.forEach(p => {
            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(24, 209, 252, ${p.opacity})`;
            ctx.fill();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const distance = Math.sqrt(
                    Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
                );

                if (distance < 150) {
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(24, 209, 252, ${0.1 * (1 - distance / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });
    }

    function animate() {
        updateParticles();
        drawParticles();
        requestAnimationFrame(animate);
    }

    resize();
    window.addEventListener('resize', resize);
    initParticles();
    animate();
}

/* ============================================
   CIRCUIT LINES ANIMATION
   ============================================ */
function setupCircuitLines() {
    const container = document.createElement('div');
    container.className = 'circuit-lines';
    document.body.insertBefore(container, document.body.firstChild);

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    container.appendChild(svg);

    function createLine() {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('stroke', 'rgba(24, 209, 252, 0.1)');
        line.setAttribute('stroke-width', '1');

        const x1 = Math.random() * window.innerWidth;
        const y1 = Math.random() * window.innerHeight;
        const length = Math.random() * 200 + 50;
        const angle = Math.random() * Math.PI * 2;

        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x1 + Math.cos(angle) * length);
        line.setAttribute('y2', y1 + Math.sin(angle) * length);

        // Animation
        const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animate.setAttribute('attributeName', 'stroke-opacity');
        animate.setAttribute('values', '0;0.5;0');
        animate.setAttribute('dur', (Math.random() * 3 + 2) + 's');
        animate.setAttribute('repeatCount', 'indefinite');
        line.appendChild(animate);

        return line;
    }

    for (let i = 0; i < 20; i++) {
        svg.appendChild(createLine());
    }
}

/* ============================================
   PUSH NOTIFICATIONS
   ============================================ */
function checkNotificationPermission() {
    if (!('Notification' in window)) {
        console.log('This browser does not support notifications');
        return;
    }

    // Check if we've already asked
    if (Notification.permission === 'default') {
        // Create a notification prompt button (optional)
        // This should be triggered by user action
    }
}

function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showNotification('Welcome!', 'You will receive updates about new articles and content.');
            }
        });
    }
}

function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: '/assets/icons/icon-192.png',
            badge: '/assets/icons/icon-72.png'
        });
    }
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Smooth scroll to element
function scrollToElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Get current page name
function getCurrentPage() {
    const path = window.location.pathname;
    return path.split('/').pop() || 'index.html';
}

// Active navigation highlighting
function highlightActiveNav() {
    const currentPage = getCurrentPage();
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ============================================
   INIT
   ============================================ */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Highlight active navigation
highlightActiveNav();
