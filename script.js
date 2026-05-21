/**
 * CentralPrimeApps - Unified Global JavaScript Logic
 */

// 75 Premium Applications Catalog Dataset
const APPS_DATA = [
    // Existing 15 Apps
    { name: 'Netflix Premium', desc: 'Nonton film, drama Korea, anime, dan serial TV orisinal kualitas UHD 4K.', cat: 'streaming', icon: 'fas fa-play-circle', col: 'text-red', tier: 'Pro & Ultimate', keys: 'netflix movie cinema film streaming bioskop' },
    { name: 'Spotify Premium', desc: 'Dengarkan jutaan lagu offline tanpa jeda iklan dengan kualitas audio tinggi.', cat: 'gaming', icon: 'fab fa-spotify', col: 'text-green', tier: 'Starter, Pro, & Ultimate', keys: 'spotify music lagu podcast audio' },
    { name: 'Canva Pro', desc: 'Akses ke jutaan aset grafis premium, template siap edit, dan hapus background.', cat: 'design', icon: 'fas fa-palette', col: 'text-purple', tier: 'Starter, Pro, & Ultimate', keys: 'canva design editor foto poster gambar' },
    { name: 'Office 365 Pro', desc: 'Aplikasi Microsoft original (Word, Excel, PowerPoint) terupdate & OneDrive 1TB.', cat: 'productivity', icon: 'fab fa-windows', col: 'text-blue', tier: 'Pro & Ultimate', keys: 'office word excel powerpoint cloud window drive' },
    { name: 'YouTube Premium', desc: 'Nonton video bebas iklan, memutar di latar belakang, dan YouTube Music Premium.', cat: 'streaming', icon: 'fab fa-youtube', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'youtube video music bebas iklan background' },
    { name: 'Disney+ Hotstar', desc: 'Akses streaming film Disney, Pixar, Marvel, Star Wars, dan film lokal seru.', cat: 'streaming', icon: 'fas fa-video', col: 'text-blue', tier: 'Pro & Ultimate', keys: 'disney hotstar marvel movie streaming' },
    { name: 'Amazon Prime Video', desc: 'Akses konten film eksklusif Amazon Originals seperti The Boys & Invincible.', cat: 'streaming', icon: 'fas fa-tv', col: 'text-purple', tier: 'Pro & Ultimate', keys: 'prime amazon streaming movie serial' },
    { name: 'HBO Go', desc: 'Tontonan film blockbuster Hollywood terbaru, film box office, dan serial HBO.', cat: 'streaming', icon: 'fas fa-film', col: 'text-red', tier: 'Pro & Ultimate', keys: 'hbo movie cinema serial box office' },
    { name: 'Picsart Gold', desc: 'Akses lengkap filter estetik, stiker premium, dan alat editing berbasis AI.', cat: 'design', icon: 'fas fa-image', col: 'text-pink', tier: 'Starter, Pro, & Ultimate', keys: 'picsart photo editing editor filter' },
    { name: 'CapCut Pro', desc: 'Buka template efek video Pro, transisi premium, dan text-to-speech AI terbaik.', cat: 'design', icon: 'fas fa-video-slash', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'capcut video editing editor vlog tiktok' },
    { name: 'Grammarly Premium', desc: 'Cek tata bahasa Inggris otomatis, saran gaya tulisan, dan cek plagiarisme.', cat: 'productivity', icon: 'fas fa-spell-check', col: 'text-green', tier: 'Pro & Ultimate', keys: 'grammarly writing check naskah inggris grammar' },
    { name: 'Midjourney AI', desc: 'Generator gambar AI terkuat untuk hasilkan karya seni visual berkualitas tinggi.', cat: 'design', icon: 'fas fa-magic', col: 'text-purple', tier: 'Ultimate Only', keys: 'midjourney ai art image generator prompt' },
    { name: 'ChatGPT Plus', desc: 'Akses model GPT-4 terbaru, waktu respon super cepat, dan fitur analitis canggih.', cat: 'productivity', icon: 'fas fa-robot', col: 'text-green', tier: 'Ultimate Only', keys: 'chatgpt chat openai ai gpt4 assistant' },
    { name: 'Steam Wallet', desc: 'Beli voucher saldo Steam Wallet instan untuk membeli game PC favorit Anda.', cat: 'gaming', icon: 'fab fa-steam', col: 'text-blue', tier: 'Ultimate Only', keys: 'steam wallet voucher game pc play' },
    { name: 'Adobe Full Suite', desc: 'Akses 20+ aplikasi desktop Adobe profesional termasuk Photoshop & Premiere.', cat: 'design', icon: 'fas fa-paint-brush', col: 'text-red', tier: 'Ultimate Only', keys: 'adobe creative cloud photoshop illustrator premiere' },
    
    // New Apps (60 Apps to make 75 apps catalog)
    { name: 'Apple Music', desc: 'Akses 100 juta lagu bebas iklan dengan kualitas suara Spatial Audio.', cat: 'gaming', icon: 'fab fa-apple', col: 'text-pink', tier: 'Starter, Pro, & Ultimate', keys: 'apple music lagu audio play' },
    { name: 'Apple TV+', desc: 'Streaming drama serial, film dokumenter, dan tontonan orisinal dari Apple.', cat: 'streaming', icon: 'fas fa-compact-disc', col: 'text-gray', tier: 'Pro & Ultimate', keys: 'apple tv streaming movie serial' },
    { name: 'Crunchyroll Mega', desc: 'Streaming anime terbesar di dunia langsung dari Jepang dengan subtitle bahasa Indonesia.', cat: 'streaming', icon: 'fas fa-smile', col: 'text-pink', tier: 'Starter, Pro, & Ultimate', keys: 'crunchyroll anime jepang wibu kartun streaming' },
    { name: 'Paramount+', desc: 'Nikmati ribuan episode serial tv, film blockbuster, dan konten olahraga live.', cat: 'streaming', icon: 'fas fa-cloud', col: 'text-blue', tier: 'Pro & Ultimate', keys: 'paramount streaming movie channel' },
    { name: 'YouTube Music Pro', desc: 'Dengarkan lagu, album, & playlist favorit Anda di latar belakang tanpa iklan.', cat: 'gaming', icon: 'fab fa-youtube', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'youtube music lagu play audio' },
    { name: 'Deezer Premium', desc: 'Akses koleksi lagu global berkualitas Hi-Fi dan fitur pencarian Flow.', cat: 'gaming', icon: 'fas fa-music', col: 'text-purple', tier: 'Starter, Pro, & Ultimate', keys: 'deezer music lagu streaming sound' },
    { name: 'Tidal HiFi Plus', desc: 'Streaming musik Lossless murni beresolusi master untuk para audiophile.', cat: 'gaming', icon: 'fas fa-sliders-h', col: 'text-blue', tier: 'Ultimate Only', keys: 'tidal music audio hifi master sound' },
    { name: 'Claude Pro AI', desc: 'Asisten AI cerdas dari Anthropic dengan konteks pemrosesan data raksasa.', cat: 'productivity', icon: 'fas fa-brain', col: 'text-purple', tier: 'Ultimate Only', keys: 'claude chat anthropic ai assistant gpt' },
    { name: 'Notion Premium', desc: 'Kelola catatan, tugas, database, dan proyek tim Anda secara rapi dalam satu workspace.', cat: 'productivity', icon: 'fas fa-file-alt', col: 'text-gray', tier: 'Starter, Pro, & Ultimate', keys: 'notion note catatan database workspace task' },
    { name: 'Zoom Pro 100', desc: 'Meeting video durasi tanpa batas hingga 100 peserta dengan host premium.', cat: 'productivity', icon: 'fas fa-video', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'zoom video meeting conference webinar call' },
    { name: 'Google One 2TB', desc: 'Penyimpanan cloud Google Drive ekstra lega beserta perlindungan enkripsi VPN.', cat: 'productivity', icon: 'fab fa-google', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'google cloud one drive storage backup mail' },
    { name: 'Duolingo Plus', desc: 'Belajar bahasa asing seru tanpa batas hati, tanpa iklan, dan ujian kuis premium.', cat: 'productivity', icon: 'fas fa-language', col: 'text-green', tier: 'Starter, Pro, & Ultimate', keys: 'duolingo language bahasa asing inggris jepang study' },
    { name: 'Coursera Plus', desc: 'Akses ribuan sertifikasi profesional universitas ternama dunia.', cat: 'productivity', icon: 'fas fa-graduation-cap', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'coursera study belajar sertifikat kuliah class' },
    { name: 'Skillshare Premium', desc: 'Pelajari ribuan kelas desain kreatif, ilustrasi, fotografi, dan branding.', cat: 'design', icon: 'fas fa-paint-roller', col: 'text-green', tier: 'Pro & Ultimate', keys: 'skillshare design creative course belajar' },
    { name: 'MasterClass', desc: 'Tonton video tutorial eksklusif langsung diajarkan oleh maestro terkenal di bidangnya.', cat: 'productivity', icon: 'fas fa-award', col: 'text-purple', tier: 'Ultimate Only', keys: 'masterclass video course belajar expert' },
    { name: 'Scribd Premium', desc: 'Buku digital, audiobook, majalah, dan naskah dokumen terlengkap sedunia.', cat: 'productivity', icon: 'fas fa-book-open', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'scribd book buku audiobook pdf novel' },
    { name: 'QuillBot Premium', desc: 'Alat paraphrase cerdas untuk mengolah kalimat & penulisan tata bahasa.', cat: 'productivity', icon: 'fas fa-pen-nib', col: 'text-green', tier: 'Starter, Pro, & Ultimate', keys: 'quillbot paraphrase writing naskah grammar tool' },
    { name: 'GitHub Copilot Pro', desc: 'AI autocompletion coding partner untuk koding program Anda lebih cepat.', cat: 'productivity', icon: 'fab fa-github', col: 'text-gray', tier: 'Pro & Ultimate', keys: 'github copilot coding code programmer program' },
    { name: 'Freepik Premium', desc: 'Unduh jutaan aset vektor, stok foto, PSD mockup, dan ilustrasi komersial.', cat: 'design', icon: 'fas fa-images', col: 'text-blue', tier: 'Pro & Ultimate', keys: 'freepik vector design assets template image' },
    { name: 'Vecteezy Pro', desc: 'Unduh grafis vektor bebas lisensi dan aset video footage berkualitas tinggi.', cat: 'design', icon: 'fas fa-pen-fancy', col: 'text-pink', tier: 'Pro & Ultimate', keys: 'vecteezy design vector asset stock' },
    { name: 'Envato Elements', desc: 'Akses tanpa batas download mockup, wordpress themes, 3D, fonts, & templates.', cat: 'design', icon: 'fas fa-cubes', col: 'text-green', tier: 'Ultimate Only', keys: 'envato elements assets template font theme web' },
    { name: 'Figma Professional', desc: 'Platform kolaborasi desain UI/UX web dan aplikasi mobile berlisensi pro.', cat: 'design', icon: 'fab fa-figma', col: 'text-pink', tier: 'Pro & Ultimate', keys: 'figma ui ux design web app wireframe' },
    { name: 'SketchUp Pro', desc: 'Software pemodelan 3D arsitektur dan konstruksi bangunan profesional.', cat: 'design', icon: 'fas fa-pencil-ruler', col: 'text-red', tier: 'Pro & Ultimate', keys: 'sketchup 3d modeling arsitek design building' },
    { name: 'AutoCAD Premium', desc: 'Software CAD presisi tinggi untuk drafting 2D & pemodelan 3D arsitek.', cat: 'design', icon: 'fas fa-drafting-compass', col: 'text-red', tier: 'Ultimate Only', keys: 'autocad cad design arsitek 3d engineer' },
    { name: 'CorelDRAW Suite', desc: 'Aplikasi desain grafis vektor profesional untuk kebutuhan layout & ilustrasi.', cat: 'design', icon: 'fas fa-bezier-curve', col: 'text-green', tier: 'Ultimate Only', keys: 'coreldraw design vector graphic layout draw' },
    { name: 'DaVinci Resolve Pro', desc: 'Software editing video profesional beserta grading warna sinematik tercanggih.', cat: 'design', icon: 'fas fa-sliders-h', col: 'text-purple', tier: 'Pro & Ultimate', keys: 'davinci resolve editing video color grading cinematic' },
    { name: 'Filmora Premium', desc: 'Software editing video praktis dengan ribuan aset template bawaan.', cat: 'design', icon: 'fas fa-cut', col: 'text-green', tier: 'Pro & Ultimate', keys: 'filmora editing video editor vlog template' },
    { name: 'PDFelement Pro', desc: 'Editor file PDF tangguh untuk edit teks, konversi dokumen, & ttd digital.', cat: 'productivity', icon: 'fas fa-file-pdf', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'pdfelement pdf editor convert document' },
    { name: 'Lumion Pro 3D', desc: 'Software rendering 3D arsitektur super cepat dan ultra realistis.', cat: 'design', icon: 'fas fa-building', col: 'text-blue', tier: 'Ultimate Only', keys: 'lumion rendering render arsitek architectural' },
    { name: 'V-Ray License', desc: 'Plugin rendering fotorealistik profesional untuk 3ds Max, SketchUp, & Maya.', cat: 'design', icon: 'fas fa-dice-d20', col: 'text-pink', tier: 'Ultimate Only', keys: 'vray rendering render design plugin' },
    { name: 'Blender Cloud', desc: 'Akses penuh ke tutorial, aset, dan backup cloud official developer Blender.', cat: 'design', icon: 'fas fa-orange', col: 'text-orange', tier: 'Pro & Ultimate', keys: 'blender cloud 3d animation render' },
    { name: 'PlayStation Plus', desc: 'Langganan bulanan PS Plus Deluxe untuk akses katalog game PS4/PS5 gratis.', cat: 'gaming', icon: 'fab fa-playstation', col: 'text-blue', tier: 'Ultimate Only', keys: 'playstation ps plus game console deluxe' },
    { name: 'Xbox Game Pass', desc: 'Akses mainkan ratusan game PC & Console terpopuler, termasuk EA Play.', cat: 'gaming', icon: 'fab fa-xbox', col: 'text-green', tier: 'Ultimate Only', keys: 'xbox game pass ultimate gaming pc' },
    { name: 'Nintendo Online', desc: 'Akses multiplayer online game Nintendo Switch & retro game emulator.', cat: 'gaming', icon: 'fas fa-gamepad', col: 'text-red', tier: 'Ultimate Only', keys: 'nintendo switch online retro game play' },
    { name: 'Discord Nitro', desc: 'Akses kustom emoji, server boost, share screen kualitas HD, & upload besar.', cat: 'gaming', icon: 'fab fa-discord', col: 'text-purple', tier: 'Starter, Pro, & Ultimate', keys: 'discord nitro chat gamer boost emoji' },
    { name: 'EA Play Pro', desc: 'Akses awal mainkan game EA rilis terbaru (FIFA, F1, Battlefield) edisi Deluxe.', cat: 'gaming', icon: 'fas fa-gamepad', col: 'text-red', tier: 'Ultimate Only', keys: 'ea play pro game gaming pc fifa' },
    { name: 'Ubisoft+ Premium', desc: 'Mainkan seluruh katalog game buatan Ubisoft (Assassin Creed, Far Cry) premium.', cat: 'gaming', icon: 'fas fa-crosshairs', col: 'text-blue', tier: 'Ultimate Only', keys: 'ubisoft game gaming pc premium play' },
    { name: 'Minecraft Realms', desc: 'Server pribadi khusus untuk berpetualang multiplayer bersama teman di Minecraft.', cat: 'gaming', icon: 'fas fa-cube', col: 'text-green', tier: 'Starter, Pro, & Ultimate', keys: 'minecraft realms server gaming play block' },
    { name: 'Roblox Premium', desc: 'Dapatkan Robux bulanan otomatis, item eksklusif, & fitur trading Roblox.', cat: 'gaming', icon: 'fas fa-cubes', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'roblox robux premium game coins play' },
    { name: 'Soundcloud Go+', desc: 'Streaming musik Soundcloud berkualitas tinggi, offline play, tanpa iklan.', cat: 'gaming', icon: 'fab fa-soundcloud', col: 'text-orange', tier: 'Starter, Pro, & Ultimate', keys: 'soundcloud music audio song play' },
    { name: 'Shutterstock Pro', desc: 'Download ribuan stok foto berkualitas resolusi tinggi berlisensi komersial.', cat: 'design', icon: 'fas fa-search-plus', col: 'text-red', tier: 'Pro & Ultimate', keys: 'shutterstock stock image foto design asset' },
    { name: 'Adobe Stock Pro', desc: 'Akses download aset grafis, foto, template langsung dari ekosistem Adobe.', cat: 'design', icon: 'fas fa-shapes', col: 'text-red', tier: 'Pro & Ultimate', keys: 'adobe stock asset design template image' },
    { name: 'Elementor Pro', desc: 'Plugin page builder WordPress terpopuler untuk buat desain website kustom.', cat: 'design', icon: 'fab fa-wordpress', col: 'text-pink', tier: 'Pro & Ultimate', keys: 'elementor wordpress theme plugin web builder' },
    { name: 'Divi Builder Pro', desc: 'Visual website builder premium untuk kustomisasi tema WordPress Anda.', cat: 'design', icon: 'fas fa-columns', col: 'text-purple', tier: 'Pro & Ultimate', keys: 'divi wordpress theme builder plugin web' },
    { name: 'Webflow Premium', desc: 'Buat desain website responsif tingkat lanjut dan publish hosting CMS.', cat: 'design', icon: 'fas fa-code-branch', col: 'text-blue', tier: 'Ultimate Only', keys: 'webflow web builder CMS hosting design' },
    { name: 'Shopify Premium', desc: 'Langganan platform e-commerce terbaik untuk bangun tokomu online.', cat: 'productivity', icon: 'fab fa-shopify', col: 'text-green', tier: 'Ultimate Only', keys: 'shopify online store e-commerce sales market' },
    { name: 'Canva Enterprise', desc: 'Akses penuh Canva dengan kolaborasi tim skala korporat & brand kit.', cat: 'design', icon: 'fas fa-briefcase', col: 'text-purple', tier: 'Ultimate Only', keys: 'canva enterprise design brand kit team' },
    { name: 'Slack Pro', desc: 'Platform komunikasi kerja tim terpadu dengan integrasi tools kerja.', cat: 'productivity', icon: 'fab fa-slack', col: 'text-purple', tier: 'Pro & Ultimate', keys: 'slack communication chat workspace office team' },
    { name: 'Trello Premium', desc: 'Papan Kanban visual untuk merencanakan tugas, proyek, dan to-do list tim.', cat: 'productivity', icon: 'fab fa-trello', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'trello kanban board task project note' },
    { name: 'Asana Premium', desc: 'Software pelacak kerja tim & kolaborasi alur kerja proyek profesional.', cat: 'productivity', icon: 'fas fa-project-diagram', col: 'text-pink', tier: 'Starter, Pro, & Ultimate', keys: 'asana project task management workspace office' },
    { name: 'Monday.com Pro', desc: 'Sistem operasi kerja untuk kelola tugas, CRM penjualan, & timeline proyek.', cat: 'productivity', icon: 'fas fa-calendar-check', col: 'text-orange', tier: 'Pro & Ultimate', keys: 'monday productivity task board crm workspace' },
    { name: 'ClickUp Unlimited', desc: 'Aplikasi produktivitas all-in-one untuk kustomisasi to-do list & dokumen.', cat: 'productivity', icon: 'fas fa-toggle-on', col: 'text-purple', tier: 'Pro & Ultimate', keys: 'clickup task document note office' },
    { name: 'Evernote Personal', desc: 'Organizer catatan digital, kliping artikel web, dan sinkronisasi berkas.', cat: 'productivity', icon: 'fas fa-bookmark', col: 'text-green', tier: 'Starter, Pro, & Ultimate', keys: 'evernote note catatan memo web clipper' },
    { name: 'Todoist Pro', desc: 'Aplikasi to-do list minimalis untuk mengatur prioritas kerja harian Anda.', cat: 'productivity', icon: 'fas fa-list-ul', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'todoist task list schedule prioritas calendar' },
    { name: 'LastPass Premium', desc: 'Pengelola password tersinkronisasi aman dengan enkripsi cloud brankas.', cat: 'productivity', icon: 'fas fa-unlock-alt', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'lastpass password manager vault security' },
    { name: '1Password Premium', desc: 'Keamanan ekstra pengelola password dengan deteksi kebocoran data.', cat: 'productivity', icon: 'fas fa-key', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: '1password password manager security key' },
    { name: 'NordVPN Premium', desc: 'Koneksi VPN super cepat & enkripsi ganda untuk keamanan penjelajahan internet.', cat: 'productivity', icon: 'fas fa-shield-virus', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'nordvpn vpn proxy security anonymous ip' },
    { name: 'ExpressVPN Pro', desc: 'Layanan VPN premium dengan server di puluhan negara untuk buka blokir.', cat: 'productivity', icon: 'fas fa-globe', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'expressvpn vpn proxy ip anonymous server' },
    { name: 'Surfshark VPN', desc: 'Buka blokir web & kuota VPN tanpa batas device untuk satu akun.', cat: 'productivity', icon: 'fas fa-fish', col: 'text-blue', tier: 'Starter, Pro, & Ultimate', keys: 'surfshark vpn proxy anonymous browser' },
    { name: 'TunnelBear VPN', desc: 'Aplikasi VPN berdesain interaktif sederhana dengan keamanan enkripsi AES-256.', cat: 'productivity', icon: 'fas fa-lock', col: 'text-orange', tier: 'Starter, Pro, & Ultimate', keys: 'tunnelbear vpn proxy security lock' },
    
    // Academic & AI Apps
    { name: 'Turnitin Feedback Studio', desc: 'Deteksi plagiarisme dan orisinalitas tulisan ilmiah dengan database terlengkap.', cat: 'productivity', icon: 'fas fa-file-signature', col: 'text-red', tier: 'Pro & Ultimate', keys: 'turnitin plagiarism plagiat cek jurnal skripsi naskah', credentialEmail: 'turnitin-pro@prime.id', credentialPass: 'turnitinPass99!', profilePin: '' },
    { name: 'Gemini Advanced', desc: 'Model AI terkuat Google dengan Ultra 1.5 untuk analisis data rumit & coding.', cat: 'productivity', icon: 'fas fa-gem', col: 'text-blue', tier: 'Ultimate Only', keys: 'gemini advanced google ai chat bard assistant', credentialEmail: 'gemini.advanced@prime.id', credentialPass: 'geminiAdv2026!', profilePin: '' },
    { name: 'Jasper AI', desc: 'Asisten copywriter AI untuk membuat artikel, landing page, dan email marketing.', cat: 'productivity', icon: 'fas fa-feather-alt', col: 'text-purple', tier: 'Ultimate Only', keys: 'jasper writing copywriter content ai generator', credentialEmail: 'jasper.pro@prime.id', credentialPass: 'jasperPass88!', profilePin: '' },
    { name: 'Undetectable AI', desc: 'Humanize tulisan AI Anda agar lolos dari berbagai detektor AI komersial.', cat: 'productivity', icon: 'fas fa-user-ninja', col: 'text-gray', tier: 'Pro & Ultimate', keys: 'undetectable humanize ai bypass detector anti', credentialEmail: 'undetectable.ai@prime.id', credentialPass: 'undetectPass!1', profilePin: '' },
    { name: 'BypassGPT', desc: 'Alat rewrite teks AI untuk mengubah tulisan GPT menjadi bernuansa manusia.', cat: 'productivity', icon: 'fas fa-bolt', col: 'text-green', tier: 'Pro & Ultimate', keys: 'bypass gpt humanize ai write detector anti', credentialEmail: 'bypass.gpt@prime.id', credentialPass: 'bypassGpt77!', profilePin: '' },
    { name: 'Scite.ai', desc: 'Platform evaluasi riset & kutipan sitasi artikel ilmiah menggunakan AI pintar.', cat: 'productivity', icon: 'fas fa-microscope', col: 'text-blue', tier: 'Pro & Ultimate', keys: 'scite scite.ai jurnal check akademik research sitasi', credentialEmail: 'scite.pro@prime.id', credentialPass: 'scitePass55!', profilePin: '' },
    { name: 'Mendeley Premium', desc: 'Manajer referensi & sitasi naskah ilmiah dengan cloud storage 10GB.', cat: 'productivity', icon: 'fas fa-archive', col: 'text-red', tier: 'Starter, Pro, & Ultimate', keys: 'mendeley referensi sitasi pdf jurnal perpustakaan', credentialEmail: 'mendeley.premium@prime.id', credentialPass: 'mendeleyPass66!', profilePin: '' }
];

// Auto-generate credentials for apps that don't have explicit ones
APPS_DATA.forEach((app, idx) => {
    if (!app.credentialEmail) {
        const cleanName = app.name.toLowerCase().replace(/[^a-z0-9]/g, '');
        app.credentialEmail = `${cleanName}.prime@gmail.com`;
    }
    if (!app.credentialPass) {
        app.credentialPass = `primePass${idx + 100}!`;
    }
    if (!app.profilePin) {
        if (app.name.toLowerCase().includes('netflix')) {
            app.profilePin = 'Profil: Profile 3 | PIN: 9812';
        } else if (app.name.toLowerCase().includes('disney')) {
            app.profilePin = 'Profil: Profile 2 | PIN: 5543';
        } else if (app.name.toLowerCase().includes('hbo')) {
            app.profilePin = 'Profil: Profile 1 | PIN: 1209';
        } else if (app.name.toLowerCase().includes('prime video')) {
            app.profilePin = 'Profil: Profile 4 | PIN: 8765';
        } else {
            app.profilePin = '';
        }
    }
});


document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavbar();
    initScrollToTop();
    initFaqAccordion();
    initCatalogFilter();
    initPricingToggle();
    initCheckoutPage();
    initDashboardTabs();
    initFormValidations();
    
    // Dynamic Dashboard Initializer
    if (document.getElementById('active-plan-card-container')) {
        renderDashboard();
    }
});

/* ==========================================================================
   1. Theme Management (Dark/Light Toggle)
   ========================================================================== */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if (!themeToggle) return;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(themeToggle, savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeToggle, newTheme);
    });
}

function updateThemeIcon(btn, theme) {
    const icon = btn.querySelector('i');
    if (!icon) return;
    if (theme === 'light') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

/* ==========================================================================
   2. Responsive Navbar & Hamburger Menu
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    // Sticky Navbar style on scroll
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Hamburger Mobile Menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

/* ==========================================================================
   3. Scroll to Top Button
   ========================================================================== */
function initScrollToTop() {
    const scrollBtn = document.getElementById('scroll-to-top');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ==========================================================================
   4. FAQ Accordion Mechanism
   ========================================================================== */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            item.classList.toggle('active');
        });
    });
}

/* ==========================================================================
   5. Catalog Filter, Search, & Dynamic Render (layanan.html)
   ========================================================================== */
function initCatalogFilter() {
    const catalogGrid = document.getElementById('catalog-grid');
    if (!catalogGrid) return; // Only execute on layanan.html

    const searchInput = document.getElementById('app-search');
    const clearSearch = document.getElementById('clear-search');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const emptyState = document.getElementById('empty-state');
    
    let currentSearchQuery = '';
    let currentCategory = 'all';

    // Renders the cards from dataset
    function renderCatalog() {
        catalogGrid.innerHTML = '';
        let visibleCount = 0;

        APPS_DATA.forEach(app => {
            const matchesSearch = app.name.toLowerCase().includes(currentSearchQuery) || 
                                  app.keys.toLowerCase().includes(currentSearchQuery);
            const matchesCategory = currentCategory === 'all' || app.cat === currentCategory;

            if (matchesSearch && matchesCategory) {
                // Determine CSS Badges
                let badgeClass = 'tag-streaming';
                let categoryLabel = 'Streaming';
                if (app.cat === 'productivity') { badgeClass = 'tag-productivity'; categoryLabel = 'Productivity'; }
                else if (app.cat === 'design') { badgeClass = 'tag-design'; categoryLabel = 'Design'; }
                else if (app.cat === 'gaming') { badgeClass = 'tag-gaming'; categoryLabel = 'Gaming & Music'; }

                const card = document.createElement('div');
                card.className = 'glass-card catalog-app-card';
                card.innerHTML = `
                    <div class="app-card-badge ${badgeClass}">${categoryLabel}</div>
                    <div class="catalog-app-icon ${app.col}">
                        <i class="${app.icon}"></i>
                    </div>
                    <h3>${app.name}</h3>
                    <p>${app.desc}</p>
                    <div class="catalog-app-footer">
                        <div class="app-price">
                            <span>Tersedia di paket</span>
                            <strong>${app.tier}</strong>
                        </div>
                        <a href="products.html" class="btn btn-secondary btn-sm">Lihat Paket</a>
                    </div>
                `;
                catalogGrid.appendChild(card);
                visibleCount++;
            }
        });

        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    // Search input keyup
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value.toLowerCase().trim();
            if (clearSearch) {
                clearSearch.style.display = currentSearchQuery.length > 0 ? 'block' : 'none';
            }
            renderCatalog();
        });
    }

    if (clearSearch && searchInput) {
        clearSearch.addEventListener('click', () => {
            searchInput.value = '';
            currentSearchQuery = '';
            clearSearch.style.display = 'none';
            renderCatalog();
        });
    }

    // Tab category click
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            currentCategory = tab.getAttribute('data-category');
            renderCatalog();
        });
    });

    // Initial render call
    renderCatalog();
}

/* ==========================================================================
   6. Pricing Duration Switch (products.html)
   ========================================================================== */
function initPricingToggle() {
    const billingToggle = document.getElementById('billing-toggle');
    const billingMonthly = document.getElementById('billing-monthly');
    const billingYearly = document.getElementById('billing-yearly');
    
    // Pricing DOM elements
    const priceSharing = document.getElementById('price-sharing');
    const pricePro = document.getElementById('price-pro');
    const pricePrivate = document.getElementById('price-private');

    const durationSharing = document.getElementById('duration-sharing');
    const durationPro = document.getElementById('duration-pro');
    const durationPrivate = document.getElementById('duration-private');

    if (!priceSharing) return;

    // Prices: sharing 35k, pro 55k, private 110k
    const prices = {
        monthly: { sharing: '35.000', pro: '55.000', private: '110.000' },
        yearly: { sharing: '336.000', pro: '528.000', private: '1.056.000' }
    };

    function updatePrices(isYearly) {
        if (isYearly) {
            billingYearly.classList.add('active');
            billingMonthly.classList.remove('active');
            
            priceSharing.textContent = prices.yearly.sharing;
            pricePro.textContent = prices.yearly.pro;
            pricePrivate.textContent = prices.yearly.private;

            durationSharing.textContent = '/ Thn';
            durationPro.textContent = '/ Thn';
            durationPrivate.textContent = '/ Thn';
        } else {
            billingMonthly.classList.add('active');
            billingYearly.classList.remove('active');

            priceSharing.textContent = prices.monthly.sharing;
            pricePro.textContent = prices.monthly.pro;
            pricePrivate.textContent = prices.monthly.private;

            durationSharing.textContent = '/ Bln';
            durationPro.textContent = '/ Bln';
            durationPrivate.textContent = '/ Bln';
        }

        // Configure checkout buttons link queries
        document.querySelectorAll('.check-btn').forEach(btn => {
            const plan = btn.getAttribute('data-plan');
            const duration = isYearly ? 'yearly' : 'monthly';
            btn.href = `checkout.html?plan=${plan}&billing=${duration}`;
        });
    }

    if (billingToggle) {
        billingToggle.addEventListener('change', (e) => {
            updatePrices(e.target.checked);
        });
        
        // Initial setup
        updatePrices(billingToggle.checked);
    }
}

/* ==========================================================================
   7. Checkout Page Order Details & Promo Logic (checkout.html)
   ========================================================================== */
function initCheckoutPage() {
    const appNameEl = document.getElementById('checkout-app-name');
    const planNameEl = document.getElementById('checkout-plan-name');
    const durationEl = document.getElementById('checkout-duration');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const totalEl = document.getElementById('checkout-total');
    const promoDiscountRow = document.getElementById('promo-discount-row');
    const discountEl = document.getElementById('checkout-discount');
    const promoInput = document.getElementById('promo-input');
    const promoMsg = document.getElementById('promo-msg');
    const applyPromoBtn = document.getElementById('apply-promo-btn');

    if (!appNameEl) return;

    const params = new URLSearchParams(window.location.search);
    const plan = params.get('plan') || 'pro';
    const billing = params.get('billing') || 'monthly';

    // Package details mapping
    const planNames = {
        sharing: 'Paket Sharing (Lite) - 30 Apps', 
        pro: 'Sharing Pro (Premium) - 50 Apps', 
        private: 'Private Account (Ultimate) - All 75+ Apps'
    };

    // Prices updated to sharing 35k, pro 55k, private 110k
    const prices = {
        monthly: { sharing: 35000, pro: 55000, private: 110000 },
        yearly: { sharing: 336000, pro: 528000, private: 1056000 }
    };

    let selectedPlanName = planNames[plan] || 'Sharing Pro (Premium) - 50 Apps';
    let selectedDuration = billing === 'yearly' ? '1 Tahun (Tahunan)' : '1 Bulan (Bulanan)';
    let basePrice = prices[billing]?.[plan] || 55000;
    let uniqueCode = 127;
    let finalTotal = basePrice + uniqueCode;
    let isPromoApplied = false;

    // Fill UI values
    appNameEl.textContent = 'CentralPrime Bundle';
    planNameEl.textContent = selectedPlanName;
    durationEl.textContent = selectedDuration;
    subtotalEl.textContent = `Rp ${basePrice.toLocaleString('id-ID')}`;
    totalEl.textContent = `Rp ${finalTotal.toLocaleString('id-ID')}`;

    // Apply Promo Code
    if (applyPromoBtn && promoInput) {
        applyPromoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const code = promoInput.value.toUpperCase().trim();
            if (code === 'PRIMESALE' && !isPromoApplied) {
                isPromoApplied = true;
                let discountAmount = Math.round(basePrice * 0.1);
                finalTotal = basePrice - discountAmount + uniqueCode;
                
                promoDiscountRow.style.display = 'flex';
                discountEl.textContent = `-Rp ${discountAmount.toLocaleString('id-ID')}`;
                totalEl.textContent = `Rp ${finalTotal.toLocaleString('id-ID')}`;
                
                promoMsg.style.display = 'block';
                promoMsg.textContent = 'Kode promo berhasil dipasang! Diskon 10%';
                promoMsg.className = 'promo-msg success-alert-text';
                promoInput.disabled = true;
                applyPromoBtn.disabled = true;
            } else {
                promoMsg.style.display = 'block';
                promoMsg.textContent = 'Kode promo tidak valid.';
                promoMsg.className = 'promo-msg text-pink';
            }
        });
    }

    // Modal data preparation
    const checkoutForm = document.getElementById('checkout-form');
    const successModal = document.getElementById('payment-success-modal');
    if (checkoutForm && successModal) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (validateCheckoutForm(checkoutForm)) {
                const userEmail = document.getElementById('checkout-email').value;
                const userName = document.getElementById('checkout-name').value;
                
                // Prepare Modal Fields
                document.getElementById('modal-app-name').textContent = selectedPlanName;
                document.getElementById('modal-email').textContent = userEmail;
                
                // Get payment method name
                let paymentMethod = 'QRIS';
                const selectedMethod = document.querySelector('input[name="payment_method"]:checked');
                if (selectedMethod) {
                    const val = selectedMethod.value;
                    if (val === 'bca') paymentMethod = 'BCA VA';
                    else if (val === 'mandiri') paymentMethod = 'Mandiri VA';
                    else if (val === 'qris') paymentMethod = 'QRIS';
                    else if (val === 'retail') paymentMethod = 'Alfamart';
                }

                // Generate transaction detail
                const txId = 'TX-' + Math.floor(1000000 + Math.random() * 9000000);
                const orderDate = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

                // Calculate contract expiry
                const expDate = new Date();
                if (billing === 'yearly') {
                    expDate.setFullYear(expDate.getFullYear() + 1);
                } else {
                    expDate.setMonth(expDate.getMonth() + 1);
                }
                const expiryStr = expDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

                // Store active plan
                const activePlan = {
                    planId: plan,
                    name: selectedPlanName,
                    billing: billing,
                    price: `Rp ${finalTotal.toLocaleString('id-ID')}`,
                    email: userEmail,
                    userName: userName,
                    date: orderDate,
                    expiry: expiryStr
                };
                localStorage.setItem('activePlan', JSON.stringify(activePlan));

                // Append transaction history
                const transaction = {
                    txId: txId,
                    product: selectedPlanName === 'CentralPrime Bundle' ? 'Sharing Pro (Premium) - 50 Apps' : selectedPlanName,
                    billing: billing === 'yearly' ? 'Tahunan' : 'Bulanan',
                    amount: `Rp ${finalTotal.toLocaleString('id-ID')}`,
                    method: paymentMethod,
                    status: 'Success',
                    date: orderDate
                };
                
                let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
                transactions.unshift(transaction);
                localStorage.setItem('transactions', JSON.stringify(transactions));

                // Show modal overlay popup
                successModal.style.display = 'flex';
            }
        });
    }

}

function validateCheckoutForm(form) {
    let isValid = true;
    const nameInput = document.getElementById('checkout-name');
    const emailInput = document.getElementById('checkout-email');
    const waInput = document.getElementById('checkout-whatsapp');
    const paymentMethods = document.querySelectorAll('input[name="payment_method"]');
    const paymentErr = document.querySelector('.id-payment-error');
    const errorAlert = document.getElementById('checkout-error-alert');

    // Reset validations
    document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));
    if (paymentErr) paymentErr.style.display = 'none';
    if (errorAlert) errorAlert.style.display = 'none';

    if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('invalid');
        isValid = false;
    }
    if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
        emailInput.closest('.form-group').classList.add('invalid');
        isValid = false;
    }
    if (!waInput.value.trim()) {
        waInput.closest('.form-group').classList.add('invalid');
        isValid = false;
    }

    let isPaymentChecked = false;
    paymentMethods.forEach(method => {
        if (method.checked) isPaymentChecked = true;
    });

    if (!isPaymentChecked) {
        if (paymentErr) paymentErr.style.display = 'block';
        isValid = false;
    }

    if (!isValid && errorAlert) {
        errorAlert.style.display = 'flex';
    }

    return isValid;
}

/* ==========================================================================
   8. Dashboard Tabs & Sidebar Mobile Controls (dashboard.html & settings.html)
   ========================================================================== */
function initDashboardTabs() {
    const tabButtons = document.querySelectorAll('.db-tab-btn');
    const tabContents = document.querySelectorAll('.db-tab-content');
    
    const dbHamburger = document.getElementById('db-hamburger');
    const dbClose = document.getElementById('db-sidebar-close');
    const dbSidebar = document.getElementById('db-sidebar');

    // Tab content switches
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const tabId = `tab-${btn.getAttribute('data-tab')}`;
            tabContents.forEach(content => {
                if (content.id === tabId) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // Mobile Sidebar Toggles
    if (dbHamburger && dbSidebar) {
        dbHamburger.addEventListener('click', () => {
            dbSidebar.classList.add('active');
        });
    }

    if (dbClose && dbSidebar) {
        dbClose.addEventListener('click', () => {
            dbSidebar.classList.remove('active');
        });
    }

    // Credentials copy button logic
    document.querySelectorAll('.btn-copy-cred').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-copy');
            navigator.clipboard.writeText(val).then(() => {
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-check text-green';
                    setTimeout(() => {
                        icon.className = 'fas fa-copy';
                    }, 2000);
                }
            });
        });
    });

    // Image Avatar Preview Upload
    const avatarInput = document.getElementById('avatar-input');
    const avatarPreviewImg = document.getElementById('avatar-preview-img');
    if (avatarInput && avatarPreviewImg) {
        avatarInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    avatarPreviewImg.innerHTML = `<img src="${event.target.result}" alt="Avatar Preview">`;
                };
                reader.readAsDataURL(file);
            }
        });
    }
}

/* ==========================================================================
   9. Standalone Form Validations (Sign In, Sign Up, & Contact Form)
   ========================================================================== */
function initFormValidations() {
    // 1. Sign In Verification
    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const errorAlert = document.getElementById('auth-error-alert');
            const successAlert = document.getElementById('auth-success-alert');
            
            let isValid = true;
            document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));
            if (errorAlert) errorAlert.style.display = 'none';
            if (successAlert) successAlert.style.display = 'none';

            if (!email.value.trim() || !validateEmail(email.value)) {
                email.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!password.value.trim() || password.value.length < 6) {
                password.closest('.form-group').classList.add('invalid');
                isValid = false;
            }

            if (isValid) {
                if (successAlert) successAlert.style.display = 'flex';
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                if (errorAlert) {
                    errorAlert.style.display = 'flex';
                    errorAlert.querySelector('span').textContent = 'Format email atau password minimal 6 karakter salah!';
                }
            }
        });
    }

    // 2. Sign Up Verification
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullname = document.getElementById('fullname');
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const confirmPwd = document.getElementById('confirm-password');
            const terms = document.getElementById('terms');
            const errorAlert = document.getElementById('auth-error-alert');
            const successAlert = document.getElementById('auth-success-alert');

            let isValid = true;
            document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));
            document.querySelectorAll('.form-options').forEach(grp => grp.classList.remove('invalid'));
            if (errorAlert) errorAlert.style.display = 'none';
            if (successAlert) successAlert.style.display = 'none';

            if (!fullname.value.trim()) {
                fullname.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!email.value.trim() || !validateEmail(email.value)) {
                email.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!password.value.trim() || password.value.length < 6) {
                password.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (password.value !== confirmPwd.value) {
                confirmPwd.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!terms.checked) {
                terms.closest('.form-options').classList.add('invalid');
                isValid = false;
            }

            if (isValid) {
                if (successAlert) successAlert.style.display = 'flex';
                setTimeout(() => {
                    window.location.href = 'signin.html';
                }, 2000);
            } else {
                if (errorAlert) {
                    errorAlert.style.display = 'flex';
                }
            }
        });
    }

    // 3. Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name');
            const email = document.getElementById('contact-email');
            const subject = document.getElementById('contact-subject');
            const message = document.getElementById('contact-message');
            const errorAlert = document.getElementById('contact-error-alert');
            const successAlert = document.getElementById('contact-success-alert');

            let isValid = true;
            document.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('invalid'));
            if (errorAlert) errorAlert.style.display = 'none';
            if (successAlert) successAlert.style.display = 'none';

            if (!name.value.trim()) {
                name.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!email.value.trim() || !validateEmail(email.value)) {
                email.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!subject.value.trim()) {
                subject.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
            if (!message.value.trim()) {
                message.closest('.form-group').classList.add('invalid');
                isValid = false;
            }

            if (isValid) {
                if (successAlert) successAlert.style.display = 'flex';
                contactForm.reset();
            } else {
                if (errorAlert) {
                    errorAlert.style.display = 'flex';
                }
            }
        });
    }

    // 4. Password Toggle Show/Hide Helper
    const passwordToggleButtons = document.querySelectorAll('.toggle-password');
    passwordToggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.closest('.password-input-wrapper').querySelector('input');
            const icon = btn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.className = 'fas fa-eye-slash';
            } else {
                input.type = 'password';
                icon.className = 'fas fa-eye';
            }
        });
    });

    // 5. Settings forms notifications
    const profileForm = document.getElementById('profile-settings-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successAlert = document.getElementById('profile-success-alert');
            if (successAlert) {
                successAlert.style.display = 'flex';
                setTimeout(() => {
                    successAlert.style.display = 'none';
                }, 3000);
            }
        });
    }

    const securityForm = document.getElementById('security-settings-form');
    if (securityForm) {
        securityForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const successAlert = document.getElementById('security-success-alert');
            if (successAlert) {
                successAlert.style.display = 'flex';
                securityForm.reset();
                setTimeout(() => {
                    successAlert.style.display = 'none';
                }, 3000);
            }
        });
    }
}

// Utility function to validate email patterns
function validateEmail(email) {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

/* ==========================================================================
   10. Dynamic Dashboard Management (renderDashboard)
   ========================================================================== */
function renderDashboard() {
    let plan = null;
    try {
        plan = JSON.parse(localStorage.getItem('activePlan'));
    } catch(e) {
        console.error("Failed to parse activePlan from localStorage", e);
    }
    
    // Set fallback default to Sharing Pro package
    if (!plan) {
        plan = {
            planId: 'pro',
            name: 'Sharing Pro (Premium) - 50 Apps',
            billing: 'monthly',
            price: 'Rp 55.127',
            email: 'budi.santoso@gmail.com',
            userName: 'Budi Santoso',
            date: '21 Mei 2026',
            expiry: '21 Juni 2026'
        };
        localStorage.setItem('activePlan', JSON.stringify(plan));
    }
    
    // Update dashboard visual header & avatar user label
    const userDetailsName = document.querySelector('.db-user-details h4');
    const headerProfileName = document.querySelector('.db-profile-name');
    if (userDetailsName && plan.userName) {
        userDetailsName.textContent = plan.userName;
    }
    if (headerProfileName && plan.userName) {
        headerProfileName.textContent = plan.userName;
    }
    
    // Filter apps catalog by purchased plan tier
    let currentPlanApps = [];
    const planId = plan.planId ? plan.planId.toLowerCase() : 'pro';
    
    if (planId === 'sharing') {
        // Sharing Lite: Starter Apps only (~30 apps)
        currentPlanApps = APPS_DATA.filter(app => app.tier.toLowerCase().includes('starter'));
    } else if (planId === 'pro') {
        // Sharing Pro: Starter & Pro Apps (~50 apps)
        currentPlanApps = APPS_DATA.filter(app => app.tier.toLowerCase().includes('starter') || app.tier.toLowerCase().includes('pro'));
    } else {
        // Private Account (Ultimate): Access all 75+ premium apps
        currentPlanApps = APPS_DATA;
    }
    
    // Render the Active Plan Card
    const activePlanContainer = document.getElementById('active-plan-card-container');
    if (activePlanContainer) {
        const unlockedAppsCount = currentPlanApps.length;
        const progressPercent = Math.min(100, Math.round((unlockedAppsCount / APPS_DATA.length) * 100));
        
        activePlanContainer.innerHTML = `
            <div class="active-plan-detail-card">
                <div class="plan-info-header">
                    <div class="plan-badge-wrap">
                        <span class="plan-glow-badge"><i class="fas fa-crown"></i> ${plan.name}</span>
                        <span class="badge-status status-active"><i class="fas fa-circle-notch fa-spin"></i> Aktif</span>
                    </div>
                    <div class="plan-price-info">
                        <span class="price-val">${plan.price}</span>
                        <span class="price-cycle">/ ${plan.billing === 'yearly' ? 'Tahun' : 'Bulan'}</span>
                    </div>
                </div>
                <div class="plan-info-grid">
                    <div class="info-item">
                        <span>Pemilik Paket</span>
                        <strong>${plan.userName}</strong>
                    </div>
                    <div class="info-item">
                        <span>Email Terdaftar</span>
                        <strong>${plan.email}</strong>
                    </div>
                    <div class="info-item">
                        <span>Tanggal Mulai</span>
                        <strong>${plan.date}</strong>
                    </div>
                    <div class="info-item">
                        <span>Berlaku Hingga</span>
                        <strong>${plan.expiry}</strong>
                    </div>
                </div>
                <div class="plan-apps-count-progress">
                    <div class="progress-labels">
                        <span>Aplikasi Terbuka: <strong>${unlockedAppsCount} Aplikasi</strong></span>
                        <span>Status Layanan: <strong>Premium Portal Unlocked</strong></span>
                    </div>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${progressPercent}%"></div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // Render function for the unlocked mini-app cards
    const unlockedAppsGrid = document.getElementById('unlocked-apps-grid');
    function renderUnlockedAppsList(appsList) {
        if (!unlockedAppsGrid) return;
        unlockedAppsGrid.innerHTML = '';
        
        if (appsList.length === 0) {
            unlockedAppsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: var(--text-muted);">
                    <i class="fas fa-search" style="font-size: 32px; margin-bottom: 16px; display: block; opacity: 0.5;"></i>
                    <p>Aplikasi yang Anda cari tidak ditemukan dalam paket aktif Anda.</p>
                </div>
            `;
            return;
        }
        
        appsList.forEach(app => {
            let catLabel = 'Streaming';
            if (app.cat === 'productivity') catLabel = 'Productivity';
            else if (app.cat === 'design') catLabel = 'Design';
            else if (app.cat === 'gaming') catLabel = 'Gaming & Music';
            
            const card = document.createElement('div');
            card.className = 'unlocked-app-card';
            card.innerHTML = `
                <div class="unlocked-app-header">
                    <div class="unlocked-app-icon ${app.col}">
                        <i class="${app.icon}"></i>
                    </div>
                    <span class="badge-status status-active" style="font-size: 9px; font-weight: 700;">${catLabel}</span>
                </div>
                <div class="unlocked-app-info">
                    <h4>${app.name}</h4>
                    <p>${app.desc}</p>
                </div>
                <div class="unlocked-app-footer">
                    <span class="unlocked-app-action-btn">Salin Kredensial <i class="fas fa-arrow-right"></i></span>
                </div>
            `;
            
            // Event listener to open modal with app credentials
            card.addEventListener('click', () => {
                openCredentialModal(app);
            });
            
            unlockedAppsGrid.appendChild(card);
        });
    }
    
    // Initial display of unlocked apps
    renderUnlockedAppsList(currentPlanApps);
    
    // Search filter logic
    const dbAppSearch = document.getElementById('db-app-search');
    const dbClearSearch = document.getElementById('db-clear-search');
    
    if (dbAppSearch) {
        dbAppSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (dbClearSearch) {
                dbClearSearch.style.display = query.length > 0 ? 'block' : 'none';
            }
            
            const filtered = currentPlanApps.filter(app => 
                app.name.toLowerCase().includes(query) || 
                app.desc.toLowerCase().includes(query) ||
                (app.keys && app.keys.toLowerCase().includes(query))
            );
            renderUnlockedAppsList(filtered);
        });
    }
    
    if (dbClearSearch && dbAppSearch) {
        dbClearSearch.addEventListener('click', () => {
            dbAppSearch.value = '';
            dbClearSearch.style.display = 'none';
            renderUnlockedAppsList(currentPlanApps);
        });
    }
    
    // Modal controls & mapping for copying account details
    const credModal = document.getElementById('db-credential-modal');
    const modalCloseBtn = document.getElementById('db-modal-close-btn');
    
    const appDomains = {
        'netflix': 'https://www.netflix.com',
        'spotify': 'https://www.spotify.com',
        'canva': 'https://www.canva.com',
        'youtube': 'https://www.youtube.com',
        'disney': 'https://www.hotstar.com',
        'prime video': 'https://www.primevideo.com',
        'hbo': 'https://www.hbogoasia.id',
        'picsart': 'https://picsart.com',
        'capcut': 'https://www.capcut.com',
        'grammarly': 'https://www.grammarly.com',
        'midjourney': 'https://www.midjourney.com',
        'chatgpt': 'https://chat.openai.com',
        'steam': 'https://store.steampowered.com',
        'adobe': 'https://www.adobe.com',
        'apple': 'https://www.apple.com',
        'crunchyroll': 'https://www.crunchyroll.com',
        'paramount': 'https://www.paramountplus.com',
        'deezer': 'https://www.deezer.com',
        'tidal': 'https://tidal.com',
        'claude': 'https://claude.ai',
        'notion': 'https://www.notion.so',
        'zoom': 'https://zoom.us',
        'google': 'https://one.google.com',
        'duolingo': 'https://www.duolingo.com',
        'coursera': 'https://www.coursera.org',
        'skillshare': 'https://www.skillshare.com',
        'masterclass': 'https://www.masterclass.com',
        'scribd': 'https://www.scribd.com',
        'quillbot': 'https://quillbot.com',
        'github': 'https://github.com',
        'freepik': 'https://www.freepik.com',
        'vecteezy': 'https://www.vecteezy.com',
        'envato': 'https://elements.envato.com',
        'figma': 'https://www.figma.com',
        'sketchup': 'https://www.sketchup.com',
        'autocad': 'https://www.autodesk.com',
        'coreldraw': 'https://www.coreldraw.com',
        'davinci': 'https://www.blackmagicdesign.com',
        'filmora': 'https://filmora.wondershare.net',
        'pdfelement': 'https://pdf.wondershare.net',
        'lumion': 'https://lumion.com',
        'v-ray': 'https://www.chaos.com',
        'blender': 'https://cloud.blender.org',
        'playstation': 'https://www.playstation.com',
        'xbox': 'https://www.xbox.com',
        'nintendo': 'https://www.nintendo.com',
        'discord': 'https://discord.com',
        'ea play': 'https://www.ea.com',
        'ubisoft': 'https://www.ubisoft.com',
        'minecraft': 'https://www.minecraft.net',
        'roblox': 'https://www.roblox.com',
        'soundcloud': 'https://soundcloud.com',
        'shutterstock': 'https://www.shutterstock.com',
        'elementor': 'https://elementor.com',
        'divi': 'https://www.elegantthemes.com',
        'webflow': 'https://webflow.com',
        'shopify': 'https://www.shopify.com',
        'slack': 'https://slack.com',
        'trello': 'https://trello.com',
        'asana': 'https://asana.com',
        'monday': 'https://monday.com',
        'clickup': 'https://clickup.com',
        'evernote': 'https://evernote.com',
        'todoist': 'https://todoist.com',
        'lastpass': 'https://www.lastpass.com',
        '1password': 'https://1password.com',
        'nordvpn': 'https://nordvpn.com',
        'expressvpn': 'https://www.expressvpn.com',
        'surfshark': 'https://surfshark.com',
        'tunnelbear': 'https://www.tunnelbear.com',
        'turnitin': 'https://www.turnitin.com',
        'gemini': 'https://gemini.google.com',
        'jasper': 'https://www.jasper.ai',
        'undetectable': 'https://undetectable.ai',
        'bypassgpt': 'https://bypassgpt.com',
        'scite': 'https://scite.ai',
        'mendeley': 'https://www.mendeley.com'
    };
    
    function openCredentialModal(app) {
        if (!credModal) return;
        
        // Fill header tags
        const modalIcon = document.getElementById('modal-app-icon');
        const modalTitle = document.getElementById('modal-app-title-text');
        const modalCategory = document.getElementById('modal-app-category-text');
        const modalDesc = document.getElementById('modal-app-desc');
        
        if (modalIcon) modalIcon.innerHTML = `<i class="${app.icon}"></i>`;
        if (modalIcon) modalIcon.className = `modal-app-icon ${app.col}`;
        if (modalTitle) modalTitle.textContent = app.name;
        
        let catLabel = 'Streaming';
        if (app.cat === 'productivity') catLabel = 'Productivity';
        else if (app.cat === 'design') catLabel = 'Design';
        else if (app.cat === 'gaming') catLabel = 'Gaming & Music';
        if (modalCategory) modalCategory.textContent = catLabel;
        if (modalDesc) modalDesc.textContent = app.desc;
        
        // Fetch field inputs
        const emailInput = document.getElementById('modal-cred-email');
        const passInput = document.getElementById('modal-cred-pass');
        const pinInput = document.getElementById('modal-cred-pin');
        const pinContainer = document.getElementById('modal-profile-pin-container');
        
        const btnCopyEmail = document.getElementById('btn-copy-email');
        const btnCopyPass = document.getElementById('btn-copy-pass');
        const btnCopyPin = document.getElementById('btn-copy-pin');
        
        if (planId === 'private') {
            // Private Account uses user's own email + customer support activation
            emailInput.value = plan.email || 'Email Akun Pribadi Anda';
            passInput.value = 'Akan diaktivasi oleh CS';
            
            if (pinContainer) pinContainer.style.display = 'block';
            pinInput.value = 'Silakan hubungi WhatsApp CS untuk aktivasi email Anda';
            
            if (btnCopyEmail) btnCopyEmail.setAttribute('data-copy', plan.email || '');
            if (btnCopyPass) btnCopyPass.setAttribute('data-copy', 'Hubungi WhatsApp CS');
            if (btnCopyPin) btnCopyPin.setAttribute('data-copy', 'Hubungi WhatsApp CS');
        } else {
            // Sharing / Pro Accounts use the catalog's dynamic login info
            emailInput.value = app.credentialEmail;
            passInput.value = app.credentialPass;
            
            if (app.profilePin) {
                if (pinContainer) pinContainer.style.display = 'block';
                pinInput.value = app.profilePin;
                if (btnCopyPin) btnCopyPin.setAttribute('data-copy', app.profilePin);
            } else {
                if (pinContainer) pinContainer.style.display = 'none';
                pinInput.value = '';
                if (btnCopyPin) btnCopyPin.setAttribute('data-copy', '');
            }
            
            if (btnCopyEmail) btnCopyEmail.setAttribute('data-copy', app.credentialEmail);
            if (btnCopyPass) btnCopyPass.setAttribute('data-copy', app.credentialPass);
        }
        
        // Reset password masked state
        if (passInput) passInput.type = 'password';
        const togglePassBtn = document.getElementById('btn-toggle-modal-pass');
        if (togglePassBtn) {
            const eyeIcon = togglePassBtn.querySelector('i');
            if (eyeIcon) eyeIcon.className = 'fas fa-eye';
        }
        
        // Setup direct open link
        const openAppBtn = document.getElementById('modal-btn-open-app');
        if (openAppBtn) {
            let cleanName = app.name.toLowerCase();
            let targetUrl = 'https://www.google.com';
            for (const [key, domain] of Object.entries(appDomains)) {
                if (cleanName.includes(key)) {
                    targetUrl = domain;
                    break;
                }
            }
            openAppBtn.href = targetUrl;
        }
        
        // Show modal overlays
        credModal.classList.add('show');
    }
    
    if (modalCloseBtn && credModal) {
        modalCloseBtn.addEventListener('click', () => {
            credModal.classList.remove('show');
        });
        
        credModal.addEventListener('click', (e) => {
            if (e.target === credModal) {
                credModal.classList.remove('show');
            }
        });
    }
    
    // Toggle password reveal inside credentials modal
    const toggleModalPassBtn = document.getElementById('btn-toggle-modal-pass');
    if (toggleModalPassBtn) {
        // Remove existing listener if any by cloning (or just define once)
        const newBtn = toggleModalPassBtn.cloneNode(true);
        toggleModalPassBtn.parentNode.replaceChild(newBtn, toggleModalPassBtn);
        newBtn.addEventListener('click', () => {
            const passInput = document.getElementById('modal-cred-pass');
            const eyeIcon = newBtn.querySelector('i');
            if (passInput && eyeIcon) {
                if (passInput.type === 'password') {
                    passInput.type = 'text';
                    eyeIcon.className = 'fas fa-eye-slash';
                } else {
                    passInput.type = 'password';
                    eyeIcon.className = 'fas fa-eye';
                }
            }
        });
    }
    
    // Dynamic Transaction History Rendering
    let transactions = [];
    try {
        transactions = JSON.parse(localStorage.getItem('transactions'));
    } catch(e) {
        console.error("Failed to parse transactions", e);
    }
    
    if (!transactions || transactions.length === 0) {
        transactions = [
            {
                txId: 'TX-9821739',
                product: 'Sharing Pro (Premium) - 50 Apps',
                billing: 'Bulanan',
                amount: 'Rp 55.127',
                method: 'QRIS',
                status: 'Success',
                date: plan.date || '21 Mei 2026'
            },
            {
                txId: 'TX-9811234',
                product: 'Sharing Lite (Starter) - 30 Apps',
                billing: 'Bulanan',
                amount: 'Rp 35.004',
                method: 'BCA VA',
                status: 'Success',
                date: '21 April 2026'
            },
            {
                txId: 'TX-9799812',
                product: 'Sharing Lite (Starter) - 30 Apps',
                billing: 'Bulanan',
                amount: 'Rp 35.000',
                method: 'Dana',
                status: 'Success',
                date: '15 Maret 2026'
            }
        ];
        localStorage.setItem('transactions', JSON.stringify(transactions));
    }
    
    const tableBody = document.querySelector('.db-table tbody');
    if (tableBody) {
        tableBody.innerHTML = '';
        transactions.forEach(tx => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${tx.txId}</strong></td>
                <td>CentralPrime Bundle</td>
                <td>${tx.product}</td>
                <td>${tx.amount}</td>
                <td>${tx.method}</td>
                <td><span class="badge-status status-success">${tx.status}</span></td>
                <td>${tx.date}</td>
            `;
            tableBody.appendChild(tr);
        });
    }
    
    // Update Statistics Display dynamically
    const statsValues = document.querySelectorAll('.db-stat-card h3');
    if (statsValues.length >= 3) {
        statsValues[0].textContent = '1'; // 1 bundle package active
        statsValues[1].textContent = 'Rp 50.000'; // coins
        statsValues[2].textContent = transactions.length.toString(); // total purchases
    }
}
