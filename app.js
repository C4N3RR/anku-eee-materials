const CONFIG = {
      FOLDER: 'https://drive.google.com/drive/folders/1n9cyf8eSj3OremDKF5BdQIBayaryPofN?usp=sharing'
    };

    // ================= BILINGUAL (TR / EN) LANGUAGE SYSTEM =================
    const PORTAL_LANG_STORAGE_KEY = 'anku_portal_lang_v1';
    let currentLang = window.PortalLanguage?.read() || 'tr';

    window.getPortalLang = () => currentLang;
    const isEn = () => currentLang === 'en';
    const trEn = (trStr, enStr) => (currentLang === 'en' ? enStr : trStr);
    window.trEn = trEn;

    const COURSE_BILINGUAL_MAP = {
      'EEE1001': {
        nameTr: 'Elektrik-Elektronik Mühendisliğine Giriş',
        nameEn: 'Introduction to Electrical & Electronics Engineering',
        shortTr: "EEM'e Giriş",
        shortEn: 'Intro to EEE'
      },
      'CHM109': {
        nameTr: 'Genel Kimya',
        nameEn: 'General Chemistry',
        shortTr: 'Genel Kimya',
        shortEn: 'General Chemistry'
      },
      'MTH0101': {
        nameTr: 'Matematik I',
        nameEn: 'Calculus I',
        shortTr: 'Matematik I',
        shortEn: 'Calculus I'
      },
      'MTH103': {
        nameTr: 'Lineer Cebir',
        nameEn: 'Linear Algebra',
        shortTr: 'Lineer Cebir',
        shortEn: 'Linear Algebra'
      },
      'PHY0107': {
        nameTr: 'Genel Fizik I',
        nameEn: 'Physics I',
        shortTr: 'Fizik I',
        shortEn: 'Physics I'
      },
      'TUR171': {
        nameTr: 'Türk Dili I',
        nameEn: 'Turkish Language I',
        shortTr: 'Türk Dili I',
        shortEn: 'Turkish I'
      },
      'OUL101': {
        nameTr: 'Üniversite Yaşamına Uyum',
        nameEn: 'Orientation Programming to University Life',
        shortTr: 'Üniv. Yaşamına Uyum',
        shortEn: 'Univ. Orientation'
      },
      'EEE1002': {
        nameTr: 'Bilgisayar Programlama',
        nameEn: 'Computer Programming',
        shortTr: 'Programlama',
        shortEn: 'Programming'
      },
      'EEE1004': {
        nameTr: 'Sayısal Mantık Tasarımı',
        nameEn: 'Digital Logic Design',
        shortTr: 'Sayısal Mantık',
        shortEn: 'Digital Logic'
      },
      'EEE1006': {
        nameTr: 'Sayısal Mantık Tasarımı Lab.',
        nameEn: 'Digital Logic Design Lab.',
        shortTr: 'Sayısal Lab.',
        shortEn: 'Logic Lab.'
      },
      'MTH0102': {
        nameTr: 'Matematik II',
        nameEn: 'Calculus II',
        shortTr: 'Matematik II',
        shortEn: 'Calculus II'
      },
      'PHY0108': {
        nameTr: 'Genel Fizik II',
        nameEn: 'Physics II',
        shortTr: 'Fizik II',
        shortEn: 'Physics II'
      },
      'TUR174': {
        nameTr: 'Türk Dili II',
        nameEn: 'Turkish Language II',
        shortTr: 'Türk Dili II',
        shortEn: 'Turkish II'
      },
      'OUL102': {
        nameTr: 'Üniversite Yaşamına Uyum ve Yaşam Becerileri',
        nameEn: 'Transition to University Life and Life Skills',
        shortTr: 'Yaşam Becerileri',
        shortEn: 'Life Skills'
      },
      'EEE2001': {
        nameTr: 'Devre Analizi I',
        nameEn: 'Circuit Analysis I',
        shortTr: 'Devre Analizi I',
        shortEn: 'Circuit Analysis I'
      },
      'EEE2003': {
        nameTr: 'Mikroişlemciler',
        nameEn: 'Microprocessors',
        shortTr: 'Mikroişlemciler',
        shortEn: 'Microprocessors'
      },
      'EEE2005': {
        nameTr: 'Mikroişlemciler Laboratuvarı',
        nameEn: 'Microprocessors Laboratory',
        shortTr: 'Mikroişlemci Lab.',
        shortEn: 'Microprocessors Lab.'
      },
      'EEE2007': {
        nameTr: 'Mühendislik Matematiği',
        nameEn: 'Engineering Mathematics',
        shortTr: 'Mühendislik Mat.',
        shortEn: 'Engineering Math'
      },
      'MTH201': {
        nameTr: 'Diferansiyel Denklemler',
        nameEn: 'Differential Equations',
        shortTr: 'Dif. Denklemler',
        shortEn: 'Diff. Equations'
      },
      'HIS103': {
        nameTr: 'Atatürk İlkeleri ve İnkılap Tarihi I',
        nameEn: "Atatürk's Principles & History of Turkish Revolution I",
        shortTr: 'İnkılap I',
        shortEn: 'History I'
      },
      'EEE2002': {
        nameTr: 'Devre Analizi II',
        nameEn: 'Circuit Analysis II',
        shortTr: 'Devre Analizi II',
        shortEn: 'Circuit Analysis II'
      },
      'EEE2004': {
        nameTr: 'Devre Analizi Laboratuvarı',
        nameEn: 'Circuit Analysis Laboratory',
        shortTr: 'Devre Analizi Lab.',
        shortEn: 'Circuit Analysis Lab.'
      },
      'EEE2006': {
        nameTr: 'Elektromanyetik Teori',
        nameEn: 'Electromagnetic Theory',
        shortTr: 'Elektromanyetik',
        shortEn: 'EM Theory'
      },
      'EEE2008': {
        nameTr: 'Olasılık ve Rastgele Değişkenler',
        nameEn: 'Probability and Random Variables',
        shortTr: 'Olasılık',
        shortEn: 'Probability'
      },
      'HIS104': {
        nameTr: 'Atatürk İlkeleri ve İnkılap Tarihi II',
        nameEn: "Atatürk's Principles & History of Turkish Revolution II",
        shortTr: 'İnkılap II',
        shortEn: 'History II'
      },
      'EEE3001': {
        nameTr: 'Elektronik I',
        nameEn: 'Electronics I',
        shortTr: 'Elektronik I',
        shortEn: 'Electronics I'
      },
      'EEE3003': {
        nameTr: 'Elektronik Laboratuvarı I',
        nameEn: 'Electronics Laboratory I',
        shortTr: 'Elektronik Lab. I',
        shortEn: 'Electronics Lab. I'
      },
      'EEE3005': {
        nameTr: 'Elektromanyetik Dalgalar',
        nameEn: 'Electromagnetic Waves',
        shortTr: 'Elektromanyetik Dalga',
        shortEn: 'EM Waves'
      },
      'EEE3007': {
        nameTr: 'Elektromekanik Enerji Dönüşümü I',
        nameEn: 'Electromechanical Energy Conversion I',
        shortTr: 'Enerji Dönüşümü I',
        shortEn: 'Energy Conversion I'
      },
      'EEE3009': {
        nameTr: 'Sinyaller ve Sistemler',
        nameEn: 'Signals and Systems',
        shortTr: 'Sinyaller ve Sistemler',
        shortEn: 'Signals & Systems'
      },
      'SCS301': {
        nameTr: 'Bilimsel, Kültürel ve Sosyal Etkinlikler',
        nameEn: 'Scientific, Cultural and Social Activities',
        shortTr: 'Bilimsel ve Sosyal Etk.',
        shortEn: 'Sci. & Social Activities'
      },
      'EEE3002': {
        nameTr: 'Elektronik II',
        nameEn: 'Electronics II',
        shortTr: 'Elektronik II',
        shortEn: 'Electronics II'
      },
      'EEE3004': {
        nameTr: 'Elektronik Laboratuvarı II',
        nameEn: 'Electronics Laboratory II',
        shortTr: 'Elektronik Lab. II',
        shortEn: 'Electronics Lab. II'
      },
      'EEE3342': {
        nameTr: 'Haberleşme Teorisi I',
        nameEn: 'Communication Theory I',
        shortTr: 'Haberleşme Teorisi I',
        shortEn: 'Communication Theory I'
      },
      'EEE3344': {
        nameTr: 'Geri Beslemeli Kontrol Sistemleri',
        nameEn: 'Feedback Control Systems',
        shortTr: 'Geri Beslemeli Kontrol',
        shortEn: 'Feedback Control'
      },
      'PPL302': {
        nameTr: 'Mesleki Yaşama Geçiş',
        nameEn: 'Progress to Professional Life',
        shortTr: 'Mesleki Yaşama Geçiş',
        shortEn: 'Professional Life'
      },
      'EEE4001': {
        nameTr: 'Bitirme Projesi I',
        nameEn: 'Project I',
        shortTr: 'Bitirme Projesi I',
        shortEn: 'Project I'
      },
      'EEE4091': {
        nameTr: 'İş Sağlığı ve Güvenliği I',
        nameEn: 'Occupational Health & Safety I',
        shortTr: 'İSG I',
        shortEn: 'OHS I'
      },
      'EEE4099': {
        nameTr: 'Staj',
        nameEn: 'Internship',
        shortTr: 'Staj',
        shortEn: 'Internship'
      },
      'EEE4002': {
        nameTr: 'Bitirme Projesi II',
        nameEn: 'Project II',
        shortTr: 'Bitirme Projesi II',
        shortEn: 'Project II'
      },
      'EEE4092': {
        nameTr: 'İş Sağlığı ve Güvenliği II',
        nameEn: 'Occupational Health & Safety II',
        shortTr: 'İSG II',
        shortEn: 'OHS II'
      }
    };

    function formatCourseDisplayName(code, rawName) {
      const entry = COURSE_BILINGUAL_MAP[code];
      const str = String(rawName || '').trim();
      const match = str.match(/^(.+?)\s*\((.+)\)$/);
      // If user/admin customized the name to something not matching the default pattern, keep custom name
      if (entry) {
        const isDefaultCombo = !str || str.includes(entry.nameTr) || str.includes(entry.nameEn);
        if (isDefaultCombo) {
          return isEn() ? entry.nameEn : entry.nameTr;
        }
      }
      if (match) {
        return isEn() ? match[1].trim() : match[2].trim();
      }
      return str || code;
    }

    function formatCourseShortLabel(code, customShort) {
      if (CURRICULUM_TECHNICAL_ELECTIVE_CODES.has(code)) return formatCourseDisplayName(code, customShort);
      const entry = COURSE_BILINGUAL_MAP[code];
      if (entry) {
        if (!customShort || customShort === entry.shortTr || customShort === entry.shortEn || customShort.includes('(')) {
          return isEn() ? entry.shortEn : entry.shortTr;
        }
      }
      return customShort || (entry ? (isEn() ? entry.shortEn : entry.shortTr) : code);
    }

    function formatCreditsText(creditsStr) {
      if (!creditsStr) return '';
      if (!isEn()) {
        return String(creditsStr)
          .replace(/\bCredits?\b/gi, 'Kredi')
          .replace(/\bECTS\b/gi, 'AKTS');
      }
      return String(creditsStr)
        .replace(/\bKredi\b/gi, 'Credits')
        .replace(/\bAKTS\b/gi, 'ECTS');
    }

    const STAFF_TITLE_EN_MAP = {
      'Prof. Dr.': 'Prof. Dr.',
      'Doç. Dr.': 'Assoc. Prof. Dr.',
      'Dr. Öğr. Üyesi': 'Asst. Prof. Dr.',
      'Öğr. Gör. Dr.': 'Lect. Dr.',
      'Arş. Gör.': 'Res. Asst.',
      'Öğr. Gör.': 'Lecturer',
      'Dr.': 'Dr.',
      'Y.L.': 'M.Sc.'
    };

    const STAFF_ROLE_EN_MAP = {
      'Bölüm Başkanı': 'Department Chair',
      'Bölüm Başkan Yardımcısı': 'Vice Chair of Department',
      'Araştırma Görevlisi': 'Research Assistant',
      'Yarı Zamanlı Öğretim Üyesi': 'Part-Time Faculty Member',
      'Yarı Zamanlı Öğretim Elemanı': 'Part-Time Instructor',
      'Servis Dersi Öğretim Üyesi (Kimya)': 'Service Course Faculty (Chemistry)',
      'Servis Dersi Öğretim Üyesi (Matematik)': 'Service Course Faculty (Mathematics)',
      'Servis Dersi Öğretim Üyesi (Fizik Müh.)': 'Service Course Faculty (Physics Eng.)',
      'Servis Dersi Öğretim Elemanı (Türk Dili)': 'Service Course Instructor (Turkish Language)',
      'Servis Dersi Öğretim Üyesi (İş Sağlığı ve Güvenliği)': 'Service Course Faculty (Occupational Health & Safety)',
      'Servis Dersi Öğretim Elemanı (İSG)': 'Service Course Instructor (OHS)'
    };

    function formatStaffTitle(title) {
      if (!title) return '';
      if (!isEn()) return title;
      return STAFF_TITLE_EN_MAP[title] || title;
    }

    function formatStaffRole(role) {
      if (!role) return '';
      if (!isEn()) return role;
      return STAFF_ROLE_EN_MAP[role] || role;
    }

    function formatStaffFullName(staff) {
      if (!staff) return '';
      return `${formatStaffTitle(staff.title)} ${staff.name}`.trim();
    }

    const LINK_TITLE_TRANSLATIONS = {
      'Bölüm Sayfası': { tr: 'Bölüm Sayfası', en: 'Department Website' },
      'Department Website': { tr: 'Bölüm Sayfası', en: 'Department Website' },
      'Periodic Table': { tr: 'Periyodik Tablo', en: 'Periodic Table' },
      'Periyodik Tablo': { tr: 'Periyodik Tablo', en: 'Periodic Table' },
      "Paul's Math Notes": { tr: "Paul's Matematik Notları", en: "Paul's Math Notes" },
      "Paul's Matematik Notları": { tr: "Paul's Matematik Notları", en: "Paul's Math Notes" },
      '3Blue1Brown Calculus': { tr: '3Blue1Brown Kalkülüs', en: '3Blue1Brown Calculus' },
      '3Blue1Brown Kalkülüs': { tr: '3Blue1Brown Kalkülüs', en: '3Blue1Brown Calculus' },
      '3Blue1Brown Linear Algebra': { tr: '3Blue1Brown Lineer Cebir', en: '3Blue1Brown Linear Algebra' },
      '3Blue1Brown Lineer Cebir': { tr: '3Blue1Brown Lineer Cebir', en: '3Blue1Brown Linear Algebra' },
      'Phet Simülasyonları': { tr: 'PhET Simülasyonları', en: 'PhET Simulations' },
      'PhET Simülasyonları': { tr: 'PhET Simülasyonları', en: 'PhET Simulations' },
      'PhET Simulations': { tr: 'PhET Simülasyonları', en: 'PhET Simulations' },
      'TDK Sözlük': { tr: 'TDK Sözlük', en: 'TDK Turkish Dictionary' },
      'TÜBA Terim': { tr: 'TÜBA Terim Sözlüğü', en: 'TÜBA Terminology Dictionary' },
      'Dil Derneği': { tr: 'Dil Derneği', en: 'Language Association' },
      'Milli Kütüphane': { tr: 'Milli Kütüphane', en: 'National Library' },
      'ÇÜ Türkoloji': { tr: 'ÇÜ Türkoloji', en: 'Çukurova Turcology Archive' },
      'Öğrenci Bilgi Sistemi': { tr: 'Öğrenci Bilgi Sistemi', en: 'Student Information System (OBS)' },
      'Student Information System (OBS)': { tr: 'Öğrenci Bilgi Sistemi', en: 'Student Information System (OBS)' },
      'Bölüm Web Sitesi': { tr: 'Bölüm Web Sitesi', en: 'Department Website' },
      'e-Kampüs': { tr: 'e-Kampüs', en: 'e-Campus (Moodle)' },
      'e-Campus (Moodle)': { tr: 'e-Kampüs', en: 'e-Campus (Moodle)' },
      'Dosyalar': { tr: 'Dosyalar', en: 'Files (Google Drive)' },
      'Files (Google Drive)': { tr: 'Dosyalar', en: 'Files (Google Drive)' }
    };

    function formatLinkTitle(title) {
      if (!title) return '';
      const entry = LINK_TITLE_TRANSLATIONS[title.trim()];
      if (entry) return isEn() ? entry.en : entry.tr;
      return title;
    }

    function formatClassOrdinal(year) {
      const y = Number(year) || 1;
      if (!isEn()) return `${y}. Sınıf`;
      const suffixes = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
      return `${suffixes[y] || y + 'th'} Year`;
    }

    function formatSemesterLabel(sem, withPeriod = false) {
      const isGuz = sem === 'guz';
      if (!isEn()) {
        return withPeriod ? (isGuz ? 'Güz Dönemi' : 'Bahar Dönemi') : (isGuz ? 'Güz' : 'Bahar');
      }
      return withPeriod ? (isGuz ? 'Fall Semester' : 'Spring Semester') : (isGuz ? 'Fall' : 'Spring');
    }

    const COURSE_THEMES = {
      'PHY0107': { // Koyu Mor
        accent: '#c084fc',
        border: 'rgba(168, 85, 247, 0.48)',
        glow: 'rgba(147, 51, 234, 0.32)',
        tint: 'rgba(126, 34, 206, 0.36)',
        badgeBg: 'rgba(147, 51, 234, 0.22)',
        badgeBorder: 'rgba(168, 85, 247, 0.42)',
        badgeText: '#f3e8ff'
      },
      'MTH0101': { // Koyu Mavi
        accent: '#60a5fa',
        border: 'rgba(59, 130, 246, 0.48)',
        glow: 'rgba(29, 78, 216, 0.32)',
        tint: 'rgba(30, 64, 175, 0.34)',
        badgeBg: 'rgba(37, 99, 235, 0.22)',
        badgeBorder: 'rgba(59, 130, 246, 0.42)',
        badgeText: '#dbeafe'
      },
      'MTH103': { // Koyu Turkuaz
        accent: '#2dd4bf',
        border: 'rgba(20, 184, 166, 0.48)',
        glow: 'rgba(13, 148, 136, 0.32)',
        tint: 'rgba(15, 118, 110, 0.34)',
        badgeBg: 'rgba(13, 148, 136, 0.22)',
        badgeBorder: 'rgba(20, 184, 166, 0.42)',
        badgeText: '#ccfbf1'
      },
      'CHM109': { // Koyu Zümrüt Yeşili
        accent: '#34d399',
        border: 'rgba(16, 185, 129, 0.48)',
        glow: 'rgba(5, 150, 105, 0.32)',
        tint: 'rgba(4, 120, 87, 0.34)',
        badgeBg: 'rgba(5, 150, 105, 0.22)',
        badgeBorder: 'rgba(16, 185, 129, 0.42)',
        badgeText: '#d1fae5'
      },
      'EEE1001': { // Koyu Kehribar/Altın
        accent: '#fbbf24',
        border: 'rgba(245, 158, 11, 0.48)',
        glow: 'rgba(217, 119, 6, 0.32)',
        tint: 'rgba(180, 83, 9, 0.34)',
        badgeBg: 'rgba(217, 119, 6, 0.22)',
        badgeBorder: 'rgba(245, 158, 11, 0.42)',
        badgeText: '#fef3c7'
      },
      'TUR171': { // Koyu Bordo
        accent: '#fb7185',
        border: 'rgba(225, 29, 72, 0.50)',
        glow: 'rgba(159, 18, 57, 0.35)',
        tint: 'rgba(136, 19, 55, 0.38)',
        badgeBg: 'rgba(159, 18, 57, 0.26)',
        badgeBorder: 'rgba(225, 29, 72, 0.45)',
        badgeText: '#ffe4e6'
      },
      'GENEL': { // Turuncu / Akademik
        accent: '#f97316',
        border: 'rgba(249, 115, 22, 0.48)',
        glow: 'rgba(234, 88, 12, 0.32)',
        tint: 'rgba(194, 65, 12, 0.34)',
        badgeBg: 'rgba(234, 88, 12, 0.22)',
        badgeBorder: 'rgba(249, 115, 22, 0.42)',
        badgeText: '#ffedd5'
      }
    };

    function getCourseTheme(code) {
      return COURSE_THEMES[code] || {
        accent: '#ffffff',
        border: 'rgba(255, 255, 255, 0.15)',
        glow: 'rgba(0, 0, 0, 0.35)',
        tint: 'rgba(15, 23, 42, 0.18)',
        badgeBg: 'rgba(255, 255, 255, 0.1)',
        badgeBorder: 'rgba(255, 255, 255, 0.15)',
        badgeText: '#ffffff'
      };
    }

    const KNOWN_LINK_FAVICONS = {
      'wolframalpha.com': 'assets/link-icons/wolframalpha.png',
      'youtube.com': 'assets/link-icons/youtube.png',
      'youtu.be': 'assets/link-icons/youtube.png',
      'ptable.com': 'assets/link-icons/ptable.png',
      'eee.ankara.edu.tr': 'assets/link-icons/eee-ankara.png',
      'phet.colorado.edu': 'assets/link-icons/phet.png',
      'sozluk.gov.tr': 'assets/link-icons/tdk.png',
      'tdk.gov.tr': 'assets/link-icons/tdk.png',
      'tutorial.math.lamar.edu': 'assets/link-icons/lamar.png',
      'lamar.edu': 'assets/link-icons/lamar.png',
      'terim.tuba.gov.tr': 'assets/link-icons/tuba.png',
      'tuba.gov.tr': 'assets/link-icons/tuba.png',
      'dildernegi.org.tr': 'assets/link-icons/dildernegi.png',
      'millikutuphane.gov.tr': 'assets/link-icons/millikutuphane.png',
      'millikutuphane.org.tr': 'assets/link-icons/millikutuphane.png',
      'turkoloji.cu.edu.tr': 'assets/link-icons/turkoloji.png',
      'cu.edu.tr': 'assets/link-icons/turkoloji.png'
    };

    function getLinkFavicon(link) {
      if (link && link.icon && (link.icon.startsWith('assets/') || link.icon.startsWith('/') || link.icon.startsWith('data:') || link.icon.startsWith('http'))) {
        return safeImage(link.icon);
      }
      try {
        const host = new URL(link.url).hostname.toLowerCase().replace(/^www\./, '');
        for (const [domain, iconPath] of Object.entries(KNOWN_LINK_FAVICONS)) {
          if (host === domain || host.endsWith('.' + domain)) {
            return iconPath;
          }
        }
      } catch (e) {}
      return `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(link.url)}&sz=32`;
    }

    // ================= SINGLE SOURCE OF TRUTH: ACADEMIC STAFF & 4-YEAR CURRICULUM =================
    const STAFF_DATA = [
      // --- 1. BÖLÜM BAŞKANI & YARDIMCILARI + KADROLU ÖĞRETİM ÜYELERİ ---
      {
        id: 'asim-egemen-yilmaz',
        title: 'Prof. Dr.',
        name: 'Asım Egemen Yılmaz',
        role: 'Bölüm Başkanı',
        category: 'faculty',
        email: 'aeyilmaz@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1775',
        photo: 'assets/staff/asim-egemen-yilmaz.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/aeyilmaz',
        personalUrl: 'https://eee.ankara.edu.tr/doc-dr-a-egemen-yilmaz/',
        courses: ['EEE1001', 'EEE1002']
      },
      {
        id: 'sultan-can',
        title: 'Doç. Dr.',
        name: 'Sultan Can',
        role: 'Bölüm Başkan Yardımcısı',
        category: 'faculty',
        email: 'sultancan@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1777',
        photo: 'assets/staff/sultan-can.jpeg',
        avesisUrl: 'https://avesis.ankara.edu.tr/sultancan',
        personalUrl: 'https://eee.ankara.edu.tr/tr/dr-sultan-can/',
        courses: ['EEE2006', 'EEE3005']
      },
      {
        id: 'gokhan-soysal',
        title: 'Doç. Dr.',
        name: 'Gökhan Soysal',
        role: 'Bölüm Başkan Yardımcısı',
        category: 'faculty',
        email: 'soysal@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1807',
        photo: 'assets/staff/gokhan-soysal.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/100905',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-gokhan-soysal/',
        courses: ['EEE2008']
      },
      {
        id: 'murat-efe',
        title: 'Prof. Dr.',
        name: 'Murat Efe',
        role: '',
        category: 'faculty',
        email: 'efe@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1778',
        photo: 'assets/staff/murat-efe.jpeg',
        avesisUrl: 'https://avesis.ankara.edu.tr/efe',
        personalUrl: 'https://eee.ankara.edu.tr/doc-dr-murat-efe/',
        courses: ['EEE4001']
      },
      {
        id: 'murat-husnu-sazli',
        title: 'Prof. Dr.',
        name: 'Murat Hüsnü Sazlı',
        role: '',
        category: 'faculty',
        email: 'sazli@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1801',
        photo: 'assets/staff/murat-husnu-sazli.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/sazli',
        personalUrl: 'https://eee.ankara.edu.tr/prof-dr-murat-husnu-sazli/',
        courses: ['EEE3342']
      },
      {
        id: 'isa-navruz',
        title: 'Prof. Dr.',
        name: 'İsa Navruz',
        role: '',
        category: 'faculty',
        email: 'inavruz@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1779',
        photo: 'assets/staff/isa-navruz.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/inavruz',
        personalUrl: 'https://eee.ankara.edu.tr/doc-dr-isa-navruz/',
        courses: ['EEE2003', 'EEE2005', 'EEE4099']
      },
      {
        id: 'fikret-ari',
        title: 'Prof. Dr.',
        name: 'Fikret Arı',
        role: '',
        category: 'faculty',
        email: 'fari@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1803',
        photo: 'assets/staff/fikret-ari.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/fari',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-fikret-ari/',
        courses: ['EEE1004', 'EEE1006']
      },
      {
        id: 'hakki-alparslan-ilgin',
        title: 'Doç. Dr.',
        name: 'Hakkı Alparslan Ilgın',
        role: '',
        category: 'faculty',
        email: 'ilgin@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1802',
        photo: 'assets/staff/hakki-alparslan-ilgin.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/ilgin',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-h-alparslan-ilgin/',
        courses: ['EEE2002', 'EEE3009']
      },
      {
        id: 'okkes-tolga-altinoz',
        title: 'Doç. Dr.',
        name: 'Ö. Tolga Altınöz',
        role: '',
        category: 'faculty',
        email: 'taltinoz@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1805',
        photo: 'assets/staff/okkes-tolga-altinoz.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/taltinoz',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-okkes-tolga-altinoz/',
        courses: ['EEE3007', 'EEE3344']
      },
      {
        id: 'burak-ozbey',
        title: 'Doç. Dr.',
        name: 'Burak Özbey',
        role: '',
        category: 'faculty',
        email: 'ozbey@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1721',
        photo: 'assets/staff/burak-ozbey.png',
        avesisUrl: 'https://avesis.ankara.edu.tr/ozbey',
        personalUrl: '',
        courses: ['EEE2001', 'EEE2004']
      },
      {
        id: 'ahmet-akbulut',
        title: 'Doç. Dr.',
        name: 'Ahmet Akbulut',
        role: '',
        category: 'faculty',
        email: 'aakbulut@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1811',
        photo: 'assets/staff/ahmet-akbulut.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/aakbulut',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-ahmet-akbulut/',
        courses: ['EEE4002']
      },
      {
        id: 'aykut-kalaycioglu',
        title: 'Doç. Dr.',
        name: 'Aykut Kalaycıoğlu',
        role: '',
        category: 'faculty',
        email: 'kalaycioglu@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1806',
        photo: 'assets/staff/aykut-kalaycioglu.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/kalaycioglu',
        personalUrl: 'https://eee.ankara.edu.tr/kalaycioglu/',
        courses: ['EEE3342']
      },
      {
        id: 'selcuk-tascioglu',
        title: 'Doç. Dr.',
        name: 'Selçuk Taşcıoğlu',
        role: '',
        category: 'faculty',
        email: 'stasci@eng.ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1808',
        photo: 'assets/staff/selcuk-tascioglu.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/stasci',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-selcuk-tascioglu/',
        courses: ['OUL101', 'OUL102', 'EEE2008']
      },
      {
        id: 'ilyas-evrim-colak',
        title: 'Doç. Dr.',
        name: 'İlyas Evrim Çolak',
        role: '',
        category: 'faculty',
        email: 'ecolak@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1809',
        photo: 'assets/staff/ilyas-evrim-colak.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/ecolak',
        personalUrl: 'https://eee.ankara.edu.tr/yrd-doc-dr-evrim-colak/',
        courses: ['EEE2007', 'SCS301', 'PPL302']
      },
      {
        id: 'cansel-ficici',
        title: 'Dr. Öğr. Üyesi',
        name: 'Cansel Fıçıcı',
        role: '',
        category: 'faculty',
        email: 'ogretmenoglu@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1726',
        photo: 'assets/staff/cansel-ficici.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/ogretmenoglu',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-cansel-ficici/',
        courses: ['EEE3001', 'EEE3002', 'EEE3003', 'EEE3004']
      },
      {
        id: 'omer-aydin',
        title: 'Dr. Öğr. Üyesi',
        name: 'Ömer Aydın',
        role: '',
        category: 'faculty',
        email: 'omera@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1812',
        photo: 'assets/staff/omer-aydin.jpeg',
        avesisUrl: 'https://avesis.ankara.edu.tr/omera',
        personalUrl: 'https://eee.ankara.edu.tr/tr/dr-ogretim-uyesi-omer-aydin/',
        courses: ['EEE3007']
      },

      // --- 2. ARAŞTIRMA GÖREVLİLERİ ---
      {
        id: 'hacer-guler',
        title: 'Arş. Gör.',
        name: 'Hacer Güler',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'gulerh@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1723',
        photo: 'assets/staff/hacer-guler.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/gulerh',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-hacer-guler/',
        courses: ['EEE2004', 'EEE3003', 'EEE3004']
      },
      {
        id: 'gizem-eda-capkinoglu',
        title: 'Arş. Gör.',
        name: 'Gizem Eda Çapkınoğlu',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'gecapkinoglu@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1725',
        photo: 'assets/staff/gizem-eda-capkinoglu.png',
        avesisUrl: 'https://avesis.ankara.edu.tr/gecapkinoglu',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-gizem-eda-capkinoglu/',
        courses: ['EEE2003', 'EEE2005']
      },
      {
        id: 'muhammed-mert-ulupinar',
        title: 'Arş. Gör.',
        name: 'Muhammed Mert Ulupınar',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'mmulupinar@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1729',
        photo: 'assets/staff/muhammed-mert-ulupinar.png',
        avesisUrl: 'https://avesis.ankara.edu.tr/mmulupinar',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-muhammed-mert-ulupinar/',
        courses: ['EEE1006', 'EEE3004']
      },
      {
        id: 'yigit-parlak',
        title: 'Arş. Gör.',
        name: 'Yiğit Parlak',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'ygtparlak@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1727',
        photo: 'assets/staff/yigit-parlak.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/ygtparlak',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-yigit-parlak/',
        courses: ['EEE2006', 'EEE3005']
      },
      {
        id: 'tolga-karagoz',
        title: 'Arş. Gör.',
        name: 'Tolga Karagöz',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'tolgakaragoz@ankara.edu.tr',
        phone: '+90 312 600 01 00 / 1724',
        photo: 'assets/staff/tolga-karagoz.png',
        avesisUrl: 'https://avesis.ankara.edu.tr/tolgakaragoz',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-tolga-karagoz/',
        courses: ['EEE2001', 'EEE2004']
      },
      {
        id: 'alperen-senay',
        title: 'Arş. Gör.',
        name: 'Alperen Şenay',
        role: 'Araştırma Görevlisi',
        category: 'assistant',
        email: 'alperensenay@ankara.edu.tr',
        phone: '+90 312 600 01 00',
        photo: 'assets/staff/alperen-senay.jpeg',
        avesisUrl: 'https://avesis.ankara.edu.tr/alperensenay',
        personalUrl: 'https://eee.ankara.edu.tr/tr/arastirma-gorevlisi-alperen-senay/',
        courses: ['EEE1004', 'EEE1006']
      },

      // --- 3. YARI ZAMANLI / GÖREVLİ ÖĞRETİM ELEMANLARI & SERVİS DERSİ HOCALARI ---
      {
        id: 'osman-erogul',
        title: 'Prof. Dr.',
        name: 'Osman Eroğul',
        role: 'Yarı Zamanlı Öğretim Üyesi',
        category: 'parttime',
        email: 'osmanerogul1960@hotmail.com',
        phone: '',
        photo: 'assets/staff/osman-erogul.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'sedat-sunter',
        title: 'Prof. Dr.',
        name: 'Sedat Sünter',
        role: 'Yarı Zamanlı Öğretim Üyesi',
        category: 'parttime',
        email: 'sedat.sunter@atilim.edu.tr',
        phone: '',
        photo: 'assets/staff/sedat-sunter.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'ahmet-gungor-pakfiliz',
        title: 'Prof. Dr.',
        name: 'Ahmet Güngör Pakfiliz',
        role: 'Yarı Zamanlı Öğretim Üyesi',
        category: 'parttime',
        email: 'agpakfiliz@thk.edu.tr',
        phone: '',
        photo: 'assets/staff/ahmet-gungor-pakfiliz.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'halit-ergezer',
        title: 'Doç. Dr.',
        name: 'Halit Ergezer',
        role: 'Yarı Zamanlı Öğretim Üyesi',
        category: 'parttime',
        email: 'halitergezer@gmail.com',
        phone: '',
        photo: 'assets/staff/halit-ergezer.jpg',
        avesisUrl: 'https://eee.ankara.edu.tr/wp-content/uploads/sites/223/2016/10/resume_halitergezer.pdf',
        personalUrl: '',
        courses: []
      },
      {
        id: 'orkun-zorba',
        title: 'Dr.',
        name: 'H. Orkun Zorba',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'orkunzorba@gmail.com',
        phone: '',
        photo: 'assets/staff/orkun-zorba.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'tugrul-adiguzel',
        title: 'Dr.',
        name: 'Tuğrul Adıgüzel',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'adiguzel@ankara.edu.tr',
        phone: '',
        photo: 'assets/staff/tugrul-adiguzel.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'selda-taskin-serkan',
        title: 'Dr.',
        name: 'Selda Taşkın Serkan',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/selda-taskin-serkan.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'haluk-goksen',
        title: 'Dr.',
        name: 'Haluk Gökşen',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'goksenhaluk@gmail.com',
        phone: '',
        photo: 'assets/staff/haluk-goksen.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'melike-palsu-kurt',
        title: 'Dr.',
        name: 'Melike Palsü Kurt',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'melike.palsu@cbddo.gov.tr',
        phone: '',
        photo: 'assets/staff/melike-palsu-kurt.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'metehan-guzel',
        title: 'Dr.',
        name: 'Metehan Güzel',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'metehan.guzel@cbddo.gov.tr',
        phone: '',
        photo: 'assets/staff/metehan-guzel.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'kaya-yazgan',
        title: 'Y.L.',
        name: 'Kaya Yazgan',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'kayayazgan@hotmail.com',
        phone: '',
        photo: 'assets/staff/kaya-yazgan.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'alparslan-kuloglu',
        title: 'Y.L.',
        name: 'Alparslan Kuloğlu',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: 'alparslankuloglu@gmail.com',
        phone: '',
        photo: 'assets/staff/alparslan-kuloglu.jpg',
        avesisUrl: 'https://eee.ankara.edu.tr/wp-content/uploads/sites/223/2016/10/Alparslan-Kulo%C4%9Flu_CV_English.pdf',
        personalUrl: '',
        courses: []
      },
      {
        id: 'mumtaz-koray-bozkurt',
        title: 'Y.L.',
        name: 'Mümtaz Koray Bozkurt',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/foto-yok.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'utku-yargicoglu',
        title: 'Öğr. Gör.',
        name: 'Utku Yargıçoğlu',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/foto-yok.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'kaan-can-yilmaz',
        title: 'Öğr. Gör.',
        name: 'Kaan Can Yılmaz',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/foto-yok.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'abdulkadir-can',
        title: 'Öğr. Gör.',
        name: 'Abdülkadir Can',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/foto-yok.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'atilla-yenidogan',
        title: 'Öğr. Gör.',
        name: 'Atilla Yenidoğan',
        role: 'Yarı Zamanlı Öğretim Elemanı',
        category: 'parttime',
        email: '',
        phone: '',
        photo: 'assets/staff/foto-yok.jpg',
        avesisUrl: '',
        personalUrl: '',
        courses: []
      },
      {
        id: 'emre-bicer',
        title: 'Prof. Dr.',
        name: 'Emre Biçer',
        role: 'Servis Dersi Öğretim Üyesi (Kimya)',
        category: 'service',
        email: 'ebicer@ankara.edu.tr',
        phone: '',
        photo: '',
        avesisUrl: 'https://avesis.ankara.edu.tr/emreb',
        personalUrl: '',
        courses: ['CHM109']
      },
      {
        id: 'serhan-varma',
        title: 'Prof. Dr.',
        name: 'Serhan Varma',
        role: 'Servis Dersi Öğretim Üyesi (Matematik)',
        category: 'service',
        email: 'svarma@science.ankara.edu.tr',
        phone: '',
        photo: '',
        avesisUrl: 'https://avesis.ankara.edu.tr/svarma',
        personalUrl: '',
        courses: ['MTH0101', 'MTH0102']
      },
      {
        id: 'derya-kahveci',
        title: 'Dr. Öğr. Üyesi',
        name: 'Derya Kahveci',
        role: 'Servis Dersi Öğretim Üyesi (Matematik)',
        category: 'service',
        email: 'dkahveci@ankara.edu.tr',
        phone: '',
        photo: '',
        avesisUrl: 'https://avesis.ankara.edu.tr/dkahveci',
        personalUrl: '',
        courses: ['MTH103', 'MTH201']
      },
      {
        id: 'ahmet-karatay',
        title: 'Doç. Dr.',
        name: 'Ahmet Karatay',
        role: 'Servis Dersi Öğretim Üyesi (Fizik Müh.)',
        category: 'service',
        email: 'akaratay@eng.ankara.edu.tr',
        phone: '',
        photo: 'assets/staff/ahmet-karatay.jpg',
        avesisUrl: 'https://avesis.ankara.edu.tr/akaratay',
        personalUrl: '',
        courses: ['PHY0107', 'PHY0108']
      },
      {
        id: 'meltem-ayabakan-ipek',
        title: 'Öğr. Gör. Dr.',
        name: 'Meltem Ayabakan İpek',
        role: 'Servis Dersi Öğretim Elemanı (Türk Dili)',
        category: 'service',
        email: 'mayabakan88@gmail.com',
        phone: '',
        photo: '',
        avesisUrl: 'https://avesis.ankara.edu.tr/ayabakan',
        personalUrl: '',
        courses: ['TUR171', 'TUR174']
      },
      {
        id: ' sinan-kivanc-kaya',
        title: 'Dr. Öğr. Üyesi',
        name: 'Sinan Kıvanç Kaya',
        role: 'Servis Dersi Öğretim Üyesi (İş Sağlığı ve Güvenliği)',
        category: 'service',
        email: 'skkaya@ankara.edu.tr',
        phone: '',
        photo: '',
        avesisUrl: 'https://avesis.ankara.edu.tr/skkaya',
        personalUrl: '',
        courses: ['EEE4091']
      },
      {
        id: 'emine-elmas',
        title: 'Öğr. Gör.',
        name: 'Emine Elmas',
        role: 'Servis Dersi Öğretim Elemanı (İSG)',
        category: 'service',
        email: 'eelmas@ankara.edu.tr',
        phone: '',
        photo: '',
        avesisUrl: '',
        personalUrl: '',
        courses: ['EEE4092']
      }
    ].map(s => ({ ...s, id: s.id.trim() }));

    const STAFF_MAP = new Map(STAFF_DATA.map(s => [s.id, s]));

    // 4-Year Compulsory Curriculum (2025-2026 Müfredatı - Ana/Zorunlu Dersler)
    // Ankara University EEE undergraduate curriculum (2025–2026, linked by the department).
    const CURRICULUM_ELECTIVE_REQUIREMENTS = {
      2: { social: 2 },
      3: { outside: 3 },
      4: { technical: 5, outside: 3 },
      5: { outside: 3 },
      6: { technical: 8, outside: 3 },
      7: { technical: 20 },
      8: { technical: 25 }
    };
    const CURRICULUM_TECHNICAL_ELECTIVES = [
      [4, 'EEE2010', 'Embedded Systems', 'Gömülü Sistemler', 3, 5],
      [4, 'EEE2012', 'Object Oriented Programming', 'Nesne Yönelimli Programlama', 3, 5],
      [4, 'EEE2014', 'Engineering Economics', 'Mühendislik Ekonomisi', 2, 5],
      [4, 'EEE2016', 'Introduction to Data Science', 'Veri Bilimine Giriş', 2, 5],
      [4, 'EEE2018', 'Technical Drawing', 'Teknik Resim', 2, 5],
      [4, 'EEE2020', 'Presentation Skills', 'Sunum Becerileri', 2, 5],
      [4, 'EEE2022', 'Specialty Engineering Applications in System Development', 'Sistem Geliştirmede Uzmanlık Mühendisliği Uygulamaları', 2, 5],
      [4, 'COM2536', 'Fuzzy Logic', 'Bulanık Mantık', 3, 4],
      [6, 'EEE3328', 'Digital Signal Processing', 'Sayısal Sinyal İşleme', 3, 5],
      [6, 'EEE3006', 'Microwaves I', 'Mikrodalgalar I', 3, 5],
      [6, 'EEE3008', 'Microwave Laboratory I', 'Mikrodalga Laboratuvarı I', 1, 3],
      [6, 'EEE3010', 'Generation of Electrical Energy', 'Elektrik Enerjisi Üretimi', 3, 5],
      [6, 'EEE3012', 'Electromechanical Energy Conversion II', 'Elektromekanik Enerji Dönüşümü II', 3, 5],
      [6, 'EEE3014', 'Control Laboratory', 'Kontrol Laboratuvarı', 1, 3],
      [6, 'EEE3016', 'Communications Laboratory I', 'Haberleşme Laboratuvarı I', 1, 3],
      [7, 'EEE4003', 'Optoelectronics I', 'Optoelektronik I', 3, 5],
      [7, 'EEE4005', 'Optoelectronics Laboratory', 'Optoelektronik Laboratuvarı', 1, 3],
      [7, 'EEE4007', 'Modeling and Simulation', 'Modelleme ve Simülasyon', 3, 5],
      [7, 'EEE4009', 'Microwaves II', 'Mikrodalgalar II', 3, 5],
      [7, 'EEE4011', 'Microwave Laboratory II', 'Mikrodalga Laboratuvarı II', 1, 3],
      [7, 'EEE4013', 'Introduction to Biomedical Engineering', 'Biyomedikal Mühendisliğine Giriş', 3, 5],
      [7, 'EEE4015', 'Introduction to Internet of Things', 'Nesnelerin İnternetine Giriş', 3, 5],
      [7, 'EEE4017', 'Introduction to Estimation', 'Kestirim Teorisine Giriş', 3, 5],
      [7, 'EEE4409', 'Introduction to Machine Learning', 'Makine Öğrenmesine Giriş', 3, 5],
      [7, 'EEE4441', 'High Voltage Techniques', 'Yüksek Gerilim Teknikleri', 3, 5],
      [7, 'EEE4433', 'Computer Controlled Systems', 'Bilgisayar Kontrollü Sistemler', 3, 5],
      [7, 'EEE4445', 'Power Electronics', 'Güç Elektroniği', 3, 5],
      [7, 'EEE4447', 'Communication Theory II', 'Haberleşme Teorisi II', 3, 5],
      [7, 'EEE4019', 'Communications Laboratory II', 'Haberleşme Laboratuvarı II', 1, 3],
      [7, 'EEE4449', 'Modern Control Theory', 'Modern Kontrol Teorisi', 3, 5],
      [7, 'COM4513', 'Special Topics I', 'Özel Konular I', 3, 6],
      [7, 'COM3551', 'Artificial Intelligence', 'Yapay Zekâ', 3, 4],
      [8, 'EEE4004', 'Biomedical Systems', 'Biyomedikal Sistemler', 3, 5],
      [8, 'EEE4006', 'Illumination Techniques and Indoor Installation', 'Aydınlatma Teknikleri ve İç Tesisat', 3, 5],
      [8, 'EEE4008', 'Optoelectronics II', 'Optoelektronik II', 3, 5],
      [8, 'EEE4010', 'Systems Engineering', 'Sistem Mühendisliği', 3, 5],
      [8, 'EEE4012', 'Power Transmission Systems', 'Elektrik Enerjisi İletim Sistemleri', 3, 5],
      [8, 'EEE4014', 'Sensors and Transducers', 'Sensörler ve Dönüştürücüler', 3, 5],
      [8, 'EEE4016', 'Quality Management', 'Kalite Yönetimi', 3, 5],
      [8, 'EEE4018', 'Information System Architectures', 'Bilgi Sistemi Mimarileri', 3, 5],
      [8, 'EEE4020', 'Business Management', 'İşletme Yönetimi', 3, 5],
      [8, 'EEE4022', 'Numerical Methods', 'Sayısal Yöntemler', 3, 5],
      [8, 'EEE0418', 'Nonlinear Control', 'Doğrusal Olmayan Kontrol', 3, 5],
      [8, 'EEE424', 'Introduction to Power System Analysis', 'Güç Sistemleri Analizine Giriş', 3, 5],
      [8, 'EEE4422', 'Digital Communications', 'Sayısal Haberleşme', 3, 5],
      [8, 'EEE4444', 'Introduction to Antenna Design', 'Anten Tasarımına Giriş', 3, 5],
      [8, 'EEE4474', 'Digital Transformation in Industry', 'Endüstride Dijital Dönüşüm', 3, 5],
      [8, 'COM4510', 'Information Technology and Security Governance', 'Bilgi Teknolojisi ve Güvenlik Yönetişimi', 3, 6],
      [8, 'COM4514', 'Special Topics II', 'Özel Konular II', 3, 6],
      [8, 'COM4532', 'Blockchain Technology and Public Ledgers', 'Blok Zinciri Teknolojisi ve Açık Kayıt Defterleri', 3, 5],
    ];
    const CURRICULUM_TECHNICAL_ELECTIVE_CODES = new Set(CURRICULUM_TECHNICAL_ELECTIVES.map(([, code]) => code));

    const CURRICULUM_COURSES = [
      // ==================== 1. SINIF GÜZ (1. YARIYIL) ====================
      {
        code: 'EEE1001',
        year: 1,
        semester: 'guz',
        name: 'Introduction to Electrical & Electronics Engineering (Elektrik-Elektronik Mühendisliğine Giriş)',
        credits: '2 Kredi • 3 AKTS',
        icon: 'cpu',
        instructorIds: ['asim-egemen-yilmaz'],
        assistantIds: [],
        banner: 'bannerlar/elektrik%20elektronik.png',
        bannerPos: 'center 50%',
        bannerRatio: 832 / 1104,
        links: [
          { title: 'Bölüm Sayfası', url: 'https://eee.ankara.edu.tr', icon: 'assets/link-icons/eee-ankara.png' }
        ]
      },
      {
        code: 'CHM109',
        year: 1,
        semester: 'guz',
        name: 'General Chemistry (Genel Kimya)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'flask-conical',
        instructorIds: ['emre-bicer'],
        assistantIds: [],
        banner: 'bannerlar/kimya.jpg',
        bannerPos: 'center center',
        bannerRatio: 246 / 138,
        links: [
          { title: 'Periodic Table', url: 'https://ptable.com', icon: 'assets/link-icons/ptable.png' }
        ]
      },
      {
        code: 'MTH0101',
        year: 1,
        semester: 'guz',
        name: 'Calculus I (Matematik I)',
        credits: '4 Kredi • 7 AKTS',
        icon: 'sigma',
        instructorIds: ['serhan-varma'],
        assistantIds: [],
        banner: 'bannerlar/calculus.png',
        bannerPos: 'center 44%',
        bannerRatio: 1,
        links: [
          { title: 'WolframAlpha', url: 'https://www.wolframalpha.com', icon: 'assets/link-icons/wolframalpha.png' },
          { title: "Paul's Math Notes", url: 'https://tutorial.math.lamar.edu', icon: 'assets/link-icons/lamar.png' },
          { title: '3Blue1Brown Calculus', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr', icon: 'assets/link-icons/youtube.png' }
        ]
      },
      {
        code: 'MTH103',
        year: 1,
        semester: 'guz',
        name: 'Linear Algebra (Lineer Cebir)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'grid-3x3',
        instructorIds: ['derya-kahveci'],
        assistantIds: [],
        banner: 'bannerlar/lineer.jpg',
        bannerPos: 'center 35%',
        bannerRatio: 800 / 450,
        links: [
          { title: 'WolframAlpha', url: 'https://www.wolframalpha.com', icon: 'assets/link-icons/wolframalpha.png' },
          { title: '3Blue1Brown Linear Algebra', url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', icon: 'assets/link-icons/youtube.png' }
        ]
      },
      {
        code: 'PHY0107',
        year: 1,
        semester: 'guz',
        name: 'Physics I (Genel Fizik I)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'atom',
        instructorIds: ['ahmet-karatay'],
        assistantIds: [],
        banner: 'bannerlar/fizik.jpg',
        bannerPos: 'center 25%',
        bannerRatio: 1150 / 646,
        links: [
          { title: 'Phet Simülasyonları', url: 'https://phet.colorado.edu/tr/', icon: 'assets/link-icons/phet.png' }
        ]
      },
      {
        code: 'TUR171',
        year: 1,
        semester: 'guz',
        name: 'Turkish Language I (Türk Dili I)',
        credits: '2 Kredi • 2 AKTS',
        icon: 'book-type',
        instructorIds: ['meltem-ayabakan-ipek'],
        assistantIds: [],
        banner: 'bannerlar/tu%CC%88rkc%CC%A7e.jpg',
        bannerPos: 'center 22%',
        bannerRatio: 706 / 371,
        links: [
          { title: 'TDK Sözlük', url: 'https://sozluk.gov.tr', icon: 'assets/link-icons/tdk.png' },
          { title: 'TÜBA Terim', url: 'https://terim.tuba.gov.tr', icon: 'assets/link-icons/tuba.png' },
          { title: 'Dil Derneği', url: 'https://www.dildernegi.org.tr', icon: 'assets/link-icons/dildernegi.png' },
          { title: 'Milli Kütüphane', url: 'https://www.millikutuphane.gov.tr', icon: 'assets/link-icons/millikutuphane.png' },
          { title: 'ÇÜ Türkoloji', url: 'http://turkoloji.cu.edu.tr/', icon: 'assets/link-icons/turkoloji.png' }
        ]
      },
      {
        code: 'OUL101',
        year: 1,
        semester: 'guz',
        name: 'Orientation Programming to University Life (Üniversite Yaşamına Uyum)',
        credits: '0 Kredi • 0 AKTS',
        icon: 'graduation-cap',
        instructorIds: ['selcuk-tascioglu'],
        assistantIds: [],
        links: []
      },

      // ==================== 1. SINIF BAHAR (2. YARIYIL) ====================
      {
        code: 'EEE1002',
        year: 1,
        semester: 'bahar',
        name: 'Computer Programming (Bilgisayar Programlama)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'code-2',
        instructorIds: ['asim-egemen-yilmaz'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE1004',
        year: 1,
        semester: 'bahar',
        name: 'Digital Logic Design (Sayısal Mantık Tasarımı)',
        credits: '3 Kredi • 4 AKTS',
        icon: 'binary',
        instructorIds: ['fikret-ari'],
        assistantIds: ['alperen-senay'],
        links: []
      },
      {
        code: 'EEE1006',
        year: 1,
        semester: 'bahar',
        name: 'Digital Logic Design Lab. (Sayısal Mantık Tasarımı Lab.)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'microchip',
        instructorIds: ['fikret-ari'],
        assistantIds: ['alperen-senay', 'muhammed-mert-ulupinar'],
        links: []
      },
      {
        code: 'MTH0102',
        year: 1,
        semester: 'bahar',
        name: 'Calculus II (Matematik II)',
        credits: '4 Kredi • 7 AKTS',
        icon: 'sigma',
        instructorIds: ['serhan-varma'],
        assistantIds: [],
        links: []
      },
      {
        code: 'PHY0108',
        year: 1,
        semester: 'bahar',
        name: 'Physics II (Genel Fizik II)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'zap',
        instructorIds: ['ahmet-karatay'],
        assistantIds: [],
        links: []
      },
      {
        code: 'TUR174',
        year: 1,
        semester: 'bahar',
        name: 'Turkish Language II (Türk Dili II)',
        credits: '2 Kredi • 2 AKTS',
        icon: 'book-type',
        instructorIds: ['meltem-ayabakan-ipek'],
        assistantIds: [],
        links: []
      },
      {
        code: 'OUL102',
        year: 1,
        semester: 'bahar',
        name: 'Transition to University Life and Life Skills (Üniversite Yaşamına Uyum ve Yaşam Becerileri)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'compass',
        instructorIds: ['selcuk-tascioglu'],
        assistantIds: [],
        links: []
      },

      // ==================== 2. SINIF GÜZ (3. YARIYIL) ====================
      {
        code: 'EEE2001',
        year: 2,
        semester: 'guz',
        name: 'Circuit Analysis I (Devre Analizi I)',
        credits: '4 Kredi • 6 AKTS',
        icon: 'circuit-board',
        instructorIds: ['burak-ozbey'],
        assistantIds: ['tolga-karagoz'],
        links: []
      },
      {
        code: 'EEE2003',
        year: 2,
        semester: 'guz',
        name: 'Microprocessors (Mikroişlemciler)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'cpu',
        instructorIds: ['isa-navruz'],
        assistantIds: ['gizem-eda-capkinoglu'],
        links: []
      },
      {
        code: 'EEE2005',
        year: 2,
        semester: 'guz',
        name: 'Microprocessors Laboratory (Mikroişlemciler Laboratuvarı)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'activity',
        instructorIds: ['isa-navruz'],
        assistantIds: ['gizem-eda-capkinoglu'],
        links: []
      },
      {
        code: 'EEE2007',
        year: 2,
        semester: 'guz',
        name: 'Engineering Mathematics (Mühendislik Matematiği)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'bar-chart-3',
        instructorIds: ['ilyas-evrim-colak'],
        assistantIds: [],
        links: []
      },
      {
        code: 'MTH201',
        year: 2,
        semester: 'guz',
        name: 'Differential Equations (Diferansiyel Denklemler)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'function-square',
        instructorIds: ['derya-kahveci'],
        assistantIds: [],
        links: []
      },
      {
        code: 'HIS103',
        year: 2,
        semester: 'guz',
        name: 'Atatürk İlkeleri ve İnkılap Tarihi I',
        credits: '2 Kredi • 2 AKTS',
        icon: 'landmark',
        instructorIds: [],
        assistantIds: [],
        links: []
      },

      // ==================== 2. SINIF BAHAR (4. YARIYIL) ====================
      {
        code: 'EEE2002',
        year: 2,
        semester: 'bahar',
        name: 'Circuit Analysis II (Devre Analizi II)',
        credits: '4 Kredi • 6 AKTS',
        icon: 'circuit-board',
        instructorIds: ['hakki-alparslan-ilgin'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE2004',
        year: 2,
        semester: 'bahar',
        name: 'Circuit Analysis Laboratory (Devre Analizi Laboratuvarı)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'gauge',
        instructorIds: ['burak-ozbey'],
        assistantIds: ['hacer-guler', 'tolga-karagoz'],
        links: []
      },
      {
        code: 'EEE2006',
        year: 2,
        semester: 'bahar',
        name: 'Electromagnetic Theory (Elektromanyetik Teori)',
        credits: '4 Kredi • 6 AKTS',
        icon: 'radio-tower',
        instructorIds: ['sultan-can'],
        assistantIds: ['yigit-parlak'],
        links: []
      },
      {
        code: 'EEE2008',
        year: 2,
        semester: 'bahar',
        name: 'Probability and Random Variables (Olasılık ve Rastgele Değişkenler)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'audio-waveform',
        instructorIds: ['gokhan-soysal', 'selcuk-tascioglu'],
        assistantIds: [],
        links: []
      },
      {
        code: 'HIS104',
        year: 2,
        semester: 'bahar',
        name: 'Atatürk İlkeleri ve İnkılap Tarihi II',
        credits: '2 Kredi • 2 AKTS',
        icon: 'landmark',
        instructorIds: [],
        assistantIds: [],
        links: []
      },

      // ==================== 3. SINIF GÜZ (5. YARIYIL) ====================
      {
        code: 'EEE3001',
        year: 3,
        semester: 'guz',
        name: 'Electronics I (Elektronik I)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'cpu',
        instructorIds: ['cansel-ficici'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE3003',
        year: 3,
        semester: 'guz',
        name: 'Electronics Laboratory I (Elektronik Laboratuvarı I)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'activity',
        instructorIds: ['cansel-ficici'],
        assistantIds: ['hacer-guler'],
        links: []
      },
      {
        code: 'EEE3005',
        year: 3,
        semester: 'guz',
        name: 'Electromagnetic Waves (Elektromanyetik Dalgalar)',
        credits: '4 Kredi • 6 AKTS',
        icon: 'waves',
        instructorIds: ['sultan-can'],
        assistantIds: ['yigit-parlak'],
        links: []
      },
      {
        code: 'EEE3007',
        year: 3,
        semester: 'guz',
        name: 'Electromechanical Energy Conversion I (Elektromekanik Enerji Dönüşümü I)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'zap',
        instructorIds: ['okkes-tolga-altinoz', 'omer-aydin'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE3009',
        year: 3,
        semester: 'guz',
        name: 'Signals and Systems (Sinyaller ve Sistemler)',
        credits: '3 Kredi • 6 AKTS',
        icon: 'audio-waveform',
        instructorIds: ['hakki-alparslan-ilgin'],
        assistantIds: [],
        links: []
      },
      {
        code: 'SCS301',
        year: 3,
        semester: 'guz',
        name: 'Scientific, Cultural and Social Activities (Bilimsel, Kültürel ve Sosyal Etkinlikler)',
        credits: '0 Kredi • 3 AKTS',
        icon: 'scale',
        instructorIds: ['ilyas-evrim-colak'],
        assistantIds: [],
        links: []
      },

      // ==================== 3. SINIF BAHAR (6. YARIYIL) ====================
      {
        code: 'EEE3002',
        year: 3,
        semester: 'bahar',
        name: 'Electronics II (Elektronik II)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'cpu',
        instructorIds: ['cansel-ficici'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE3004',
        year: 3,
        semester: 'bahar',
        name: 'Electronics Laboratory II (Elektronik Laboratuvarı II)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'activity',
        instructorIds: ['cansel-ficici'],
        assistantIds: ['hacer-guler', 'muhammed-mert-ulupinar'],
        links: []
      },
      {
        code: 'EEE3342',
        year: 3,
        semester: 'bahar',
        name: 'Communication Theory I (Haberleşme Teorisi I)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'radio',
        instructorIds: ['murat-husnu-sazli', 'aykut-kalaycioglu'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE3344',
        year: 3,
        semester: 'bahar',
        name: 'Feedback Control Systems (Geri Beslemeli Kontrol Sistemleri)',
        credits: '3 Kredi • 5 AKTS',
        icon: 'sliders-horizontal',
        instructorIds: ['okkes-tolga-altinoz'],
        assistantIds: [],
        links: []
      },
      {
        code: 'PPL302',
        year: 3,
        semester: 'bahar',
        name: 'Progress to Professional Life (Mesleki Yaşama Geçiş)',
        credits: '1 Kredi • 2 AKTS',
        icon: 'shield-check',
        instructorIds: ['ilyas-evrim-colak'],
        assistantIds: [],
        links: []
      },

      // ==================== 4. SINIF GÜZ (7. YARIYIL) ====================
      {
        code: 'EEE4001',
        year: 4,
        semester: 'guz',
        name: 'Project I (Bitirme Projesi I)',
        credits: '3 Kredi • 4 AKTS',
        icon: 'FolderGit2',
        instructorIds: ['murat-efe'],
        assistantIds: [],
        links: [{ title: 'Zorunlu Seminer Katılımı (En Az 2)', url: 'https://eee.ankara.edu.tr/tr/2026/11/27/guncellenen-lisansustu-seminer-takvimi/', icon: 'calendar' }]
      },
      {
        code: 'EEE4091',
        year: 4,
        semester: 'guz',
        name: 'Occupational Health & Safety I (İş Sağlığı ve Güvenliği I)',
        credits: '1 Kredi • 1 AKTS',
        icon: 'hard-hat',
        instructorIds: ['sinan-kivanc-kaya'],
        assistantIds: [],
        links: []
      },
      {
        code: 'EEE4099',
        year: 4,
        semester: 'guz',
        name: 'Internship (Staj)',
        credits: '0 Kredi • 5 AKTS',
        icon: 'briefcase',
        instructorIds: ['isa-navruz'],
        assistantIds: [],
        links: []
      },

      // ==================== 4. SINIF BAHAR (8. YARIYIL) ====================
      {
        code: 'EEE4002',
        year: 4,
        semester: 'bahar',
        name: 'Project II (Bitirme Projesi II)',
        credits: '3 Kredi • 4 AKTS',
        icon: 'rocket',
        instructorIds: ['ahmet-akbulut'],
        assistantIds: [],
        links: [{ title: 'Zorunlu Seminer Katılımı (En Az 2)', url: 'https://eee.ankara.edu.tr/tr/2026/11/27/guncellenen-lisansustu-seminer-takvimi/', icon: 'calendar' }]
      },
      {
        code: 'EEE4092',
        year: 4,
        semester: 'bahar',
        name: 'Occupational Health & Safety II (İş Sağlığı ve Güvenliği II)',
        credits: '1 Kredi • 1 AKTS',
        icon: 'hard-hat',
        instructorIds: ['emine-elmas'],
        assistantIds: [],
        links: []
      },
      ...CURRICULUM_TECHNICAL_ELECTIVES.map(([semesterNumber, code, nameEn, nameTr, credits, ects]) => ({
        code,
        year: Math.ceil(semesterNumber / 2),
        semester: semesterNumber % 2 ? 'guz' : 'bahar',
        name: `${nameEn} (${nameTr})`,
        credits: `${credits} Kredi • ${ects} AKTS`,
        icon: 'book-open',
        instructorIds: [],
        assistantIds: [],
        links: []
      }))
    ];

    const COURSE_PAGE_PALETTE = {
      EEE1001: ['#e5513e', '#c23b27'],
      CHM109: ['#7fb69a', '#3f7d5f'],
      MTH0101: ['#7c9cd6', '#3d5fa0'],
      MTH103: ['#9a8fb5', '#6a5c8f'],
      PHY0107: ['#c9805a', '#a15a34'],
      TUR171: ['#c46a78', '#a8434f'],
      OUL101: ['#d9bf8c', '#a8842f'],
    };
    const springCourseAccents = new Map(CURRICULUM_COURSES
      .filter(course => course.semester === 'bahar' && !COURSE_PAGE_PALETTE[course.code])
      .map((course, index) => [course.code, Object.values(COURSE_PAGE_PALETTE)[index % Object.keys(COURSE_PAGE_PALETTE).length]]));

    const CURRICULUM_MAP = new Map(CURRICULUM_COURSES.map(c => [c.code, c]));

    // Build DEFAULT_COURSE_METADATA dynamically from single source of truth (CURRICULUM_COURSES + STAFF_DATA)
    const DEFAULT_COURSE_METADATA = {};
    CURRICULUM_COURSES.forEach(c => {
      const instructors = (c.instructorIds || []).map(id => STAFF_MAP.get(id)).filter(Boolean);
      const assistants = (c.assistantIds || []).map(id => STAFF_MAP.get(id)).filter(Boolean);
      const primaryInst = instructors[0] || null;
      DEFAULT_COURSE_METADATA[c.code] = {
        name: c.name,
        year: c.year,
        semester: c.semester,
        instructorIds: c.instructorIds || [],
        assistantIds: c.assistantIds || [],
        instructor: instructors.map(s => `${s.title} ${s.name}`).join(', '),
        assistantsText: assistants.map(s => `${s.title} ${s.name}`).join(', '),
        email: primaryInst?.email || '',
        avesisUrl: primaryInst?.avesisUrl || '',
        credits: c.credits,
        icon: (c.icon === 'FolderGit2' ? 'folder-kanban' : c.icon) || 'book-open',
        banner: c.banner || '',
        bannerPos: c.bannerPos || 'center center',
        bannerRatio: c.bannerRatio || (16 / 9),
        links: c.links ? [...c.links] : []
      };
    });

    const $ = (id) => document.getElementById(id);
    const DRIVE_PROXY = window.PORTAL_BACKEND.url + '/functions/v1/drive-proxy';
    const DRIVE_HEADERS = { apikey: window.PORTAL_BACKEND.key };
    const FOLDER_MIME = 'application/vnd.google-apps.folder';
    const SHORTCUT_MIME = 'application/vnd.google-apps.shortcut';
    const YT_REGEX = /(?:youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;

    let settings = {
      folder: CONFIG.FOLDER
    };

    let courseMetadata = {};
    Object.keys(DEFAULT_COURSE_METADATA).forEach(code => {
      const def = DEFAULT_COURSE_METADATA[code];
      if (!courseMetadata[code]) {
        courseMetadata[code] = { ...def, links: [...(def.links || [])] };
      } else {
        courseMetadata[code].name = courseMetadata[code].name || def.name;
        courseMetadata[code].year = def.year;
        courseMetadata[code].semester = def.semester;
        courseMetadata[code].instructorIds = def.instructorIds;
        courseMetadata[code].assistantIds = def.assistantIds;
        courseMetadata[code].instructor = def.instructor;
        courseMetadata[code].assistantsText = def.assistantsText;
        courseMetadata[code].email = def.email;
        courseMetadata[code].avesisUrl = def.avesisUrl;
        courseMetadata[code].credits = def.credits;
        courseMetadata[code].icon = def.icon;
        if (def.banner) {
          courseMetadata[code].banner = def.banner;
          courseMetadata[code].bannerPos = def.bannerPos;
          courseMetadata[code].bannerRatio = def.bannerRatio;
        }
        const existingLinksByUrl = new Map((courseMetadata[code].links || []).map(l => [(l.url || '').toLowerCase(), l]));
        (def.links || []).forEach(defLink => {
          const u = (defLink.url || '').toLowerCase();
          if (!existingLinksByUrl.has(u)) {
            if (!courseMetadata[code].links) courseMetadata[code].links = [];
            courseMetadata[code].links.push(defLink);
          } else {
            const existing = existingLinksByUrl.get(u);
            existing.title = defLink.title;
            existing.icon = defLink.icon;
          }
        });
      }
    });
    localStorage.setItem('anku_course_meta_v12', JSON.stringify(courseMetadata));

    let driveTree = null;
    let activeCourseId = null;
    let activeView = 'home'; // 'home' | 'course' | 'staff'
    let highlightedStaffId = null;
    let staffCategoryFilter = 'ALL'; // 'ALL' | 'faculty' | 'assistant' | 'parttime'
    let staffSearchQuery = '';
    let currentEditingCourseCode = null;

    // Sidebar 4-year & semester accordion state
    let expandedSidebarYears = new Set([1]);
    let expandedSidebarSemesters = new Set(['1-guz']);

    let tablePageIndex = 0;
    const tablePageSize = 10;
    let tableSearchQuery = '';
    let tableCourseFilter = 'ALL';
    let courseLocalSearch = '';

    // Calculus I (MTH0101) Interactive Study Mode State
    function isValidStudyTopic(topicId) {
      if (!topicId) return false;
      const data = typeof window !== 'undefined' ? (window.getCalculusStudyData ? window.getCalculusStudyData(currentLang) : window.CALCULUS_STUDY_DATA) : null;
      if (!data || !Array.isArray(data.weeks)) return true;
      const allTopics = data.weeks.flatMap(w => w.topics || []);
      return allTopics.some(t => t.id === topicId);
    }

    let activeCourseTab = 'materials'; // Courses open on materials; study is selected explicitly.

    let activeStudyTopicId = 'tangents-rates';
    try {
      const savedTopic = localStorage.getItem('anku_study_active_topic_id_v1');
      if (savedTopic && isValidStudyTopic(savedTopic)) {
        activeStudyTopicId = savedTopic;
      }
    } catch {}

    let activeStudySectionTab = 'theory'; // 'theory' | 'examples' | 'quiz'
    try {
      const savedSec = localStorage.getItem('anku_study_active_section_tab_v1');
      if (savedSec === 'theory' || savedSec === 'examples' || savedSec === 'quiz') {
        activeStudySectionTab = savedSec;
      }
    } catch {}

    function updateStudyLocationHash() {
      if (typeof history === 'undefined' || typeof location === 'undefined') return;
      if (activeView !== 'course') return;
      const node = getCourseNodeById(activeCourseId);
      const code = node ? node.name.toUpperCase().trim() : '';
      if (window.PORTAL_PRACTICE_QUESTIONS?.[code]?.length) {
        const targetHash = '#' + code + (activeCourseTab === 'practice' ? ':practice' : '');
        if (location.hash !== targetHash) {
          try { history.replaceState(null, '', targetHash); } catch {}
        }
      }
      if (code !== 'MTH0101') return;

      if (activeCourseTab === 'study') {
        const sectionPart = (activeStudySectionTab && activeStudySectionTab !== 'theory') ? `:${activeStudySectionTab}` : '';
        const targetHash = `#MTH0101:study:${activeStudyTopicId}${sectionPart}`;
        if (location.hash !== targetHash) {
          try {
            history.replaceState(null, '', targetHash);
          } catch {}
        }
      } else {
        if (location.hash.startsWith('#MTH0101:study') || location.hash.startsWith('#MTH0101:')) {
          try {
            history.replaceState(null, '', '#MTH0101');
          } catch {}
        }
      }
    }

    let isStudyNavCollapsed = false;
    try {
      const savedCollapsed = localStorage.getItem('anku_study_nav_collapsed_v1');
      if (savedCollapsed !== null) isStudyNavCollapsed = (savedCollapsed === 'true');
    } catch {}
    let openStudyExamples = new Set();
    let openStudyHints = new Set();
    let viewedStudyExamples = new Set();
    try {
      const savedViewed = localStorage.getItem('anku_study_viewed_examples_v1');
      if (savedViewed) viewedStudyExamples = new Set(JSON.parse(savedViewed));
    } catch {}
    let studyScrollProgress = {};
    try {
      const savedScroll = localStorage.getItem('anku_study_scroll_v1');
      if (savedScroll) studyScrollProgress = JSON.parse(savedScroll);
    } catch {}
    let studyQuizAnswers = {};
    try {
      const savedAnswers = localStorage.getItem('anku_study_quiz_answers_v1');
      if (savedAnswers) studyQuizAnswers = JSON.parse(savedAnswers);
    } catch {}

    function saveStudyActivityState() {
      try {
        localStorage.setItem('anku_study_scroll_v1', JSON.stringify(studyScrollProgress));
        localStorage.setItem('anku_study_viewed_examples_v1', JSON.stringify(Array.from(viewedStudyExamples)));
        localStorage.setItem('anku_study_quiz_answers_v1', JSON.stringify(studyQuizAnswers));
      } catch {}
    }

    function getTopicProgress(topic) {
      if (!topic) return 0;
      const scrollRatio = Math.min(1, Math.max(0, studyScrollProgress[topic.id] || 0));
      const totalEx = (topic.examples || []).length;
      let viewedCount = 0;
      if (totalEx > 0) {
        viewedCount = topic.examples.filter(ex => viewedStudyExamples.has(ex.id)).length;
      }
      const examplesRatio = totalEx > 0 ? (viewedCount / totalEx) : 1;
      const hasQuiz = typeof studyQuizAnswers[topic.id] === 'number';
      const quizRatio = hasQuiz ? 1 : 0;
      
      const score = (scrollRatio * 0.35) + (examplesRatio * 0.40) + (quizRatio * 0.25);
      return Math.min(1, Math.max(0, score));
    }

    function isTopicCompleted(topic) {
      return getTopicProgress(topic) >= 0.8;
    }

    function calculateCourseProgress(data) {
      if (!data || !Array.isArray(data.weeks)) return 0;
      const allTopics = data.weeks.flatMap(w => w.topics || []);
      if (allTopics.length === 0) return 0;
      const total = allTopics.reduce((acc, t) => acc + getTopicProgress(t), 0);
      return Math.min(100, Math.round((total / allTopics.length) * 100));
    }

    function attachStudyScrollTracker() {
      if (typeof window === 'undefined') return;
      if (window._studyScrollAttached) return;
      window._studyScrollAttached = true;

      let ticking = false;
      window.addEventListener('scroll', () => {
        if (activeCourseTab !== 'study' || !activeStudyTopicId) return;
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateStudyScroll();
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }

    function updateStudyScroll() {
      const contentEl = $('studyTopicContentTop');
      if (!contentEl) return;
      const rect = contentEl.getBoundingClientRect();
      const windowH = window.innerHeight || 800;
      const contentH = contentEl.offsetHeight;
      if (contentH <= 0) return;

      const scrolledPx = Math.max(0, windowH - rect.top);
      const ratio = Math.min(1, Math.max(0, scrolledPx / contentH));

      const currentRatio = studyScrollProgress[activeStudyTopicId] || 0;
      if (ratio > currentRatio + 0.04 || (ratio >= 0.88 && currentRatio < 1)) {
        studyScrollProgress[activeStudyTopicId] = ratio >= 0.88 ? 1 : Math.round(ratio * 100) / 100;
        saveStudyActivityState();
        refreshStudyProgressUI();
      }
    }

    function refreshStudyProgressUI() {
      const data = typeof window !== 'undefined' ? (window.getCalculusStudyData ? window.getCalculusStudyData(currentLang) : window.CALCULUS_STUDY_DATA) : null;
      if (!data) return;
      const progressPercent = calculateCourseProgress(data);
      const allTopics = data.weeks.flatMap(w => w.topics || []);
      const completedCount = allTopics.filter(t => isTopicCompleted(t)).length;

      const bar = $('studyProgressBar');
      if (bar) bar.style.width = `${progressPercent}%`;

      const label = $('studyProgressText');
      if (label) label.textContent = `${completedCount}/${allTopics.length} (%${progressPercent})`;

      const railBadge = $('studyCollapsedProgressBadge');
      if (railBadge) railBadge.textContent = `%${progressPercent}`;
    }

    function scrollToStudyTopicHeader() {
      if (typeof window === 'undefined') return;
      window.requestAnimationFrame(() => {
        const headerCard = $('studyTopicHeaderCard') || $('studyTopicContentTop');
        if (!headerCard) return;
        const isMobile = typeof window.innerWidth === 'number' ? window.innerWidth < 768 : false;
        const stickyOffset = isMobile ? 120 : 80;
        const rect = headerCard.getBoundingClientRect ? headerCard.getBoundingClientRect() : null;
        if (rect && typeof window.scrollTo === 'function') {
          const currentY = window.scrollY || window.pageYOffset || 0;
          const targetY = currentY + rect.top - stickyOffset;
          window.scrollTo({
            top: Math.max(0, Math.round(targetY)),
            behavior: 'smooth'
          });
        } else if (typeof headerCard.scrollIntoView === 'function') {
          headerCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }

    function ensureStudyDisplayStyle(text) {
      if (!text) return '';
      return String(text).replace(/\$([^\$]+)\$/g, (match, inner) => {
        const trimmed = inner.trim();
        if (trimmed.startsWith('\\displaystyle')) return match;
        if (trimmed.includes('\\frac') || trimmed.includes('\\lim') || trimmed.includes('\\cases') || trimmed.includes('\\int') || trimmed.includes('\\sum')) {
          return `$\\displaystyle ${trimmed}$`;
        }
        return match;
      });
    }

    function triggerMathRendering(container) {
      if (typeof window !== 'undefined' && typeof window.renderMathInElement === 'function') {
        const target = container || $('courseMaterialsContainer') || document.body;
        try {
          window.renderMathInElement(target, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (e) {
          console.warn('Math rendering error:', e);
        }
      }
    }

    const jsArg = PortalSecurity.argument;
    const safeLink = PortalSecurity.url;
    const safeImage = PortalSecurity.image;
    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function parseFolderId(input) {
      if (!input) return '';
      const m = input.match(/folders\/([\w-]+)/) || input.match(/[?&]id=([\w-]+)/);
      return m ? m[1] : input.trim();
    }

    function realMime(node) {
      return node.mimeType === SHORTCUT_MIME ? (node.shortcutDetails?.targetMimeType || '') : node.mimeType;
    }
    function realId(node) {
      return node.mimeType === SHORTCUT_MIME ? (node.shortcutDetails?.targetId || node.id) : node.id;
    }

    function extractYouTubeId(text) {
      const m = String(text || '').match(YT_REGEX);
      return m ? m[1] : null;
    }

    function getFileKind(node) {
      const mime = realMime(node);
      const name = node.name.toLowerCase();
      if (extractYouTubeId(node.name) || extractYouTubeId(node.description)) return 'youtube';
      if (mime === FOLDER_MIME) return 'folder';
      if (mime === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
      if (mime.includes('presentation') || /\.(pptx?|odp)$/.test(name)) return 'slide';
      if (mime.includes('document') || mime.includes('msword') || /\.(docx?|odt|rtf)$/.test(name)) return 'word';
      if (mime.includes('spreadsheet') || /\.(xlsx?|csv)$/.test(name)) return 'sheet';
      if (mime.startsWith('video/')) return 'video';
      if (mime.startsWith('image/')) return 'image';
      if (/\.(url|webloc|txt)$/.test(name) || mime === 'text/plain') return 'link';
      return 'file';
    }

    const KIND_CONFIG = {
      pdf: { icon: 'file-text', badge: 'PDF' },
      slide: { icon: 'presentation', get badge() { return trEn('Slayt', 'Slide'); } },
      word: { icon: 'file-type', badge: 'Word' },
      sheet: { icon: 'table', get badge() { return trEn('Tablo', 'Sheet'); } },
      youtube: { icon: 'youtube', badge: 'YouTube' },
      video: { icon: 'film', badge: 'Video' },
      image: { icon: 'image', get badge() { return trEn('Görsel', 'Image'); } },
      link: { icon: 'link', badge: 'Link' },
      file: { icon: 'file', get badge() { return trEn('Dosya', 'File'); } }
    };

    function formatFileSize(bytes) {
      if (!bytes || isNaN(bytes)) return '—';
      const b = Number(bytes);
      if (b <= 0) return '—';
      if (b < 1024) return b + ' B';
      if (b < 1024 * 1024) return (b / 1024).toFixed(0) + ' KB';
      return (b / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function getPreviewUrl(node) {
      const id = realId(node);
      const mime = realMime(node);
      if (mime === 'application/vnd.google-apps.document') return `https://docs.google.com/document/d/${id}/preview`;
      if (mime === 'application/vnd.google-apps.presentation') return `https://docs.google.com/presentation/d/${id}/embed?start=false&loop=false`;
      if (mime === 'application/vnd.google-apps.spreadsheet') return `https://docs.google.com/spreadsheets/d/${id}/preview`;
      return `https://drive.google.com/file/d/${id}/preview`;
    }

    function countFilesInFolder(nodes) {
      return (nodes || []).reduce((n, x) => {
        if (x.name.toLowerCase().startsWith('info.') || x.name.toLowerCase().startsWith('bilgi.')) return n;
        return n + (x.children ? countFilesInFolder(x.children) : (realMime(x) === FOLDER_MIME ? 0 : 1));
      }, 0);
    }

    function collectAllFiles(nodes, courseCode = '', folderPath = '') {
      let list = [];
      (nodes || []).forEach(node => {
        if (/^(info|bilgi)\.(txt|json)$/i.test(node.name)) return;
        if (realMime(node) === FOLDER_MIME) {
          const nextCourse = courseCode || node.name.toUpperCase().trim();
          const nextPath = courseCode ? (folderPath ? `${folderPath} / ${node.name}` : node.name) : '—';
          if (node.children) {
            list = list.concat(collectAllFiles(node.children, nextCourse, nextPath));
          }
        } else {
          list.push({
            node,
            courseCode: courseCode || 'GENEL',
            folderPath: folderPath || '—'
          });
        }
      });
      return list;
    }

    // ================= DRIVE API CALLS =================
    async function buildDriveTree() {
      const response = await fetch(DRIVE_PROXY + '?mode=tree', { headers: DRIVE_HEADERS });
      const data = await response.json();
      if (!response.ok || !Array.isArray(data.tree)) {
        throw new Error(data.error || 'Drive materyalleri yüklenemedi.');
      }
      return PortalSecurity.tree(data.tree);
    }

    // ================= LOADING STATE & DYNAMIC META =================
    function renderLoadingSkeleton() {
      const container = $('courseHubView');
      if (!container) return;
      $('mainContainer')?.setAttribute('aria-busy', 'true');
      $('mainLoader')?.classList.remove('hidden');
      container.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 opacity-60 pointer-events-none">
          ${Array.from({ length: 6 }).map(() => `
            <div class="admincn-card p-5 space-y-4 animate-pulse">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <div class="size-9 rounded-sm bg-muted"></div>
                  <div class="space-y-1.5">
                    <div class="h-3.5 w-16 rounded bg-muted"></div>
                    <div class="h-2.5 w-20 rounded bg-muted"></div>
                  </div>
                </div>
                <div class="h-5 w-14 rounded-sm bg-muted"></div>
              </div>
              <div class="space-y-1.5">
                <div class="h-4 w-3/4 rounded bg-muted"></div>
                <div class="h-3 w-1/2 rounded bg-muted"></div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    function updatePageMeta(courseCode = null, meta = null) {
      const defaultTitle = trEn('ANKU EEE — Elektrik-Elektronik Mühendisliği Ders Portalı', 'ANKU EEE — Electrical & Electronics Engineering Course Portal');
      const defaultDesc = trEn('Ankara Üniversitesi Elektrik-Elektronik Mühendisliği (ANKU EEE) ders materyalleri, ders notları, slaytlar ve kaynak arşivi.', 'Ankara University Electrical & Electronics Engineering (ANKU EEE) course materials, lecture notes, slides and resource archive.');

      const title = courseCode && meta
        ? `${courseCode} • ${formatCourseDisplayName(courseCode, meta.name)} — ANKU EEE ${trEn('Ders Portalı', 'Course Portal')}`
        : defaultTitle;
      const desc = courseCode && meta
        ? `${courseCode} ${formatCourseDisplayName(courseCode, meta.name)}${meta.instructor ? ' (' + meta.instructor + ')' : ''} ${trEn('ders materyalleri ve kaynak arşivi.', 'course materials and resource archive.')}`
        : defaultDesc;

      document.title = title;
      if ($('metaDescription')) $('metaDescription').setAttribute('content', desc);
      if ($('ogTitle')) $('ogTitle').setAttribute('content', title);
      if ($('ogDescription')) $('ogDescription').setAttribute('content', desc);
      if ($('twitterTitle')) $('twitterTitle').setAttribute('content', title);
      if ($('twitterDescription')) $('twitterDescription').setAttribute('content', desc);

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'page_view', {
          page_title: title,
          page_path: courseCode ? `${location.pathname}#${courseCode}` : location.pathname
        });
      }
    }

    // ================= LOAD DRIVE & INITIALIZE =================
    async function loadDriveData() {
      const folderId = parseFolderId(settings.folder);
      const driveUrl = folderId ? `https://drive.google.com/drive/folders/${folderId}` : 'https://drive.google.com';
      const hDrive = $('headerDriveBtn');
      if (hDrive) hDrive.href = driveUrl;
      const sDrive = $('sidebarDriveLink');
      if (sDrive) sDrive.href = driveUrl;

      if (!folderId) {
        $('statusText').textContent = trEn('Hata', 'Error');
        $('statusDot').className = 'size-2 shrink-0 rounded-full bg-rose-500';
        return;
      }

      const cache = PortalSecurity.stored('anku_tree_cache_v3');
      if (cache && cache.folderId === folderId && !driveTree) {
        driveTree = PortalSecurity.tree(cache.tree);
        onTreeReady();
      } else if (!driveTree) {
        renderLoadingSkeleton();
      }

      $('statusText').textContent = trEn('Yükleniyor', 'Loading');
      $('statusDot').className = 'size-2 shrink-0 rounded-full bg-amber-500 animate-pulse';
      $('refreshBtn').querySelector('svg')?.classList.add('animate-spin');

      try {
        driveTree = await buildDriveTree(folderId);
        localStorage.setItem('anku_tree_cache_v3', JSON.stringify({ folderId, tree: driveTree, time: Date.now() }));
        onTreeReady();

        const totalFiles = countFilesInFolder(driveTree);
        $('statusText').textContent = 'Drive';
        $('statusDot').className = 'size-2 shrink-0 rounded-full bg-emerald-500';
        $('totalFilesBadge').textContent = `${totalFiles} ${trEn('dosya', 'files')}`;
      } catch (err) {
        $('statusText').textContent = trEn('Hata', 'Error');
        $('statusDot').className = 'size-2 shrink-0 rounded-full bg-rose-500';
        $('mainLoader')?.classList.add('hidden');
        $('mainContainer')?.setAttribute('aria-busy', 'false');
      } finally {
        $('refreshBtn').querySelector('svg')?.classList.remove('animate-spin');
      }
    }

    function getCourseNodeByCode(code) {
      if (!code) return null;
      const upper = code.toUpperCase().trim();
      const realNode = (driveTree || []).find(n => realMime(n) === FOLDER_MIME && n.name.toUpperCase().trim() === upper);
      if (realNode) return realNode;
      if (CURRICULUM_MAP.has(upper) || courseMetadata[upper]) {
        return {
          id: `virtual-${upper}`,
          name: upper,
          mimeType: FOLDER_MIME,
          children: [],
          isVirtual: true
        };
      }
      return null;
    }

    function getCourseNodeById(courseId) {
      if (!courseId) return null;
      const realNode = (driveTree || []).find(n => n.id === courseId);
      if (realNode) return realNode;
      if (String(courseId).startsWith('virtual-')) {
        const code = String(courseId).replace(/^virtual-/, '').toUpperCase().trim();
        return getCourseNodeByCode(code);
      }
      return null;
    }

    function getAllCourseNodes() {
      const seen = new Set();
      const list = [];
      CURRICULUM_COURSES.forEach(c => {
        const node = getCourseNodeByCode(c.code);
        if (node) {
          seen.add(c.code);
          list.push(node);
        }
      });
      (driveTree || []).forEach(n => {
        if (realMime(n) === FOLDER_MIME) {
          const code = n.name.toUpperCase().trim();
          if (!seen.has(code)) {
            seen.add(code);
            list.push(n);
          }
        }
      });
      return list;
    }

    function onTreeReady() {
      window.portalApplyDrive?.();
      $('mainLoader')?.classList.add('hidden');
      $('mainContainer')?.setAttribute('aria-busy', 'false');
      syncCourseFromHash();
      renderSidebarCourses();

      const totalFiles = countFilesInFolder(driveTree);
      $('totalFilesBadge').textContent = `${totalFiles} ${trEn('dosya', 'files')}`;

      if (activeView === 'staff') {
        renderStaffHub(highlightedStaffId);
      } else if (activeCourseId) {
        renderCourseHub(activeCourseId);
      } else {
        renderWelcomeHub();
      }
    }

    function updateHeaderBreadcrumb(courseCode = null, courseTitle = null) {
      const bc = $('headerBreadcrumb');
      if (!bc) return;

      if (activeView === 'staff') {
        bc.innerHTML = `
          <li class="inline-flex items-center gap-1.5">
            <button data-portal-click="goHome" data-portal-click-args="[]" class="hover:text-foreground transition">${trEn('Ana Sayfa', 'Home')}</button>
          </li>
          <li><i data-lucide="chevron-right" class="size-3.5"></i></li>
          <li class="text-foreground font-medium truncate">${trEn('Öğretim Görevlileri', 'Academic Staff')}</li>
        `;
      } else if (!courseCode) {
        bc.innerHTML = `<li class="text-foreground font-medium truncate">${trEn('Tüm Dersler', 'All Courses')}</li>`;
      } else {
        const curr = CURRICULUM_MAP.get(courseCode);
        const yearSemBadge = curr ? `${formatClassOrdinal(curr.year)} ${formatSemesterLabel(curr.semester)}` : '';
        bc.innerHTML = `
          <li class="inline-flex items-center gap-1.5">
            <button data-portal-click="goHome" data-portal-click-args="[]" class="hover:text-foreground transition">${trEn('Dersler', 'Courses')}</button>
          </li>
          ${yearSemBadge ? `
            <li><i data-lucide="chevron-right" class="size-3.5"></i></li>
            <li class="text-muted-foreground hidden xl:inline">${esc(yearSemBadge)}</li>
          ` : ''}
          <li><i data-lucide="chevron-right" class="size-3.5"></i></li>
          <li class="text-foreground font-medium truncate">${esc(courseCode)}${courseTitle ? ' • ' + esc(formatCourseDisplayName(courseCode, courseTitle)) : ''}</li>
        `;
      }
      lucide.createIcons();
    }

    // ================= RENDER LEFT SIDEBAR (STAFF + ALL COURSES + 4-YEAR / SEMESTER TREE) =================
    window.toggleSidebarYear = function(year) {
      const wrapper = $('sidebarWrapper');
      if (wrapper && wrapper.getAttribute('data-state') === 'collapsed' && window.innerWidth >= 768) {
        wrapper.setAttribute('data-state', 'expanded');
      }
      if (expandedSidebarYears.has(year)) {
        expandedSidebarYears.delete(year);
      } else {
        expandedSidebarYears.add(year);
      }
      renderSidebarCourses();
    };

    window.toggleSidebarSemester = function(year, sem) {
      const key = `${year}-${sem}`;
      if (expandedSidebarSemesters.has(key)) {
        expandedSidebarSemesters.delete(key);
      } else {
        expandedSidebarSemesters.add(key);
      }
      renderSidebarCourses();
    };

    const SHORT_SIDEBAR_COURSE_LABELS = {
      // 1. Sınıf Güz
      'EEE1001': "EEM'e Giriş",
      'CHM109': 'Genel Kimya',
      'MTH0101': 'Matematik I',
      'MTH103': 'Lineer Cebir',
      'PHY0107': 'Fizik I',
      'TUR171': 'Türk Dili I',
      'OUL101': 'Üniv. Yaşamına Uyum',
      // 1. Sınıf Bahar
      'EEE1002': 'Programlama',
      'EEE1004': 'Sayısal Mantık',
      'EEE1006': 'Sayısal Lab.',
      'MTH0102': 'Matematik II',
      'PHY0108': 'Fizik II',
      'TUR174': 'Türk Dili II',
      'OUL102': 'Yaşam Becerileri',
      // 2. Sınıf Güz
      'EEE2001': 'Devre Analizi I',
      'EEE2003': 'Mikroişlemciler',
      'EEE2005': 'Mikroişlemci Lab.',
      'EEE2007': 'Mühendislik Mat.',
      'MTH201': 'Dif. Denklemler',
      'HIS103': 'İnkılap I',
      // 2. Sınıf Bahar
      'EEE2002': 'Devre Analizi II',
      'EEE2004': 'Devre Analizi Lab.',
      'EEE2006': 'Elektromanyetik',
      'EEE2008': 'Olasılık',
      'HIS104': 'İnkılap II',
      // 3. Sınıf Güz
      'EEE3001': 'Elektronik I',
      'EEE3003': 'Elektronik Lab. I',
      'EEE3005': 'Elektromanyetik Dalga',
      'EEE3007': 'Enerji Dönüşümü I',
      'EEE3009': 'Sinyaller ve Sistemler',
      'SCS301': 'Bilimsel ve Sosyal Etk.',
      // 3. Sınıf Bahar
      'EEE3002': 'Elektronik II',
      'EEE3004': 'Elektronik Lab. II',
      'EEE3342': 'Haberleşme Teorisi I',
      'EEE3344': 'Geri Beslemeli Kontrol',
      'PPL302': 'Mesleki Yaşama Geçiş',
      // 4. Sınıf Güz
      'EEE4001': 'Bitirme Projesi I',
      'EEE4091': 'İSG I',
      'EEE4099': 'Staj',
      // 4. Sınıf Bahar
      'EEE4002': 'Bitirme Projesi II',
      'EEE4092': 'İSG II'
    };

    function renderSidebarCourses() {
      const dashContainer = $('sidebarDashboardNav');
      const container = $('courseListNav');
      if (!dashContainer || !container) return;

      const isStaffActive = (activeView === 'staff');

      dashContainer.innerHTML = `
        <li>
          <button
            data-portal-click="goToStaffPage" data-portal-click-args="[]"
            title="${trEn('Öğretim Görevlileri', 'Academic Staff')}"
            class="sidebar-nav-btn flex h-8 w-full items-center justify-between gap-2 rounded-md px-2 text-sm transition ${
              isStaffActive
                ? 'bg-primary-soft text-foreground font-medium'
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }"
          >
            <div class="flex items-center gap-2 min-w-0">
              <i data-lucide="users" class="size-4 shrink-0 ${isStaffActive ? 'text-foreground' : 'text-muted-foreground'}"></i>
              <span class="sidebar-hide-collapsed truncate">${trEn('Öğretim Görevlileri', 'Academic Staff')}</span>
            </div>
            <span class="sidebar-hide-collapsed rounded-full bg-primary-soft px-1.5 text-[10px] font-medium tabular-nums text-muted-foreground shrink-0">
              ${STAFF_DATA.length}
            </span>
          </button>
        </li>
      `;

      const activeCode = activeCourseId ? getCourseCodeById(activeCourseId) : null;

      const years = [1, 2, 3, 4];
      container.innerHTML = years.map(yr => {
        const isYearExpanded = expandedSidebarYears.has(yr);
        const yearCourses = CURRICULUM_COURSES.filter(c => c.year === yr);
        const hasActiveInYear = yearCourses.some(c => c.code === activeCode);

        const semesters = [
          { key: 'guz', label: formatSemesterLabel('guz', true), semNum: (yr - 1) * 2 + 1, icon: 'leaf' },
          { key: 'bahar', label: formatSemesterLabel('bahar', true), semNum: (yr - 1) * 2 + 2, icon: 'sun' }
        ];

        const semestersHtml = semesters.map(sem => {
          const semKey = `${yr}-${sem.key}`;
          const isSemExpanded = expandedSidebarSemesters.has(semKey);
          const semCourses = yearCourses.filter(c => c.semester === sem.key);
          const hasActiveInSem = semCourses.some(c => c.code === activeCode);

          const isTechnical = c => CURRICULUM_TECHNICAL_ELECTIVE_CODES.has(c.code);
          const requiredCourses = semCourses.filter(c => !isTechnical(c));
          const technicalElectives = semCourses.filter(isTechnical);
          const hasActiveElective = technicalElectives.some(c => c.code === activeCode);
          const requirements = CURRICULUM_ELECTIVE_REQUIREMENTS[sem.semNum] || {};

          const renderCourseLinks = courses => courses.map(c => {
            const isSelected = (activeView === 'course' && activeCode === c.code);
            const meta = courseMetadata[c.code] || { name: c.name, icon: c.icon || 'book-open' };
            const iconName = meta.icon || 'book-open';
            const shortLabel = formatCourseShortLabel(c.code, meta.shortName || SHORT_SIDEBAR_COURSE_LABELS[c.code]);

            return `
              <li>
                <button
                  data-portal-click="selectCourseByCode" data-portal-click-args="[${jsArg(c.code)}]"
                  title="${esc(c.code)} — ${esc(formatCourseDisplayName(c.code, meta.name))}"
                  class="sidebar-course-btn ${isSelected ? 'is-active' : ''} flex h-7 w-full items-center gap-1.5 rounded-md px-1.5 text-xs transition ${
                    isSelected
                      ? 'bg-primary-soft text-foreground font-semibold'
                      : 'text-sidebar-foreground/90 hover:bg-sidebar-accent hover:text-foreground'
                  }"
                >
                  <i data-lucide="${esc(PortalSecurity.icon(iconName))}" class="size-3.5 shrink-0 ${isSelected ? 'text-foreground' : 'text-muted-foreground'}"></i>
                  <span class="font-mono text-xs font-medium shrink-0">${esc(c.code)}</span>
                  <span class="sidebar-course-label text-[11px] font-normal whitespace-nowrap">${esc(shortLabel)}</span>
                </button>
              </li>
            `;
          }).join('');
          const creditsUnit = trEn('AKTS', 'ECTS');
          const otherRequirements = [
            requirements.social && `${trEn('Genel sosyal seçmeli', 'General social elective')}: ${requirements.social} ${creditsUnit}`,
            requirements.outside && `${trEn('Üniversite alan dışı seçmeli', 'University out-of-field elective')}: ${requirements.outside} ${creditsUnit}`
          ].filter(Boolean);

          return `
            <li class="space-y-0.5">
              <button
                type="button"
                data-portal-click="toggleSidebarSemester" data-portal-click-args="[${yr}, ${jsArg(sem.key)}]"
                class="flex h-7 w-full items-center justify-between gap-2 rounded-md px-1.5 text-xs font-medium transition ${
                  hasActiveInSem
                    ? 'text-foreground bg-sidebar-accent/60'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }"
              >
                <div class="flex items-center gap-1.5 min-w-0">
                  <i data-lucide="chevron-right" class="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ${isSemExpanded ? 'rotate-90 text-foreground' : ''}"></i>
                  <span class="truncate">${sem.label}</span>
                </div>
                <span class="text-[10px] text-muted-foreground font-mono shrink-0">${requiredCourses.length} ${trEn('ders', 'courses')}</span>
              </button>
              ${isSemExpanded ? `
                <ul class="ml-2 pl-2 sidebar-tree-line space-y-0.5 py-0.5">
                  ${renderCourseLinks(requiredCourses)}
                  ${(technicalElectives.length || otherRequirements.length) ? `
                    <li>
                      <details class="sidebar-elective-branch"${hasActiveElective ? ' open' : ''}>
                        <summary class="cursor-pointer rounded-md px-1.5 py-1 text-xs font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                          ${trEn('Seçmeliler', 'Electives')}
                        </summary>
                        <ul class="ml-2 pl-2 sidebar-tree-line space-y-0.5 py-0.5">
                          ${otherRequirements.map(requirement => `<li class="px-1.5 py-0.5 text-[11px] text-muted-foreground">${esc(requirement)}</li>`).join('')}
                          ${technicalElectives.length && requirements.technical ? `
                            <li class="px-1.5 py-0.5 text-[11px] text-muted-foreground">${trEn('Teknik seçmeli', 'Technical elective')}: ${requirements.technical} ${creditsUnit}</li>
                          ` : ''}
                          ${renderCourseLinks(technicalElectives)}
                        </ul>
                      </details>
                    </li>
                  ` : ''}
                </ul>
              ` : ''}
            </li>
          `;
        }).join('');

        return `
          <li class="space-y-0.5">
            <button
              type="button"
              data-portal-click="toggleSidebarYear" data-portal-click-args="[${yr}]"
              title="${trEn(yr + '. Sınıf Dersleri', formatClassOrdinal(yr) + ' Courses')}"
              class="sidebar-nav-btn flex h-8 w-full items-center justify-between gap-2 rounded-md px-2 text-sm font-medium transition ${
                hasActiveInYear && !isYearExpanded
                  ? 'bg-primary-soft text-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }"
            >
              <span class="truncate font-semibold">${isEn() ? `${yr}<span class="sidebar-hide-collapsed">${formatClassOrdinal(yr).slice(String(yr).length)}</span>` : `${yr}.<span class="sidebar-hide-collapsed"> Sınıf</span>`}</span>
              <i data-lucide="chevron-down" class="sidebar-hide-collapsed size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 ${isYearExpanded ? 'rotate-180 text-foreground' : ''}"></i>
            </button>
            ${isYearExpanded ? `
              <ul class="sidebar-hide-collapsed ml-2 pl-2 sidebar-tree-line space-y-1 py-0.5">
                ${semestersHtml}
              </ul>
            ` : ''}
          </li>
        `;
      }).join('');

      lucide.createIcons();
    }

    // ================= ROUTING (URL hash + history) =================
    function getCourseCodeById(courseId) {
      const node = getCourseNodeById(courseId);
      return node ? node.name.toUpperCase().trim() : null;
    }

    function expandSidebarForCourse(code) {
      const curr = CURRICULUM_MAP.get(code);
      if (curr) {
        expandedSidebarYears.add(curr.year);
        expandedSidebarSemesters.add(`${curr.year}-${curr.semester}`);
      }
    }

    function syncCourseFromHash() {
      if (!location.hash) {
        activeView = 'home';
        activeCourseId = null;
        return;
      }
      let rawHash = '';
      try { rawHash = decodeURIComponent(location.hash.slice(1)).trim(); } catch (e) { rawHash = location.hash.slice(1).trim(); }
      if (!rawHash) return;

      const lowerHash = rawHash.toLowerCase();
      if (lowerHash === 'ogretim-gorevlileri' || lowerHash.startsWith('ogretim-gorevlileri:') || lowerHash.startsWith('hoca:')) {
        activeView = 'staff';
        activeCourseId = null;
        const parts = rawHash.split(':');
        highlightedStaffId = parts[1] ? parts[1].trim() : null;
        updateHeaderBreadcrumb(null, null);
        document.title = trEn('Öğretim Görevlileri', 'Academic Staff') + ' — ANKU EEE Portal';
        return;
      }

      const hashParts = rawHash.split(':');
      const code = hashParts[0].toUpperCase().trim();
      const node = getCourseNodeByCode(code);
      if (!node) {
        history.replaceState(null, '', location.pathname + location.search);
        activeView = 'home';
        activeCourseId = null;
        return;
      }
      activeView = 'course';
      activeCourseId = node.id;
      courseLocalSearch = '';

      if (hashParts[1]?.toLowerCase().trim() === 'practice' && window.PORTAL_PRACTICE_QUESTIONS?.[code]?.length) {
        activeCourseTab = 'practice';
      } else if (code !== 'MTH0101') {
        activeCourseTab = 'materials';
      } else {
        // Explicit study links open the study view; plain course links open materials.
        let requestedTab = hashParts[1] ? hashParts[1].toLowerCase().trim() : null;
        let requestedTopic = hashParts[2] ? hashParts[2].trim() : null;
        let requestedSection = hashParts[3] ? hashParts[3].toLowerCase().trim() : null;

        // Support direct shorthand like #MTH0101:<topicId>
        if (requestedTab && requestedTab !== 'study' && requestedTab !== 'materials') {
          if (isValidStudyTopic(requestedTab)) {
            requestedTopic = requestedTab;
            requestedTab = 'study';
          }
        }

        if (requestedTab === 'study' || requestedTab === 'materials') {
          activeCourseTab = requestedTab;
        } else {
          activeCourseTab = 'materials';
        }

        if (requestedTopic && isValidStudyTopic(requestedTopic)) {
          activeStudyTopicId = requestedTopic;
        } else {
          try {
            const savedTopic = localStorage.getItem('anku_study_active_topic_id_v1');
            if (savedTopic && isValidStudyTopic(savedTopic)) {
              activeStudyTopicId = savedTopic;
            }
          } catch {}
        }

        if (requestedSection && ['theory', 'examples', 'quiz'].includes(requestedSection)) {
          activeStudySectionTab = requestedSection;
        } else {
          try {
            const savedSec = localStorage.getItem('anku_study_active_section_tab_v1');
            if (savedSec && ['theory', 'examples', 'quiz'].includes(savedSec)) {
              activeStudySectionTab = savedSec;
            }
          } catch {}
        }

        try {
          localStorage.setItem('anku_course_tab_MTH0101_v1', activeCourseTab);
          localStorage.setItem('anku_study_active_topic_id_v1', activeStudyTopicId);
          localStorage.setItem('anku_study_active_section_tab_v1', activeStudySectionTab);
        } catch {}

        updateStudyLocationHash();
      }
      expandSidebarForCourse(code);
      const meta = courseMetadata[code] || { name: code };
      updateHeaderBreadcrumb(code, meta.name);
      updatePageMeta(code, meta);
    }

    // A page reload keeps history.state; a stale viewer marker must not linger.
    if (history.state && history.state.viewer) {
      history.replaceState(null, '', location.href);
    }

    window.addEventListener('popstate', () => {
      if (skipNextViewerPop) {
        skipNextViewerPop = false;
        return;
      }
      if ($('viewerModal')?.open) {
        closeViewerModal();
        return;
      }
      syncCourseFromHash();
      renderSidebarCourses();
      if (activeView === 'staff') {
        renderStaffHub(highlightedStaffId);
      } else if (activeCourseId) {
        renderCourseHub(activeCourseId);
      } else {
        renderWelcomeHub();
      }
    });

    window.goHome = function(opts = {}) {
      if (!opts.fromHistory && location.hash) {
        history.pushState(null, '', location.pathname + location.search);
      }
      activeView = 'home';
      activeCourseId = null;
      highlightedStaffId = null;
      courseLocalSearch = '';
      activeCourseTab = 'materials';
      updateHeaderBreadcrumb(null);
      updatePageMeta(null, null);
      renderSidebarCourses();
      renderWelcomeHub();
      if (window.innerWidth < 768) {
        toggleMobileSidebar(false);
      }
      if (typeof window.scrollTo === 'function') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.goToStaffPage = function(staffId = null, opts = {}) {
      const targetHash = staffId ? `#ogretim-gorevlileri:${encodeURIComponent(staffId)}` : '#ogretim-gorevlileri';
      if (!opts.fromHistory && location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
      activeView = 'staff';
      activeCourseId = null;
      highlightedStaffId = staffId || null;
      if (staffId) {
        // Ensure filter doesn't hide the target staff member
        staffCategoryFilter = 'ALL';
        staffSearchQuery = '';
      }
      updateHeaderBreadcrumb(null, null);
      document.title = trEn('Öğretim Görevlileri', 'Academic Staff') + ' — ANKU EEE Portal';
      renderSidebarCourses();
      renderStaffHub(highlightedStaffId);
      if (window.innerWidth < 768) {
        toggleMobileSidebar(false);
      }
      if (!staffId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.selectCourseByCode = function(courseCode, opts = {}) {
      const node = getCourseNodeByCode(courseCode);
      if (!node) return;
      selectCourse(node.id, opts);
    };

    window.selectCourse = function(courseId, opts = {}) {
      const courseNode = getCourseNodeById(courseId);
      const code = courseNode ? courseNode.name.toUpperCase().trim() : null;
      if (!opts.fromHistory && code) {
        let targetHash = '#' + encodeURIComponent(code);
        if (location.hash !== targetHash) {
          history.pushState(null, '', targetHash);
        }
      }
      activeView = 'course';
      activeCourseId = courseNode ? courseNode.id : courseId;
      highlightedStaffId = null;
      courseLocalSearch = '';
      activeCourseTab = 'materials';
      if (code === 'MTH0101') {
        try {
          const savedTopic = localStorage.getItem('anku_study_active_topic_id_v1');
          if (savedTopic && isValidStudyTopic(savedTopic)) {
            activeStudyTopicId = savedTopic;
          }
          const savedSec = localStorage.getItem('anku_study_active_section_tab_v1');
          if (savedSec && ['theory', 'examples', 'quiz'].includes(savedSec)) {
            activeStudySectionTab = savedSec;
          }
        } catch {}
      }
      if (code) {
        expandSidebarForCourse(code);
        const meta = courseMetadata[code] || { name: courseNode.name };
        updateHeaderBreadcrumb(code, meta.name);
        updatePageMeta(code, meta);
      } else {
        updatePageMeta(null, null);
      }
      renderSidebarCourses();
      if (activeCourseId) {
        renderCourseHub(activeCourseId);
      } else {
        renderWelcomeHub();
      }
      if (window.innerWidth < 768) {
        toggleMobileSidebar(false);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ================= ACADEMIC CALENDAR & AGENDA =================
    const MONTH_NAMES_TR = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    const MONTH_NAMES_TR_SHORT = [
      'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
      'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'
    ];
    const DAY_NAMES_TR = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    const MONTH_NAMES_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const MONTH_NAMES_EN_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const DAY_NAMES_EN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const getMonthName = (m) => (isEn() ? MONTH_NAMES_EN : MONTH_NAMES_TR)[m];
    const getMonthShort = (m) => (isEn() ? MONTH_NAMES_EN_SHORT : MONTH_NAMES_TR_SHORT)[m];
    const getDayName = (d) => (isEn() ? DAY_NAMES_EN : DAY_NAMES_TR)[d];

    const EXAM_SOLID_COLOR = { bg: 'var(--exam-ring-soft)', text: 'var(--exam-ring)' };
    const HOMEWORK_SOLID_COLOR = { bg: '#f59e0b', text: '#ffffff' };

    function getCourseSolidColor(code, ev = null) {
      if (ev && (ev.type === 'odev' || /ödev|homework/i.test(ev.title || ''))) {
        return HOMEWORK_SOLID_COLOR;
      }
      return EXAM_SOLID_COLOR;
    }

    function getTodayDateStr() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    let calendarViewDate = new Date();
    calendarViewDate.setDate(1); // 1st of month
    let calendarActiveDateStr = null;
    let calendarActiveEventId = null;
    let calendarPopoverHideTimer = null;
    let calendarScrollAnchorY = null;

    const CALENDAR_CLASS_STORAGE_KEY = 'anku_calendar_class_v1';
    let calendarClassYear = 1;
    try {
      const savedYear = Number(localStorage.getItem(CALENDAR_CLASS_STORAGE_KEY));
      if ([1, 2, 3, 4].includes(savedYear)) calendarClassYear = savedYear;
    } catch (_) { /* The calendar still works when storage is unavailable. */ }

    function getCurrentAcademicSemester(now = new Date()) {
      // Spring teaching starts in mid-February; keep spring through summer exams.
      const month = now.getMonth();
      return (month === 1 && now.getDate() >= 15) || (month >= 2 && month <= 7) ? 'bahar' : 'guz';
    }

    function syncSidebarToCalendarClass(animate = false) {
      expandedSidebarYears = new Set([calendarClassYear]);
      expandedSidebarSemesters = new Set([`${calendarClassYear}-${getCurrentAcademicSemester()}`]);
      if (!animate) return;
      renderSidebarCourses();
      if (window.innerWidth >= 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.getElementById('courseListNav')?.animate?.([
          { opacity: .5, transform: 'translateY(5px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 220, easing: 'ease-out' });
      }
    }

    syncSidebarToCalendarClass();

    function cycleCalendarClass() {
      calendarClassYear = calendarClassYear % 4 + 1;
      try { localStorage.setItem(CALENDAR_CLASS_STORAGE_KEY, String(calendarClassYear)); } catch (_) {}
      calendarActiveDateStr = null;
      calendarActiveEventId = null;
      calendarScrollAnchorY = null;
      clearTimeout(calendarPopoverHideTimer);
      hideCalendarDayPopover();
      refreshCalendarWidget();
      syncSidebarToCalendarClass(true);
      const button = document.getElementById('calendarClassButton');
      button?.classList.add('is-bouncing');
      button?.focus({ preventScroll: true });
    }

    const DEFAULT_ACADEMIC_EVENTS = [
      // ==================== 1. SINIF ARA SINAVLARI & ÖDEVLERİ ====================
      {
        id: 'hw-2026-fall-1-eee1001-1',
        title: 'EEE1001 Introduction to EEE Ödevi',
        courseCode: 'EEE1001',
        year: 1,
        date: '2026-11-05',
        time: '',
        location: ''
      },
      {
        id: 'exam-2026-fall-1-tur101',
        title: 'TUR101 - HIS101 Ortak Dersler Sınavı',
        courseCode: 'TUR171',
        year: 1,
        date: '2026-11-16',
        time: '10:00',
        location: 'D1-D2'
      },
      {
        id: 'exam-2026-fall-1-mth0101',
        title: 'MTH0101 Calculus I Ara Sınavı',
        courseCode: 'MTH0101',
        year: 1,
        date: '2026-11-16',
        time: '13:00',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-1-eee1001',
        title: 'EEE1001 Introduction to EEE Ara Sınavı',
        courseCode: 'EEE1001',
        year: 1,
        date: '2026-11-16',
        time: '18:15',
        location: 'D1'
      },
      {
        id: 'exam-2026-fall-1-chm109',
        title: 'CHM109 General Chemistry Ara Sınavı',
        courseCode: 'CHM109',
        year: 1,
        date: '2026-11-17',
        time: '11:15',
        location: 'D1'
      },
      {
        id: 'exam-2026-fall-1-phy0107',
        title: 'PHY107 Physics I Ara Sınavı',
        courseCode: 'PHY0107',
        year: 1,
        date: '2026-11-18',
        time: '11:15',
        location: 'D1-D2'
      },
      {
        id: 'exam-2026-fall-1-mth103',
        title: 'MTH103 Linear Algebra Ara Sınavı',
        courseCode: 'MTH103',
        year: 1,
        date: '2026-11-20',
        time: '13:45',
        location: 'D1-D2-D3'
      },

      // ==================== 2. SINIF ARA SINAVLARI ====================
      {
        id: 'exam-2026-fall-2-eee2007',
        title: 'EEE2007 Engineering Mathematics Ara Sınavı',
        courseCode: 'EEE2007',
        year: 2,
        date: '2026-11-16',
        time: '14:45',
        location: 'D1-D2'
      },
      {
        id: 'exam-2026-fall-2-eee2003',
        title: 'EEE2003 Microprocessors Ara Sınavı',
        courseCode: 'EEE2003',
        year: 2,
        date: '2026-11-17',
        time: '14:45',
        location: 'D1-D2'
      },
      {
        id: 'exam-2026-fall-2-mth201',
        title: 'MTH201 Differential Equations Ara Sınavı',
        courseCode: 'MTH201',
        year: 2,
        date: '2026-11-18',
        time: '09:30',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-2-eee2001',
        title: 'EEE2001 Circuit Analysis I Ara Sınavı',
        courseCode: 'EEE2001',
        year: 2,
        date: '2026-11-19',
        time: '09:30',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-2-eee2005',
        title: 'EEE2005 Microprocessors Lab. Ara Sınavı',
        courseCode: 'EEE2005',
        year: 2,
        date: '2026-11-19',
        time: '16:30',
        location: 'D1-D2'
      },

      // ==================== 3. SINIF ARA SINAVLARI ====================
      {
        id: 'exam-2026-fall-3-eee3001',
        title: 'EEE3001 Electronics I Ara Sınavı',
        courseCode: 'EEE3001',
        year: 3,
        date: '2026-11-17',
        time: '09:30',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-3-eee3005',
        title: 'EEE3005 Electromagnetic Waves Ara Sınavı',
        courseCode: 'EEE3005',
        year: 3,
        date: '2026-11-18',
        time: '14:45',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-3-eee3007',
        title: 'EEE3007 Electromechanical Energy Conversion Ara Sınavı',
        courseCode: 'EEE3007',
        year: 3,
        date: '2026-11-19',
        time: '13:00',
        location: 'D1-D2-D3'
      },
      {
        id: 'exam-2026-fall-3-eee3009',
        title: 'EEE3009 Signals and Systems Ara Sınavı',
        courseCode: 'EEE3009',
        year: 3,
        date: '2026-11-20',
        time: '11:15',
        location: 'D1-D2-D3-D4'
      },

      // ==================== 4. SINIF ARA SINAVLARI ====================
      {
        id: 'exam-2026-fall-4-eee4433',
        title: 'EEE4433 Computer Controlled Syst. Ara Sınavı',
        courseCode: 'EEE4433',
        year: 4,
        date: '2026-11-16',
        time: '16:30',
        location: 'D4'
      },
      {
        id: 'exam-2026-fall-4-eee4013',
        title: 'EEE4013 Intro. to Biomedical Engineering Ara Sınavı',
        courseCode: 'EEE4013',
        year: 4,
        date: '2026-11-17',
        time: '13:00',
        location: 'D4'
      },
      {
        id: 'exam-2026-fall-4-eee4009',
        title: 'EEE4009 Microwaves 2 Ara Sınavı',
        courseCode: 'EEE4009',
        year: 4,
        date: '2026-11-17',
        time: '16:30',
        location: 'D4'
      },
      {
        id: 'exam-2026-fall-4-eee4409',
        title: 'EEE4409 Intro. to Machine Learning Ara Sınavı',
        courseCode: 'EEE4409',
        year: 4,
        date: '2026-11-18',
        time: '13:00',
        location: 'D1'
      },
      {
        id: 'exam-2026-fall-4-eee4441',
        title: 'EEE4441 High Voltage Tech. Ara Sınavı',
        courseCode: 'EEE4441',
        year: 4,
        date: '2026-11-19',
        time: '11:15',
        location: 'D1'
      },
      {
        id: 'exam-2026-fall-4-eee4447',
        title: 'EEE4447 Communication Theory Ara Sınavı',
        courseCode: 'EEE4447',
        year: 4,
        date: '2026-11-19',
        time: '14:45',
        location: 'D1-D2'
      },
      {
        id: 'exam-2026-fall-4-eee4091',
        title: 'EEE4091 Occupational Health and Safety Ara Sınavı',
        courseCode: 'EEE4091',
        year: 4,
        date: '2026-11-19',
        time: '14:45',
        location: 'Derslik daha sonra ilan edilecek'
      },
      {
        id: 'exam-2026-fall-4-eee4445',
        title: 'EEE4445 Power Electronics Ara Sınavı',
        courseCode: 'EEE4445',
        year: 4,
        date: '2026-11-20',
        time: '09:30',
        location: 'D2'
      },
      {
        id: 'exam-2026-fall-4-eee4015',
        title: 'EEE4015 Intro. to Internet of Things Ara Sınavı',
        courseCode: 'EEE4015',
        year: 4,
        date: '2026-11-20',
        time: '15:15',
        location: 'D1'
      },
      {
        id: 'exam-2026-fall-4-eee4003',
        title: 'EEE4003 Optoelectronic Ara Sınavı',
        courseCode: 'EEE4003',
        year: 4,
        date: '2026-11-20',
        time: '16:30',
        location: 'D2'
      },
      // Bölüm duyuruları: tarih aralığı, ders bazlı sınav programı değildir.
      {
        id: 'notice-2026-12-04-eee-welcome',
        title: 'Yeni Öğrenciler İçin Bölüm Tanışması',
        courseCode: 'GENEL',
        year: 1,
        date: '2026-12-04',
        time: '13:30',
        location: 'EEE Bölümü, Gölbaşı Yerleşkesi'
      },
      {
        id: 'notice-2026-12-21-makeup-window',
        title: 'Güz Dönemi Mazeret Sınavları',
        courseCode: 'GENEL',
        year: null,
        date: '2026-12-21',
        time: '',
        location: ''
      },
      {
        id: 'notice-2026-12-21-ayetenek3',
        title: 'ASELSAN a Yetenek 3 Son Başvuru',
        courseCode: 'GENEL',
        year: 3,
        date: '2026-12-21',
        time: '',
        location: ''
      }
    ];
    window.DEFAULT_ACADEMIC_EVENTS = DEFAULT_ACADEMIC_EVENTS;

    // Official public notices are independent of the admin-published calendar.
    const OFFICIAL_CALENDAR_NOTICES = [{
      id: 'notice-2026-12-24-bioelectronics-orientation',
      title: 'Jinan Üniversitesi Tanıtımı / Biyoelektronik Arayüzler',
      courseCode: 'GENEL',
      years: [1, 2, 3, 4],
      date: '2026-12-24',
      time: '13:00',
      location: 'Jeoloji Mühendisliği Konferans Salonu'
    }, {
      id: 'notice-2026-mta-ar-ge-kampi',
      title: 'MTA Ar-Ge Kampı Son Başvuru',
      courseCode: 'GENEL',
      years: [1, 2, 3, 4],
      date: '2026-12-14',
      time: '17:00'
    }, {
      id: 'notice-2026-12-20-milli-teknoloji-uzmanlik',
      title: 'Milli Teknoloji Uzmanlık Programları Son Başvuru',
      courseCode: 'GENEL',
      years: [3, 4],
      date: '2026-12-20'
    }, {
      id: "notice-2027-field-elective-final",
      title: "Alan Dışı Seçmeli Final Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-04"
    }, {
      id: "notice-2027-field-elective-resit",
      title: "Alan Dışı Seçmeli Bütünleme Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-25"
    }, {
      id: "notice-2027-field-elective-three-single",
      title: "Alan Dışı Seçmeli Üç/Tek Ders Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-02-06"
    }, {
      id: "notice-2027-gsf-ads-final",
      title: "Güzel Sanatlar Alan Dışı Seçmeli Final Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-07"
    }, {
      id: "notice-2027-gsf-ads-resit",
      title: "Güzel Sanatlar Alan Dışı Seçmeli Bütünleme Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-28"
    }, {
      id: "notice-2027-gsf-ads-three-course",
      title: "Güzel Sanatlar Alan Dışı Seçmeli Üç Ders Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-02-08"
    }, {
      id: "notice-2027-pfe-final",
      title: "Pedagojik Formasyon Final Takvimi",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-11"
    }, {
      id: "notice-2027-gsf-gss-finals",
      title: "Güzel Sanatlar GSS Final Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-04"
    }, {
      id: "notice-2027-gsf-gss-makeups",
      title: "Güzel Sanatlar GSS Bütünleme Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-01-25"
    }, {
      id: "notice-2027-gsf-gss-three-course",
      title: "Güzel Sanatlar GSS Üç Ders Sınavları",
      courseCode: 'GENEL',
      years: [2, 3, 4],
      date: "2027-02-08"
    }, {
      id: "notice-2026-12-17-eee-seminar",
      title: "EEE4001 / EEE4002 Seminer Oturumları",
      courseCode: 'GENEL',
      years: [4],
      date: "2026-12-17",
      time: "13:30",
      location: "D1"
    }, {
      id: "notice-2026-12-18-eee-seminar",
      title: "EEE4001 / EEE4002 Seminer Oturumları",
      courseCode: 'GENEL',
      years: [4],
      date: "2026-12-18",
      time: "13:30",
      location: "D1"
    }, {
      id: "notice-2026-12-24-eee-seminar",
      title: "EEE4001 / EEE4002 Seminer Oturumları",
      courseCode: 'GENEL',
      years: [4],
      date: "2026-12-24",
      time: "13:30",
      location: "D1"
    }, {
      id: "notice-2026-12-25-eee-seminar",
      title: "EEE4001 / EEE4002 Seminer Oturumları",
      courseCode: 'GENEL',
      years: [4],
      date: "2026-12-25",
      time: "13:30",
      location: "D1"
    }];

    // Display details for verified department notices. The exam window is a
    // single agenda entry, not a course exam or a daily appointment.
    const CALENDAR_NOTICE_DETAILS = {
      "notice-2027-field-elective-final": {
        enTitle: "University-wide Elective Final Exams",
        summary: ["Sadece üniversite alan dışı seçmeli dersleri için. Sınavlar yüz yüze; kesin gün ve saati dersin öğretim elemanı belirler. EEE bölüm final programı değildir.","Only for university-wide electives. Exams are in person; instructors set the exact day and time. This is not the EEE department exam schedule."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/16/universite-alan-disi-secmeli-ders-grubu-sinav-takvimi/",
        endDate: "2027-01-10"
      },
      "notice-2027-field-elective-resit": {
        enTitle: "University-wide Elective Resit Exams",
        summary: ["Sadece üniversite alan dışı seçmeli dersleri için. Sınavlar yüz yüze; kesin gün ve saati dersin öğretim elemanı belirler. EEE bölüm final programı değildir.","Only for university-wide electives. Exams are in person; instructors set the exact day and time. This is not the EEE department exam schedule."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/16/universite-alan-disi-secmeli-ders-grubu-sinav-takvimi/",
        endDate: "2027-01-31"
      },
      "notice-2027-field-elective-three-single": {
        enTitle: "University-wide Elective Three/Single Course Exams",
        summary: ["Sadece üniversite alan dışı seçmeli dersleri için. Sınavlar yüz yüze; kesin gün ve saati dersin öğretim elemanı belirler. EEE bölüm final programı değildir.","Only for university-wide electives. Exams are in person; instructors set the exact day and time. This is not the EEE department exam schedule."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/16/universite-alan-disi-secmeli-ders-grubu-sinav-takvimi/",
        endDate: "2027-02-12"
      },
      "notice-2027-gsf-ads-final": {
        enTitle: "Fine Arts Out-of-field Elective Final Exams",
        summary: ["Sadece ilgili SBUS ve SSUE kodlu Güzel Sanatlar alan dışı seçmeli derslerine kayıtlı öğrenciler için. Ders, şube, saat ve sınav yerini resmî duyurudaki ilgili listeden kontrol et.", "Only for students enrolled in the relevant SBUS and SSUE Fine Arts out-of-field electives. Check the official list for the course, section, time and room."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/22/universite-alan-disi-secmeli-dersler-sinav-tarihleri/",
        endDate: "2027-01-10"
      },
      "notice-2027-gsf-ads-resit": {
        enTitle: "Fine Arts Out-of-field Elective Resit Exams",
        summary: ["Sadece ilgili SBUS ve SSUE kodlu Güzel Sanatlar alan dışı seçmeli derslerine kayıtlı öğrenciler için. Ders, şube, saat ve sınav yerini resmî duyurudaki ilgili listeden kontrol et.", "Only for students enrolled in the relevant SBUS and SSUE Fine Arts out-of-field electives. Check the official list for the course, section, time and room."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/22/universite-alan-disi-secmeli-dersler-sinav-tarihleri/",
        endDate: "2027-01-29"
      },
      "notice-2027-gsf-ads-three-course": {
        enTitle: "Fine Arts Out-of-field Elective Three-Course Exams",
        summary: ["Sadece ilgili SBUS ve SSUE kodlu Güzel Sanatlar alan dışı seçmeli derslerine kayıtlı öğrenciler için. Ders, şube, saat ve sınav yerini resmî duyurudaki ilgili listeden kontrol et.", "Only for students enrolled in the relevant SBUS and SSUE Fine Arts out-of-field electives. Check the official list for the course, section, time and room."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/22/universite-alan-disi-secmeli-dersler-sinav-tarihleri/",
        endDate: "2027-02-13"
      },
      "notice-2027-pfe-final": {
        enTitle: "Pedagogical Formation Final Schedule",
        summary: ["Yalnızca pedagojik formasyon derslerine kayıtlı öğrenciler için. Grubuna göre sınav, ödev teslimi veya dosya kontrolü ayrıntısını resmî takvimden kontrol et.","Only for students taking pedagogical formation courses. Check the official schedule for your group’s exam, assignment or file review."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/16/pedagojik-formasyon-egitimi-secmeli-dersleri-final-sinav-takvimi-3/",
        endDate: "2027-01-15"
      },
      "notice-2027-gsf-gss-finals": {
        enTitle: "Fine Arts GSS Final Exams",
        summary: ["Sadece ilgili Güzel Sanatlar sosyal seçmeli derslerine kayıtlı öğrenciler için. Ders ve şube saatini duyurudan kontrol et. EEE bölüm finalleri değildir.", "Only for students enrolled in the relevant Fine Arts social electives. Check your course and section in the notice. These are not EEE department finals."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/11/guzel-sanatlar-genel-sosyal-secmeli-gus-art-ve-hyk-kodlu-derslerinin-final-ve-butunleme-sinav-tarihleri/",
        endDate: "2027-01-08"
      },
      "notice-2027-gsf-gss-makeups": {
        enTitle: "Fine Arts GSS Resit Exams",
        summary: ["Sadece ilgili Güzel Sanatlar sosyal seçmeli dersleri için. Ders ve şube saatini duyurudan kontrol et.", "Only for the relevant Fine Arts social electives. Check your course and section in the notice."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/11/guzel-sanatlar-genel-sosyal-secmeli-gus-art-ve-hyk-kodlu-derslerinin-final-ve-butunleme-sinav-tarihleri/",
        endDate: "2027-01-29"
      },
      "notice-2027-gsf-gss-three-course": {
        enTitle: "Fine Arts GSS Three-Course Exams",
        summary: ["Sadece ilgili Güzel Sanatlar sosyal seçmeli derslerinde üç ders sınavına girecek öğrenciler için. Ders ve şube saatini duyurudan kontrol et.", "Only for eligible students taking the three-course exams in the relevant Fine Arts social electives. Check your course and section in the notice."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/11/guzel-sanatlar-genel-sosyal-secmeli-gus-art-ve-hyk-kodlu-derslerinin-final-ve-butunleme-sinav-tarihleri/",
        endDate: "2027-02-12"
      },
      "notice-2026-12-17-eee-seminar": {
        enTitle: "EEE4001 / EEE4002 Seminar Sessions",
        summary: ["Oturumlar 13.30–16.30. EEE4001 ve/veya EEE4002 alanların dönem boyunca en az iki seminere katılımı ve imzası gerekiyor. Oturum saatleri bölüm duyurusunda.", "Sessions run 13:30–16:30. Students enrolled in EEE4001 and/or EEE4002 must attend and sign in for at least two seminars during the term. See the department notice for session times."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/08/lisansustu-seminer-takvimi-guncellendi/"
      },
      "notice-2026-12-18-eee-seminar": {
        enTitle: "EEE4001 / EEE4002 Seminar Sessions",
        summary: ["Oturumlar 13.30–16.30. EEE4001 ve/veya EEE4002 alanların dönem boyunca en az iki seminere katılımı ve imzası gerekiyor. Oturum saatleri bölüm duyurusunda.", "Sessions run 13:30–16:30. Students enrolled in EEE4001 and/or EEE4002 must attend and sign in for at least two seminars during the term. See the department notice for session times."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/08/lisansustu-seminer-takvimi-guncellendi/"
      },
      "notice-2026-12-24-eee-seminar": {
        enTitle: "EEE4001 / EEE4002 Seminar Sessions",
        summary: ["Oturumlar 13.30–16.30. EEE4001 ve/veya EEE4002 alanların dönem boyunca en az iki seminere katılımı ve imzası gerekiyor. Oturum saatleri bölüm duyurusunda.", "Sessions run 13:30–16:30. Students enrolled in EEE4001 and/or EEE4002 must attend and sign in for at least two seminars during the term. See the department notice for session times."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/08/lisansustu-seminer-takvimi-guncellendi/"
      },
      "notice-2026-12-25-eee-seminar": {
        enTitle: "EEE4001 / EEE4002 Seminar Sessions",
        summary: ["Oturumlar 13.30–16.30. EEE4001 ve/veya EEE4002 alanların dönem boyunca en az iki seminere katılımı ve imzası gerekiyor. Oturum saatleri bölüm duyurusunda.", "Sessions run 13:30–16:30. Students enrolled in EEE4001 and/or EEE4002 must attend and sign in for at least two seminars during the term. See the department notice for session times."],
        officialUrl: "https://eee.ankara.edu.tr/tr/2026/12/08/lisansustu-seminer-takvimi-guncellendi/"
      },
      'notice-2026-12-24-bioelectronics-orientation': {
        enTitle: 'Jinan University Information Session / Bioelectronic Interfaces',
        summary: ['Tüm öğrencilere açık. 13.00’te Jinan Üniversitesi tanıtımı ve Çin Hükümeti bursu/araştırma olanakları anlatılacak; ardından “Hücrelerden Dokulara Biyoelektronik Arayüzler” semineri yapılacak.', 'Open to all students. At 13:00, the Jinan University information session will cover Chinese Government scholarships and research opportunities, followed by the “Bioelectronic Interfaces from Cells to Tissues” seminar.'],
        officialUrl: 'https://eee.ankara.edu.tr/tr/2026/12/18/uyum-programi-aralik-ayi-semineri-yer-ve-saat-degisikligi/'
      },
      'notice-2026-mta-ar-ge-kampi': {
        enTitle: 'MTA R&D Camp Application Deadline',
        summary: ['Resmî duyuruda son saat 17.00 (Türkiye saati). Başvuru formunda farklı bir saat görünse de 17.00’den önce gönderin. Formda CV ve imzalı belge isteniyor.', 'The official announcement says 17:00 (Türkiye time). Submit before 17:00 even if the form shows a different time. The application requires a CV and a signed document.'],
        officialUrl: 'https://milliteknolojiatolyeleri.gov.tr/tr/haberler/mill-teknoloji-atolyelerinde-teknoloji-yarismalari-ar-ge-kampi-basliyor'
      },
      'notice-2026-12-20-milli-teknoloji-uzmanlik': {
        enTitle: 'National Technology Specialization Programs Application Deadline',
        summary: ['Lisans 3. ve 4. sınıflara yönelik.', 'For third- and fourth-year undergraduates.'],
        officialUrl: 'https://eee.ankara.edu.tr/tr/2026/12/07/milli-teknoloji-uzmanlik-programlari/'
      },
      'notice-2026-12-04-eee-welcome': {
        enTitle: 'Department Welcome for New Students',
        summary: ['Yeni kayıt olan öğrenciler için tanışma ve uyum buluşması.', 'A welcome and orientation meetup for newly enrolled students.'],
        enLocation: 'EEE Department, Gölbaşı Campus'
      },
      'notice-2026-12-21-makeup-window': {
        enTitle: 'Fall Make-up Exams',
        summary: ['Bu genel sınav aralığı; ders ve saat belirtilmedi. Başvuru: Bölüm Öğrenci İşleri.', 'This is the overall window; no course times were listed. Apply at the department’s Student Affairs Office.'],
        endDate: '2026-12-25'
      },
      'notice-2026-12-21-ayetenek3': {
        enTitle: 'ASELSAN a Yetenek 3 Application Deadline',
        summary: ['Program, lisans 3. sınıf öğrencilerine açık.', 'The program is open to third-year undergraduates.']
      }
    };

    // 2026–2027 güz finalleri: resmî PDF, 17 Aralık 2026.
    const OFFICIAL_FALL_FINALS_PDF = "https://eee.ankara.edu.tr/wp-content/uploads/sites/223/2026/12/Final_Sinav_Programi_Ilan-16.12.2026.pdf";
    const OFFICIAL_FALL_FINAL_EXAMS = [
      [4,"10:00","","D1-D2",1,"TUR171","TUR101 / HIS101","Ortak Dersler","Common Courses"],
      [4,"13:00","14:30","D1-D2-D3",1,"MTH0101","MTH0101","Matematik I","Calculus I"],
      [4,"14:45","16:15","D1",4,"EEE4409","EEE4409","Makine Öğrenmesine Giriş","Introduction to Machine Learning"],
      [5,"09:30","11:00","D4",4,"EEE4433","EEE4433","Bilgisayarlı Kontrol Sistemleri","Computer Controlled Systems"],
      [5,"11:15","12:45","D1-D2-D3",3,"EEE3001","EEE3001","Elektronik I","Electronics I"],
      [5,"14:45","16:15","D1-D2",2,"EEE2003","EEE2003","Mikroişlemciler","Microprocessors"],
      [6,"09:30","11:00","D1-D2-D3",2,"MTH201","MTH201","Diferansiyel Denklemler","Differential Equations"],
      [6,"11:15","12:45","D1",4,"EEE4441","EEE4441","Yüksek Gerilim Tekniği","High Voltage Technology"],
      [6,"13:00","14:30","D1-D2",1,"PHY0107","PHY107","Fizik I","Physics I"],
      [6,"14:45","16:15","D4",4,"EEE4011","EEE4011","Mikrodalga Laboratuvarı II","Microwave Laboratory II"],
      [7,"09:30","11:00","D1-D2-D3",3,"EEE3007","EEE3007","Elektromekanik Enerji Dönüşümü","Electromechanical Energy Conversion"],
      [7,"13:00","14:30","D1-D2",2,"EEE2005","EEE2005","Mikroişlemciler Laboratuvarı","Microprocessors Lab"],
      [7,"14:45","16:15","D1-D2",4,"EEE4447","EEE4447 / EEE427","Haberleşme Teorisi","Communication Theory"],
      [8,"09:30","11:00","D1-D2-D3",2,"EEE2001","EEE2001","Devre Analizi I","Circuit Analysis I"],
      [8,"11:15","12:45","Biyomedikal Mühendisliği derslikleri",4,"EEE4091","EEE4091","İş Sağlığı ve Güvenliği","Occupational Health and Safety","Biomedical Engineering classrooms"],
      [8,"13:45","","D1-D2-D3",1,"MTH103","MTH103","Lineer Cebir","Linear Algebra"],
      [8,"14:45","16:15","D1",4,"EEE4007","EEE4007","Modelleme ve Simülasyon","Modeling and Simulation"],
      [11,"09:30","11:00","D1",4,"EEE4445","EEE425 / EEE4445","Güç Elektroniği","Power Electronics"],
      [11,"13:00","14:30","D1-D2-D3",3,"EEE3003","EEE3003","Elektronik Laboratuvarı I","Electronics Laboratory I"],
      [11,"14:45","16:15","D1",1,"EEE1001","EEE1001","Elektrik-Elektronik Mühendisliğine Giriş","Introduction to EEE"],
      [12,"09:30","11:00","D1-D2",2,"EEE2007","EEE2007","Mühendislik Matematiği","Engineering Mathematics"],
      [12,"13:00","14:30","D1",4,"EEE4015","EEE4015","Nesnelerin İnternetine Giriş","Introduction to the Internet of Things"],
      [12,"14:45","16:15","D1-D2-D3",3,"EEE3005","EEE3005 / EEE2215","Elektromanyetik Dalgalar","Electromagnetic Waves"],
      [13,"09:30","11:00","D2",4,"EEE4003","EEE4003","Optoelektronik","Optoelectronics"],
      [13,"11:15","12:45","D1",1,"CHM109","CHM109","Genel Kimya","General Chemistry"],
      [13,"13:00","14:30","D1-D2-D3-D4",3,"EEE3009","EEE3009","Sinyaller ve Sistemler","Signals and Systems"],
      [14,"09:30","11:00","D2",4,"EEE4019","EEE4019","Haberleşme Laboratuvarı II","Communications Laboratory II"],
      [14,"13:00","14:30","D4",4,"EEE4009","EEE4009","Mikrodalgalar II","Microwaves II"],
      [15,"09:30","11:00","D2",4,"EEE4005","EEE4005","Optoelektronik Laboratuvarı","Optoelectronics Laboratory"],
      [15,"13:00","14:30","D4",4,"EEE4013","EEE4013","Biyomedikal Mühendisliğine Giriş","Introduction to Biomedical Engineering"]
    ].map(([day, time, endTime, location, year, courseCode, codeLabel, nameTr, nameEn, locationEn = location]) => ({
      id: 'final-2026-fall-' + courseCode.toLowerCase(),
      title: codeLabel + ' · ' + nameTr + ' Finali',
      courseCode, year, date: '2027-01-' + String(day).padStart(2, '0'), time, location,
      finalDetails: {
        enTitle: codeLabel + ' · ' + nameEn + ' Final',
        summary: [
          (endTime ? time + '–' + endTime : time) + ' · Derslik: ' + location,
          (endTime ? time + '–' + endTime : time) + ' · Room: ' + locationEn
        ],
        officialUrl: OFFICIAL_FALL_FINALS_PDF
      }
    }));

    function getCalendarNotice(ev) {
      if (ev.finalDetails) return ev.finalDetails;
      return Object.hasOwn(CALENDAR_NOTICE_DETAILS, ev.id) ? CALENDAR_NOTICE_DETAILS[ev.id] : null;
    }

    function getCalendarEventTitle(ev) {
      return (isEn() && getCalendarNotice(ev)?.enTitle) || ev.title;
    }

    function getCalendarEventDateLabel(ev, fullMonth = false) {
      const [, month, day] = ev.date.split('-').map(Number);
      const endDate = getCalendarNotice(ev)?.endDate;
      const endDay = endDate?.slice(0, 8) === ev.date.slice(0, 8) ? Number(endDate.slice(-2)) : null;
      return `${day}${endDay ? '–' + endDay : ''} ${fullMonth ? getMonthName(month - 1) : getMonthShort(month - 1)}`;
    }

    function compareCalendarEvents(a, b) {
      return a.date.localeCompare(b.date)
        || Number(Boolean(b.finalDetails)) - Number(Boolean(a.finalDetails))
        || (a.time || '99:99').localeCompare(b.time || '99:99');
    }

    function getCalendarEvents() {
      const notices = new Map([...OFFICIAL_CALENDAR_NOTICES, ...OFFICIAL_FALL_FINAL_EXAMS].map(event => [event.id, event]));
      const events = getAcademicEvents().filter(event => !notices.has(event.id));
      return [...events, ...notices.values()].filter(event => {
        if (Array.isArray(event.years)) return event.years.includes(calendarClassYear);
        if (event.year) {
          return Number(event.year) === calendarClassYear;
        }
        if (event.courseCode === 'GENEL') {
          return !event.year || Number(event.year) === calendarClassYear;
        }
        const course = CURRICULUM_COURSES.find(c => c.code === event.courseCode);
        if (course) return Number(course.year) === calendarClassYear;
        const match = (event.courseCode || '').match(/^EEE(\d)/);
        if (match) return Number(match[1]) === calendarClassYear;
        return false;
      }).sort(compareCalendarEvents);
    }

    function getAcademicEvents() {
      if (window.portalEvents) {
        const events = window.portalEvents();
        if (Array.isArray(events) && events.length > 0) return events;
      }
      const raw = localStorage.getItem('anku_academic_events_v5');
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        } catch (_) {}
      }
      return DEFAULT_ACADEMIC_EVENTS;
    }

    function navigateCalendarMonth(delta) {
      calendarViewDate.setMonth(calendarViewDate.getMonth() + delta);
      refreshCalendarWidget();
    }

    function resetCalendarToToday() {
      calendarViewDate = new Date();
      calendarViewDate.setDate(1);
      calendarActiveDateStr = null;
      calendarActiveEventId = null;
      calendarScrollAnchorY = null;
      refreshCalendarWidget();
    }

    function refreshCalendarWidget() {
      const container = document.getElementById('academicCalendarContainer');
      if (container) {
        container.outerHTML = renderCalendarAndAgendaWidget();
        lucide.createIcons();
      }
    }

    function renderCalendarAndAgendaWidget() {
      const allEvents = getCalendarEvents();

      const m1Date = new Date(calendarViewDate);
      const m1Year = m1Date.getFullYear();
      const m1Month = m1Date.getMonth();

      const m2Date = new Date(m1Year, m1Month + 1, 1);
      const m2Year = m2Date.getFullYear();
      const m2Month = m2Date.getMonth();

      const m1Str = `${m1Year}-${String(m1Month + 1).padStart(2, '0')}`;
      const m2Str = `${m2Year}-${String(m2Month + 1).padStart(2, '0')}`;

      const todayDateStr = getTodayDateStr();
      const visibleEvents = allEvents.filter(e => {
        if (!e.date) return false;
        const inVisibleMonths = e.date.startsWith(m1Str) || e.date.startsWith(m2Str);
        const isUpcomingOrToday = e.date >= todayDateStr;
        return inVisibleMonths && isUpcomingOrToday;
      });

      return `
        <div id="academicCalendarContainer" class="admincn-card p-4 sm:p-5 select-none overflow-hidden">
          <div class="calendar-toolbar">
            <button id="calendarClassButton" type="button" data-portal-click="cycleCalendarClass" data-portal-click-args="[]" class="portal-btn calendar-class-button shrink-0" title="${trEn('Sonraki sınıfa geç', 'Switch to next year')}" aria-label="${trEn(`${calendarClassYear}. sınıf takvimi. ${calendarClassYear % 4 + 1}. sınıfa geç`, `${formatClassOrdinal(calendarClassYear)} calendar. Switch to ${formatClassOrdinal(calendarClassYear % 4 + 1)}`)}">
              <i data-lucide="repeat" class="size-3.5 shrink-0"></i><span aria-live="polite">${formatClassOrdinal(calendarClassYear)}</span>
            </button>
            <button type="button" class="portal-btn" data-portal-click="openAcademicTimetable" data-portal-click-args="[]"><i data-lucide="calendar-days" class="size-3.5 shrink-0"></i> <span>${trEn('Akademik Takvim', 'Academic Calendar')}</span></button>
            ${window.portalCanEdit?.() ? '<button type="button" data-portal-click="portalOpenCalendar" data-portal-click-args="[]" class="portal-btn"><i data-lucide="calendar-plus" class="size-3.5 shrink-0"></i> <span>' + trEn('Tarih ekle', 'Add date') + '</span></button>' : ''}
            <a href="${esc(OFFICIAL_FALL_FINALS_PDF)}" target="_blank" rel="noopener noreferrer" class="portal-btn"><i data-lucide="file-text" class="size-3.5 shrink-0"></i><span>${trEn('Final Programı (PDF)', 'Final Schedule (PDF)')}</span></a>
            <a href="assets/calendars/eee_${calendarClassYear}_sinif_ara_sinavlar.ics" download class="portal-btn calendar-export-button" title="${trEn(`${calendarClassYear}. Sınıf Ara Sınav Takvimini Aktar`, `Export ${formatClassOrdinal(calendarClassYear)} Exam Calendar`)}">
              <i data-lucide="calendar-arrow-down" class="size-3.5 shrink-0"></i>
              <span>${trEn('Vize Takvimini Aktar', 'Export Midterms')}</span>
            </a>
          </div>
          <div class="flex flex-col lg:flex-row items-stretch">
            
            <!-- LEFT: 2 MONTHS (or 1 on mobile) - No top border line -->
            <div class="flex-1 flex flex-col justify-between lg:pr-7">
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8">
                
                <!-- Month 1 -->
                ${renderMonthCalendarApple(m1Year, m1Month, false, allEvents)}

                <!-- Month 2 (hidden on mobile) -->
                <div class="hidden lg:block">
                  ${renderMonthCalendarApple(m2Year, m2Month, true, allEvents)}
                </div>

              </div>
            </div>

            <!-- DIVIDER: Soft, slightly darker separator bar (~3px thick, not too thin) -->
            <div class="hidden lg:block w-[3px] bg-black/15 dark:bg-white/10 rounded-full self-stretch my-1 shrink-0"></div>
            <div class="lg:hidden h-[3px] w-full bg-black/15 dark:bg-white/10 rounded-full my-3 shrink-0"></div>

            <!-- RIGHT: CLEAN MINIMAL EVENT ROWS (fixed box height matching 6-week calendar + scroll slider) -->
            <div class="lg:w-[19.75rem] xl:w-[21.75rem] lg:pl-2.5 shrink-0 flex flex-col relative self-stretch">
              <div class="lg:absolute lg:inset-y-0 lg:left-2.5 lg:right-0 flex flex-col overflow-y-auto max-h-[170px] sm:max-h-[200px] lg:max-h-none agenda-scroll-container">
                ${renderMinimalAgendaList(visibleEvents)}
              </div>
            </div>

          </div>
        </div>
      `;
    }

    function renderMonthCalendarApple(year, month, isMonthTwo, allEvents) {
      const todayDateStr = getTodayDateStr();
      const [todayY, todayM, todayD] = todayDateStr.split('-').map(Number);

      const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7; // 0 = Pzt, 6 = Paz
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const prevMonthDays = new Date(year, month, 0).getDate();

      const monthEvents = allEvents.filter(e => e.date && e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));

      // Month Header: Month Name aligned with the first day column
      let headerHtml = '';
      if (!isMonthTwo) {
        headerHtml = `
          <div class="flex items-center justify-between mb-2.5 calendar-month-header select-none">
            <div class="flex items-baseline gap-2">
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-[#ff453a] dark:text-[#ff453a]">
                ${getMonthName(month)}
              </h3>
              <span class="text-xs font-semibold text-muted-foreground/60 font-mono">
                ${year}
              </span>
            </div>

            <div class="flex items-center gap-0.5">
              <button
                type="button"
                data-portal-click="navigateCalendarMonth" data-portal-click-args="[-1]"
                title="${trEn('Önceki Ay', 'Previous Month')}"
                class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="chevron-left" class="size-4"></i>
              </button>
              <button
                type="button"
                data-portal-click="navigateCalendarMonth" data-portal-click-args="[1]"
                title="${trEn('Sonraki Ay', 'Next Month')}"
                class="lg:hidden size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="chevron-right" class="size-4"></i>
              </button>
              <button
                type="button"
                data-portal-click="resetCalendarToToday" data-portal-click-args="[]"
                title="${trEn('Bugüne Dön', 'Back to Today')}"
                class="text-[11px] font-medium px-2 py-0.5 rounded bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition ml-0.5"
              >
                ${trEn('Bugün', 'Today')}
              </button>
            </div>
          </div>
        `;
      } else {
        headerHtml = `
          <div class="flex items-center justify-between mb-2.5 calendar-month-header select-none">
            <div class="flex items-baseline gap-2">
              <h3 class="text-xl sm:text-2xl font-bold tracking-tight text-[#ff453a] dark:text-[#ff453a]">
                ${getMonthName(month)}
              </h3>
              <span class="text-xs font-semibold text-muted-foreground/60 font-mono">
                ${year}
              </span>
            </div>

            <div class="flex items-center gap-0.5">
              <button
                type="button"
                data-portal-click="navigateCalendarMonth" data-portal-click-args="[1]"
                title="${trEn('Sonraki Ay', 'Next Month')}"
                class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="chevron-right" class="size-4"></i>
              </button>
            </div>
          </div>
        `;
      }

      // Weekdays: M T W T F S S in photo -> P S Ç P C C P (aligned with calendar-month-header)
      const weekdayLetters = isEn() ? ['M', 'T', 'W', 'T', 'F', 'S', 'S'] : ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'];
      const weekdaysHtml = `
        <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-muted-foreground/60 mb-2 select-none">
          ${weekdayLetters.map((l, idx) => {
            const isWknd = (idx === 5 || idx === 6);
            return `<div class="${isWknd ? 'calendar-weekend-day font-medium' : ''}">${l}</div>`;
          }).join('')}
        </div>
      `;

      // Days Grid
      let daysHtml = '<div class="grid grid-cols-7 gap-y-1 gap-x-1 sm:gap-x-1.5 text-center content-start select-none">';

      // Pad previous month days (Soluk / Faded)
      for (let i = firstDayIndex - 1; i >= 0; i--) {
        const d = prevMonthDays - i;
        daysHtml += `<div class="aspect-square flex items-center justify-center text-xs sm:text-sm font-medium calendar-other-month">${d}</div>`;
      }

      // Current month days
      for (let d = 1; d <= daysInMonth; d++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const dayEvs = monthEvents.filter(e => e.date === dateStr);
        const isToday = (dateStr === todayDateStr);
        const isPast = (dateStr < todayDateStr);

        if (isToday) {
          // USER REQUEST: "bugünü gösteren günü ayların yazıldığı renkte önemli günlerdeki gibi işaretle"
          if (dayEvs.length > 0) {
            daysHtml += `
              <div class="aspect-square flex items-center justify-center">
                <button
                  type="button"
                  class="calendar-day-cell size-7 sm:size-7.5 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm transition-transform hover:scale-110 cursor-default calendar-today-with-event"
                  style="background-color: #ff453a; color: #ffffff;"
                  data-date="${dateStr}"
                  data-portal-mouseenter="handleCalendarDayHover" data-portal-mouseenter-args="[{&quot;$context&quot;:&quot;element&quot;}, ${jsArg(dateStr)}]"
                  data-portal-mouseleave="handleCalendarDayLeave" data-portal-mouseleave-args="[]"
                  aria-label="${d} ${getMonthName(month)} (${trEn('Bugün', 'Today')}), ${dayEvs.length} ${trEn('sınav/etkinlik', 'exams/events')}, ${esc(dayEvs.map(getCalendarEventTitle).join(', '))}"
                >
                  ${d}
                </button>
              </div>
            `;
          } else {
            daysHtml += `
              <div class="aspect-square flex items-center justify-center">
                <span
                  class="size-7 sm:size-7.5 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm shadow-sm select-none"
                  style="background-color: #ff453a; color: #ffffff;"
                  title="${trEn('Bugün', 'Today')} (${d} ${getMonthName(month)})"
                >
                  ${d}
                </span>
              </div>
            `;
          }
        } else if (dayEvs.length > 0) {
          daysHtml += `
            <div class="aspect-square flex items-center justify-center">
              <button
                type="button"
                class="calendar-day-cell size-7 sm:size-7.5 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-transform hover:scale-110 cursor-default calendar-important-day"
                data-date="${dateStr}"
                data-portal-mouseenter="handleCalendarDayHover" data-portal-mouseenter-args="[{&quot;$context&quot;:&quot;element&quot;}, ${jsArg(dateStr)}]"
                data-portal-mouseleave="handleCalendarDayLeave" data-portal-mouseleave-args="[]"
                aria-label="${d} ${getMonthName(month)}${isPast ? ' (' + trEn('Geçmiş', 'Past') + ')' : ''}, ${dayEvs.length} ${trEn('sınav/etkinlik', 'exams/events')}, ${esc(dayEvs.map(getCalendarEventTitle).join(', '))}"
              >
                ${d}
              </button>
            </div>
          `;
        } else {
          // Regular day (weekdays bright, weekends softer for instant visual distribution)
          const colIndex = (firstDayIndex + d - 1) % 7;
          const isWeekend = (colIndex === 5 || colIndex === 6);
          const dayTextClass = isWeekend
            ? 'calendar-weekend-day font-medium'
            : 'text-foreground/90 font-semibold';

          daysHtml += `
            <div class="aspect-square flex items-center justify-center">
              <span class="size-7 sm:size-7.5 rounded-full flex items-center justify-center text-xs sm:text-sm ${dayTextClass}">
                ${d}
              </span>
            </div>
          `;
        }
      }

      // Pad next month days to complete 6 weeks (exactly 42 cells = 6 rows)
      const totalRendered = firstDayIndex + daysInMonth;
      const remaining = 42 - totalRendered;
      for (let d = 1; d <= remaining; d++) {
        daysHtml += `<div class="aspect-square flex items-center justify-center text-xs sm:text-sm font-medium calendar-other-month">${d}</div>`;
      }

      daysHtml += '</div>';

      return `
        <div class="flex flex-col">
          ${headerHtml}
          ${weekdaysHtml}
          ${daysHtml}
        </div>
      `;
    }

    function renderMinimalAgendaList(visibleEvents) {
      if (visibleEvents.length === 0) {
        return `
          <div class="py-8 text-center text-xs text-muted-foreground flex-1 flex items-center justify-center">
            ${trEn('Planlanmış sınav veya etkinlik bulunmuyor.', 'No scheduled exams or events.')}
          </div>
        `;
      }

      return `
        <div class="space-y-1.5 flex flex-col justify-start">
          ${visibleEvents.map(ev => {
            const notice = getCalendarNotice(ev);

            return `
              <div
                id="agenda-item-${esc(ev.id)}"
                data-date="${esc(ev.date)}"
                data-event-id="${esc(ev.id)}"
                data-portal-mouseenter="handleCalendarDayHover" data-portal-mouseenter-args="[{&quot;$context&quot;:&quot;element&quot;}, ${jsArg(ev.date)}]"
                data-portal-mouseleave="handleCalendarDayLeave" data-portal-mouseleave-args="[]"
                class="event-agenda-item flex ${notice ? 'items-start' : 'items-center'} gap-1.5 py-1.5 px-1 rounded-md hover:bg-muted/50 transition cursor-default outline-none select-none"
              >
                <!-- Event date -->
                <span
                  class="pointer-events-none inline-flex items-center justify-center px-1.5 py-0.5 sm:py-1 calendar-event-date text-[11px] shrink-0 leading-snug"
                >
                  ${esc(getCalendarEventDateLabel(ev))}
                </span>

                <!-- Event Title -->
                <div class="pointer-events-none flex-1 calendar-event-copy">
                  <span class="font-medium text-foreground text-xs leading-snug ${notice ? 'calendar-event-wrap' : 'block truncate'}">
                    ${esc(getCalendarEventTitle(ev))}
                  </span>
                  ${notice ? `<p class="calendar-event-summary">${esc(trEn(...notice.summary))}</p>` : ''}
                  ${notice?.officialUrl ? `<a class="pointer-events-auto calendar-event-summary inline-block underline underline-offset-2" href="${esc(notice.officialUrl)}" target="_blank" rel="noopener noreferrer">${trEn('Resmî duyuru', 'Official announcement')}</a>` : ''}
                </div>

                <!-- Time (if present) -->
                ${ev.time ? `
                  <span class="pointer-events-none text-xs text-muted-foreground font-mono shrink-0">
                    ${esc(ev.time)}
                  </span>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    function handleAgendaItemClick() {}

    function handleCalendarDayHover(eventOrEl, dateStr) {
      clearTimeout(calendarPopoverHideTimer);
      const targetCell = (eventOrEl instanceof Element && eventOrEl.isConnected && eventOrEl.classList.contains('calendar-day-cell') ? eventOrEl : null)
        || document.querySelector(`.calendar-day-cell[data-date="${dateStr}"]`);
      clearCalendarDateHighlight();
      document.querySelectorAll(`.calendar-day-cell[data-date="${CSS.escape(dateStr)}"], .event-agenda-item[data-date="${CSS.escape(dateStr)}"]`)
        .forEach(element => element.classList.add('calendar-date-highlight'));
      if (targetCell) {
        showCalendarDayPopover(targetCell, dateStr, false, null);
      }
    }

    function clearCalendarDateHighlight() {
      document.querySelectorAll('.calendar-date-highlight')
        .forEach(element => element.classList.remove('calendar-date-highlight'));
    }

    function handleCalendarDayLeave() {
      clearCalendarDateHighlight();
      clearTimeout(calendarPopoverHideTimer);
      calendarPopoverHideTimer = setTimeout(() => {
        hideCalendarDayPopover(false);
      }, 80);
    }

    function handleCalendarDayClick() {}

    let calendarDayPopoverEl = null;
    let calendarDayPopoverOpen = false;

    function getCalendarDayPopover() {
      if (!calendarDayPopoverEl || !calendarDayPopoverEl.isConnected) {
        calendarDayPopoverEl = document.getElementById('calendarDayPopover');
      }
      return calendarDayPopoverEl;
    }

    function showCalendarDayPopover(targetEl, dateStr, isPinned, highlightedEventId = null) {
      const popover = getCalendarDayPopover();
      if (!popover) return;

      // Always resolve to an active, connected DOM cell
      const cell = (targetEl instanceof Element && targetEl.isConnected && targetEl.classList.contains('calendar-day-cell') ? targetEl : null)
        || document.querySelector(`.calendar-day-cell[data-date="${dateStr}"]`)
        || (targetEl instanceof Element && targetEl.isConnected ? targetEl : null);
      if (!cell || !cell.isConnected) return;

      const events = getCalendarEvents().filter(e => e.date === dateStr);
      if (events.length === 0) {
        hideCalendarDayPopover(false);
        return;
      }

      const todayDateStr = getTodayDateStr();
      const isPast = (dateStr < todayDateStr);
      const isToday = (dateStr === todayDateStr);

      const [y, m, d] = dateStr.split('-').map(Number);
      const dateObj = new Date(y, m - 1, d);
      const dayOfWeekIndex = (dateObj.getDay() + 6) % 7;
      const dayOfWeek = getDayName(dayOfWeekIndex);
      const monthName = getMonthName(m - 1);

      popover.innerHTML = `
        <div class="p-2.5 sm:p-3 space-y-2 text-xs">
          <div class="flex items-center justify-between border-b border-border/60 pb-1.5 text-[11px] font-semibold text-muted-foreground gap-2">
            <span class="truncate">${d} ${monthName}, ${dayOfWeek} ${isToday ? '<span class="text-[10px] text-[#ff453a] font-bold ml-1">(' + trEn('Bugün', 'Today') + ')</span>' : (isPast ? '<span class="text-[10px] text-muted-foreground/75 font-normal ml-1">(' + trEn('Geçmiş', 'Past') + ')</span>' : '')}</span>
          </div>
          <div class="space-y-1.5">
            ${events.map(ev => {
              const notice = getCalendarNotice(ev);
              const location = (isEn() && notice?.enLocation) || ev.location;
              const solid = isPast ? { bg: '#71717a' } : { bg: getCourseSolidColor(ev.courseCode, ev) === HOMEWORK_SOLID_COLOR ? HOMEWORK_SOLID_COLOR.bg : 'var(--exam-ring)' };
              return `
                <div class="space-y-0.5 rounded px-1.5 py-1 transition">
                  <div class="flex items-start justify-between gap-2">
                    <span class="font-medium text-foreground flex items-start gap-1.5 text-xs calendar-event-copy">
                      <span class="size-2 rounded-full shrink-0 calendar-event-dot" style="background-color: ${solid.bg}"></span>
                      <span class="calendar-event-wrap">${esc(getCalendarEventTitle(ev))}</span>
                    </span>
                    ${ev.time ? `<span class="text-[11px] text-muted-foreground font-mono shrink-0 font-medium">${esc(ev.time)}</span>` : ''}
                  </div>
                  ${notice?.endDate ? `<p class="calendar-event-detail">${esc(getCalendarEventDateLabel(ev, true))}</p>` : ''}
                  ${notice ? `<p class="calendar-event-detail">${esc(trEn(...notice.summary))}</p>` : ''}
                  ${location ? `<p class="calendar-event-detail">${esc(location)}</p>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      popover.style.visibility = '';
      popover.classList.add('is-open');
      calendarDayPopoverOpen = true;
      lucide.createIcons({ root: popover });

      // Calculate dynamic positioning relative to the cell
      const cellRect = cell.getBoundingClientRect();
      const hasLayout = (cellRect.width > 0 || cellRect.height > 0);

      if (hasLayout) {
        const popoverWidth = popover.offsetWidth || 240;
        const popoverHeight = popover.offsetHeight || 80;

        // Perfectly center horizontally over the cell
        const cellCenterX = cellRect.left + (cellRect.width / 2);
        let left = cellCenterX - (popoverWidth / 2);

        // Clamp horizontally to stay within viewport with padding
        const padding = 12;
        const maxLeft = Math.max(padding, window.innerWidth - popoverWidth - padding);
        left = Math.max(padding, Math.min(left, maxLeft));

        // Position vertically: right above the cell with an 8px gap
        let top = cellRect.top - popoverHeight - 8;
        let isAbove = true;

        // If not enough space above, flip below the cell
        if (top < padding) {
          top = cellRect.bottom + 8;
          isAbove = false;
        }

        popover.style.transformOrigin = isAbove ? 'bottom center' : 'top center';
        popover.style.left = `${Math.round(left)}px`;
        popover.style.top = `${Math.round(top)}px`;
      }
    }

    function hideCalendarDayPopover(clearPinned = false) {
      if (clearPinned && (calendarActiveDateStr || calendarActiveEventId)) {
        calendarActiveDateStr = null;
        calendarActiveEventId = null;
        calendarScrollAnchorY = null;
      }
      calendarDayPopoverOpen = false;
      const popover = getCalendarDayPopover();
      if (popover) {
        popover.classList.remove('is-open');
        popover.style.visibility = '';
      }
    }

    function handleCalendarScroll() {
      if (!calendarDayPopoverOpen && !calendarActiveDateStr) {
        const popover = calendarDayPopoverEl;
        if (!popover || !popover.isConnected || !popover.classList.contains('is-open')) {
          calendarScrollAnchorY = null;
          return;
        }
      }
      const popover = getCalendarDayPopover();
      if (!popover || !popover.classList.contains('is-open')) {
        calendarDayPopoverOpen = false;
        calendarScrollAnchorY = null;
        return;
      }
      hideCalendarDayPopover(false);
    }

    window.addEventListener('scroll', handleCalendarScroll, { capture: true, passive: true });

    // Auto-hiding vertical scroll indicator (visible only during vertical scroll, quick 100% -> 0% fade out)
    let windowScrollThumb = null;
    let windowScrollHideTimer = null;
    let windowScrollRafId = 0;
    let windowScrollVisible = false;
    let windowThumbHeight = -1;
    let windowScrollMetrics = null;
    let scrollResizeEpoch = 0;
    let lastWindowScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const elementScrollStateMap = new WeakMap();

    const invalidateScrollMetrics = () => {
      windowScrollMetrics = null;
      scrollResizeEpoch += 1;
    };
    window.addEventListener('resize', invalidateScrollMetrics, { passive: true });
    if (typeof window.ResizeObserver === 'function' && document.documentElement) {
      new window.ResizeObserver(invalidateScrollMetrics).observe(document.documentElement);
    }

    function flushWindowScroll() {
      windowScrollRafId = 0;
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      if (scrollTop === lastWindowScrollTop) return;
      lastWindowScrollTop = scrollTop;

      if (!windowScrollVisible || !windowScrollMetrics) {
        const scrollHeight = Math.max(docEl.scrollHeight, document.body ? document.body.scrollHeight : 0);
        const clientHeight = window.innerHeight || docEl.clientHeight;
        if (scrollHeight <= clientHeight + 2) {
          windowScrollMetrics = null;
          return;
        }
        const trackHeight = Math.max(32, clientHeight - 8);
        const thumbHeight = Math.max(32, Math.round((clientHeight / scrollHeight) * trackHeight));
        const maxScroll = Math.max(1, scrollHeight - clientHeight);
        windowScrollMetrics = { scrollHeight, clientHeight, trackHeight, thumbHeight, maxScroll };
      }

      const { trackHeight, thumbHeight, maxScroll } = windowScrollMetrics;

      if ((!windowScrollThumb || !windowScrollThumb.isConnected) && document.body) {
        windowScrollThumb = document.createElement('div');
        windowScrollThumb.setAttribute('aria-hidden', 'true');
        windowScrollThumb.className = 'portal-scroll-thumb portal-scroll-thumb-window';
        windowThumbHeight = -1;
        windowScrollVisible = false;
        document.body.appendChild(windowScrollThumb);
      }
      if (!windowScrollThumb) return;

      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const thumbTop = 4 + ratio * (trackHeight - thumbHeight);

      if (thumbHeight !== windowThumbHeight) {
        windowScrollThumb.style.height = `${thumbHeight}px`;
        windowThumbHeight = thumbHeight;
      }
      windowScrollThumb.style.transform = `translate3d(0, ${thumbTop.toFixed(1)}px, 0)`;
      if (!windowScrollVisible) {
        windowScrollThumb.classList.add('is-scrolling');
        windowScrollVisible = true;
      }

      clearTimeout(windowScrollHideTimer);
      windowScrollHideTimer = setTimeout(() => {
        windowScrollThumb?.classList.remove('is-scrolling');
        windowScrollVisible = false;
        windowScrollMetrics = null;
      }, 200);
    }

    function flushElementScroll(target, state) {
      state.rafId = 0;
      if (!target.isConnected) {
        clearTimeout(state.timer);
        state.timer = null;
        state.visible = false;
        state.metrics = null;
        return;
      }

      const scrollTop = target.scrollTop;
      if (scrollTop === state.lastScrollTop) return;
      state.lastScrollTop = scrollTop;

      if (!state.visible || !state.metrics || state.resizeEpoch !== scrollResizeEpoch) {
        const scrollHeight = target.scrollHeight;
        const clientHeight = target.clientHeight;
        if (scrollHeight <= clientHeight + 2) {
          state.metrics = null;
          return;
        }
        const trackTop = target.offsetTop + 4;
        const trackHeight = Math.max(24, clientHeight - 8);
        const thumbHeight = Math.max(24, Math.round((clientHeight / scrollHeight) * trackHeight));
        const maxScroll = Math.max(1, scrollHeight - clientHeight);
        state.metrics = { scrollHeight, clientHeight, trackTop, trackHeight, thumbHeight, maxScroll };
        state.resizeEpoch = scrollResizeEpoch;
      }

      const { trackTop, trackHeight, thumbHeight, maxScroll } = state.metrics;
      const host = target.parentElement;
      if (!host) return;
      if (!state.thumb || !state.thumb.isConnected) {
        state.thumb = document.createElement('div');
        state.thumb.setAttribute('aria-hidden', 'true');
        state.thumb.className = 'portal-scroll-thumb';
        state.lastThumbHeight = -1;
        state.visible = false;
        host.appendChild(state.thumb);
      }

      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const thumbTop = trackTop + ratio * (trackHeight - thumbHeight);

      if (thumbHeight !== state.lastThumbHeight) {
        state.thumb.style.height = `${thumbHeight}px`;
        state.lastThumbHeight = thumbHeight;
      }
      state.thumb.style.transform = `translate3d(0, ${thumbTop.toFixed(1)}px, 0)`;
      if (!state.visible) {
        state.thumb.classList.add('is-scrolling');
        state.visible = true;
      }

      clearTimeout(state.timer);
      state.timer = setTimeout(() => {
        state.thumb?.classList.remove('is-scrolling');
        state.visible = false;
        state.metrics = null;
      }, 200);
    }

    function handleTransientVerticalScroll(e) {
      const target = e.target;
      const isDocScroll = (target === document || target === document.documentElement || target === document.body || target === window);

      if (isDocScroll) {
        if (!windowScrollRafId) {
          if (typeof window.requestAnimationFrame === 'function') {
            windowScrollRafId = window.requestAnimationFrame(flushWindowScroll);
          } else {
            flushWindowScroll();
          }
        }
        return;
      }

      if (target instanceof HTMLElement && target.matches('[data-slot="sidebar-content"], .agenda-scroll-container')) {
        let state = elementScrollStateMap.get(target);
        if (!state) {
          state = {
            thumb: null,
            timer: null,
            rafId: 0,
            lastScrollTop: 0,
            lastThumbHeight: -1,
            visible: false,
            metrics: null,
            resizeEpoch: -1,
          };
          elementScrollStateMap.set(target, state);
        }

        if (!state.rafId) {
          if (typeof window.requestAnimationFrame === 'function') {
            state.rafId = window.requestAnimationFrame(() => flushElementScroll(target, state));
          } else {
            flushElementScroll(target, state);
          }
        }
      }
    }

    window.addEventListener('scroll', handleTransientVerticalScroll, { capture: true, passive: true });

    // Automatic live date & time reading and auto-refresh across midnight / tab focus
    let calendarLastKnownDateStr = getTodayDateStr();

    function checkCalendarDateAutoRefresh() {
      const currentDateStr = getTodayDateStr();
      if (currentDateStr !== calendarLastKnownDateStr) {
        calendarLastKnownDateStr = currentDateStr;
        refreshCalendarWidget();
      }
    }

    // Check every 30 seconds for date roll-over (midnight)
    setInterval(checkCalendarDateAutoRefresh, 30000);

    // Also check immediately when tab gains focus or visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkCalendarDateAutoRefresh();
      }
    });
    window.addEventListener('focus', checkCalendarDateAutoRefresh);

    const bannerClockFormat = new Intl.DateTimeFormat('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });

    const bannerDateFormat = new Intl.DateTimeFormat('tr-TR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });

    function updateBannerClock() {
      const clock = $('portalBannerClock');
      if (!clock) return;

      const now = new Date();
      const time = bannerClockFormat.format(now);
      if (clock.dateTime !== time) {
        const [hours, minutes] = time.split(':');
        clock.firstElementChild.textContent = hours;
        clock.lastElementChild.textContent = minutes;
        clock.dateTime = time;
        $('portalBannerDate').textContent = bannerDateFormat.format(now);
      }
    }

    setInterval(updateBannerClock, 1000);

    // ================= RENDER HOME VIEW =================
    function renderWelcomeHub() {
      const container = $('courseHubView');
      const courses = (driveTree || []).filter(n => realMime(n) === FOLDER_MIME);
      const allFilesFlat = collectAllFiles(driveTree);

      container.innerHTML = `
        <!-- HOME BANNER -->
        <div class="portal-hero px-4 py-3 sm:px-5 sm:py-3.5 flex items-center gap-3 sm:gap-4">
          <div class="min-w-0 flex-1">
            <h1 class="portal-brand-lockup" aria-label="ANKU EEE Portal">ANKU EEE Portal</h1>
          </div>
          <div class="portal-banner-clock">
            <time id="portalBannerClock"><span></span><span class="portal-clock-colon">:</span><span></span></time>
            <span id="portalBannerDate" class="portal-clock-date"></span>
          </div>
        </div>

        <nav aria-label="${trEn('Hızlı erişim', 'Quick access')}" class="grid grid-cols-2 gap-4 md:hidden">
          <button type="button" data-portal-click="openCourseNavigation" data-portal-click-args="[]" aria-controls="sidebar"
            class="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl border border-border bg-card px-2 py-3 text-xs font-medium text-foreground shadow-sm hover:bg-muted active:bg-muted transition">
            <i data-lucide="book-open" class="size-4 shrink-0 text-muted-foreground"></i>
            <span class="min-w-0 leading-tight">${trEn('Dersler', 'Courses')}</span>
          </button>
          <button type="button" data-portal-click="goToStaffPage" data-portal-click-args="[]"
            class="inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl border border-border bg-card px-2 py-3 text-xs font-medium text-foreground shadow-sm hover:bg-muted active:bg-muted transition">
            <i data-lucide="users" class="size-4 shrink-0 text-muted-foreground"></i>
            <span class="min-w-0 leading-tight">${trEn('Öğretim Görevlileri', 'Academic Staff')}</span>
          </button>
        </nav>

        <!-- ACADEMIC CALENDAR & AGENDA WIDGET -->
        ${renderCalendarAndAgendaWidget()}

        <!-- ALL MATERIALS TABLE -->
        <div id="allMaterialsSection" class="admincn-card overflow-hidden">
          <div class="px-5 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 class="text-sm font-semibold">${trEn('Tüm Materyaller', 'All Materials')}</h2>
            <div class="flex flex-wrap items-center gap-2">
              <div class="relative">
                <i data-lucide="search" class="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"></i>
                <input
                  id="datatableSearchInput"
                  type="text"
                  value="${esc(tableSearchQuery)}"
                  data-portal-input="handleTableSearch" data-portal-input-args="[{&quot;$context&quot;:&quot;value&quot;}]"
                  placeholder="${trEn('Dosya ara...', 'Search files...')}"
                  class="h-8 w-44 sm:w-56 rounded-md bg-background border border-input pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring/40"
                >
              </div>
              <select
                id="datatableCourseSelect"
                data-portal-change="handleTableCourseFilter" data-portal-change-args="[{&quot;$context&quot;:&quot;value&quot;}]"
                class="h-8 rounded-md bg-background border border-input px-2.5 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring/40"
              >
                <option value="ALL" ${tableCourseFilter === 'ALL' ? 'selected' : ''}>${trEn('Tüm Dersler', 'All Courses')}</option>
                ${courses.map(c => {
                  const code = c.name.toUpperCase().trim();
                  return `<option value="${esc(code)}" ${tableCourseFilter === code ? 'selected' : ''}>${esc(code)}</option>`;
                }).join('')}
              </select>
            </div>
          </div>

          <div id="admincnDataTableBody">
            ${renderDataTableContent(allFilesFlat)}
          </div>
        </div>
      `;
      updateBannerClock();

      lucide.createIcons();
      window.portalIntro?.ready();
    }

    // ================= RENDER ACADEMIC STAFF HUB (ÖĞRETİM GÖREVLİLERİ) =================
    function getStaffInitials(name) {
      return String(name || '')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0]?.toUpperCase() || '')
        .join('');
    }

    function renderStaffCard(staff, isHighlighted = false) {
      const fullNameWithTitle = formatStaffFullName(staff);
      const initials = getStaffInitials(staff.name);
      const isChair = staff.role === 'Bölüm Başkanı';
      const roleStyle = isChair ? 'staff-role-chair' : staff.role?.includes('Başkan Yardımcısı') ? 'staff-role-deputy' : '';
      const roleBadge = staff.role ? `<span class="staff-role ${roleStyle}">${esc(formatStaffRole(staff.role))}</span>` : '';

      const renderContact = (value, href, icon, actionLabel, copyLabel) => `
        <div class="staff-contact">
          <a href="${esc(href)}" title="${actionLabel}" aria-label="${actionLabel}: ${esc(value)}">
            <i data-lucide="${icon}" class="size-3.5 shrink-0"></i>
            <span class="staff-contact-text">${esc(value)}</span>
            ${icon === 'mail' ? '<i data-lucide="send" class="staff-send size-3.5 shrink-0"></i>' : ''}
          </a>
          <button type="button" class="staff-copy" title="${copyLabel}" aria-label="${copyLabel}"
            data-portal-click="copyInstructorEmail" data-portal-click-args="[${jsArg(value)}, {&quot;$context&quot;:&quot;element&quot;}]">
            <i data-lucide="copy" class="size-3.5" aria-hidden="true"></i>
          </button>
          <span class="sr-only staff-copy-status" role="status"></span>
        </div>
      `;

      const coursesHtml = (staff.courses && staff.courses.length > 0)
        ? staff.courses.map(code => {
            const cMeta = courseMetadata[code] || CURRICULUM_MAP.get(code) || { name: code };
            const [darkAccent, lightAccent] = COURSE_PAGE_PALETTE[code] || [];
            return `
              <button
                type="button"
                data-portal-click="selectCourseByCode" data-portal-click-args="[${jsArg(code)}]"
                title="${esc(code)} — ${esc(formatCourseDisplayName(code, cMeta.name))} ${trEn('ders sayfasına git', 'go to course page')}"
                class="staff-course font-mono" ${darkAccent ? `style="--staff-course-dark: ${darkAccent}; --staff-course-light: ${lightAccent};"` : ''}
              >
                <i data-lucide="book-open" class="size-3 shrink-0 opacity-75"></i>
                <span>${esc(code)}</span>
              </button>
            `;
          }).join('')
        : `<span class="text-[11px] text-muted-foreground italic">${trEn('Teknik Seçmeli / Lisansüstü Dersler', 'Technical Electives / Graduate Courses')}</span>`;

      return `
        <div
          id="staff-card-${esc(staff.id)}"
          class="admincn-card staff-card ${isChair ? 'staff-card-chair' : ''} ${isHighlighted ? 'staff-card-highlighted' : ''}"
        >
          <div class="space-y-3.5">
            <!-- Header: Photo + Title & Name + Role Badge -->
            <div class="flex items-start gap-3.5">
              <div class="staff-photo relative size-16 sm:size-[68px] rounded-xl overflow-hidden bg-muted shrink-0 flex items-center justify-center font-mono">
                ${staff.photo ? `
                  <img
                    src="${esc(safeImage(staff.photo))}"
                    alt="${esc(fullNameWithTitle)}"
                    loading="lazy"
                    class="size-full object-cover"
                    data-portal-error="imageFallback" data-portal-error-args="[{&quot;$context&quot;:&quot;element&quot;}]"
                  />
                  <span class="hidden text-sm font-bold text-muted-foreground select-none">${esc(initials)}</span>
                ` : `
                  <span class="text-sm font-bold text-muted-foreground select-none">${esc(initials)}</span>
                `}
              </div>

              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="staff-title">${esc(formatStaffTitle(staff.title))}</span>
                  ${roleBadge}
                </div>
                <h3 class="staff-name">
                  ${esc(staff.name)}
                </h3>

                <!-- External Profile Links (AVESİS / Kişisel Sayfa) -->
                <div class="flex flex-wrap items-center gap-2 pt-0.5">
                  ${staff.avesisUrl ? `
                    <a
                      href="${esc(safeLink(staff.avesisUrl))}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="staff-profile"
                    >
                      <i data-lucide="graduation-cap" class="size-3"></i>
                      <span>AVESİS</span>
                      <i data-lucide="external-link" class="size-2.5"></i>
                    </a>
                  ` : ''}
                  ${staff.personalUrl ? `
                    <a
                      href="${esc(safeLink(staff.personalUrl))}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="staff-profile"
                    >
                      <i data-lucide="globe" class="size-3"></i>
                      <span>${trEn('Bölüm Profili', 'Department Profile')}</span>
                      <i data-lucide="external-link" class="size-2.5"></i>
                    </a>
                  ` : ''}
                </div>
              </div>
            </div>

            <div class="staff-divider space-y-1.5 pt-2">
              ${staff.email ? renderContact(staff.email, 'mailto:' + staff.email, 'mail', 'E-posta gönder', 'E-posta adresini kopyala') : `
                <div class="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <i data-lucide="mail" class="size-3.5 shrink-0"></i>
                  <span>${trEn('E-posta belirtilmemiş', 'No email provided')}</span>
                </div>`}
              ${staff.phone ? renderContact(staff.phone, 'tel:' + staff.phone.replace(/[^+\d]/g, ''), 'phone', 'Telefonla ara', 'Telefon numarasını kopyala') : ''}
            </div>
          </div>

          <!-- Courses Taught / Assisted (Clickable Course Code Badges -> Course Page) -->
          <div class="staff-divider pt-2.5 space-y-1.5">
            <div class="text-xs font-medium text-muted-foreground flex items-center justify-between">
              <span>${staff.category === 'assistant' ? trEn('Desteklediği Lab / Dersler', 'Assisted Labs / Courses') : trEn('Verdiği Dersler', 'Courses Taught')}</span>
              ${staff.courses && staff.courses.length > 0 ? `<span class="font-mono text-[10px]">${staff.courses.length} ${trEn('ders', 'courses')}</span>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              ${coursesHtml}
            </div>
          </div>
        </div>
      `;
    }

    window.setStaffCategoryFilter = function(cat) {
      staffCategoryFilter = cat;
      renderStaffHub(null);
    };

    window.handleStaffSearch = function(val) {
      staffSearchQuery = val;
      const gridContainer = $('staffCardsSectionsContainer');
      if (gridContainer) {
        gridContainer.innerHTML = renderStaffSectionsContent(highlightedStaffId);
        lucide.createIcons();
      }
    };

    function renderStaffSectionsContent(highlightId = null) {
      const q = staffSearchQuery.trim().toLowerCase();

      const filteredStaff = STAFF_DATA.filter(s => {
        if (staffCategoryFilter === 'faculty' && s.category !== 'faculty') return false;
        if (staffCategoryFilter === 'assistant' && s.category !== 'assistant') return false;
        if (staffCategoryFilter === 'parttime' && s.category !== 'parttime' && s.category !== 'service') return false;

        if (!q) return true;
        const full = `${s.title} ${formatStaffTitle(s.title)} ${s.name} ${s.role} ${formatStaffRole(s.role)} ${s.email} ${(s.courses || []).join(' ')}`.toLowerCase();
        return full.includes(q);
      });

      if (filteredStaff.length === 0) {
        return `
          <div class="admincn-card p-10 text-center text-xs text-muted-foreground">
            ${trEn('Arama kriterlerine uygun öğretim görevlisi bulunamadı.', 'No staff members match your search.')}
          </div>
        `;
      }

      const groups = [
        {
          key: 'faculty',
          title: trEn('Bölüm Öğretim Üyeleri', 'Department Faculty'),
          subtitle: trEn('Bölüm Başkanı, Bölüm Başkan Yardımcıları ve Kadrolu Öğretim Üyeleri', 'Department Chair, Vice Chairs and Tenured Faculty'),
          icon: 'award',
          items: filteredStaff.filter(s => s.category === 'faculty')
        },
        {
          key: 'assistant',
          title: trEn('Araştırma Görevlileri', 'Research Assistants'),
          subtitle: trEn('Laboratuvar, uygulama ve araştırma görevlileri', 'Laboratory, tutorial and research assistants'),
          icon: 'microscope',
          items: filteredStaff.filter(s => s.category === 'assistant')
        },
        {
          key: 'parttime',
          title: trEn('Yarı Zamanlı & Servis Dersleri Öğretim Elemanları', 'Part-Time & Service Course Instructors'),
          subtitle: trEn('Görevli öğretim üyeleri, yarı zamanlı akademisyenler ve fakülte servis dersi hocaları', 'Visiting faculty, part-time academics and faculty service course instructors'),
          icon: 'briefcase',
          items: filteredStaff.filter(s => s.category === 'parttime' || s.category === 'service')
        }
      ].filter(g => g.items.length > 0);

      return groups.map(group => `
        <section class="space-y-3">
          <div class="staff-section-heading pb-2">
            <div>
              <h2 class="staff-section-title flex flex-wrap items-center gap-2">
                <i data-lucide="${group.icon}" class="size-4 text-muted-foreground"></i>
                <span>${esc(group.title)}</span>
                <span class="rounded-full bg-muted px-2 py-0.5 text-xs font-mono font-medium text-muted-foreground">${group.items.length}</span>
              </h2>
              <p class="text-xs text-muted-foreground mt-0.5">${esc(group.subtitle)}</p>
            </div>
          </div>
          <div class="staff-grid">
            ${group.items.map(s => renderStaffCard(s, s.id === highlightId)).join('')}
          </div>
        </section>
      `).join('');
    }

    function renderStaffHub(highlightId = null) {
      const container = $('courseHubView');
      if (!container) return;

      const counts = {
        ALL: STAFF_DATA.length,
        faculty: STAFF_DATA.filter(s => s.category === 'faculty').length,
        assistant: STAFF_DATA.filter(s => s.category === 'assistant').length,
        parttime: STAFF_DATA.filter(s => s.category === 'parttime' || s.category === 'service').length
      };

      const filterTabs = [
        { id: 'ALL', label: trEn('Tümü', 'All'), count: counts.ALL },
        { id: 'faculty', label: trEn('Öğretim Üyeleri', 'Faculty'), count: counts.faculty },
        { id: 'assistant', label: trEn('Araştırma Görevlileri', 'Research Assistants'), count: counts.assistant },
        { id: 'parttime', label: trEn('Yarı Zamanlı & Servis', 'Part-Time & Service'), count: counts.parttime }
      ];

      container.innerHTML = `
        <div class="staff-page space-y-6">
        <div class="admincn-card staff-hero">
          <div class="staff-hero-top">
            <h1 class="staff-hero-title">
              ${trEn('Öğretim Görevlileri ve Akademik Kadro', 'Academic Staff & Faculty')}
            </h1>

            <div class="staff-hero-controls flex flex-wrap items-center gap-2">
              <div class="relative flex-1 sm:flex-initial">
                <i data-lucide="search" class="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                <input
                  id="staffSearchInput"
                  type="text"
                  value="${esc(staffSearchQuery)}"
                  data-portal-input="handleStaffSearch" data-portal-input-args="[{&quot;$context&quot;:&quot;value&quot;}]"
                  placeholder="${trEn('İsim, ünvan, ders kodu ara...', 'Search name, title, course code...')}"
                  class="staff-ghost h-8 w-full sm:w-56 rounded-md pl-8 pr-3 text-xs" aria-label="Akademik kadroda ara"
                />
              </div>
              <a
                href="https://eee.ankara.edu.tr/tr/akademik-personel/"
                target="_blank"
                rel="noopener noreferrer"
                class="staff-ghost inline-flex h-8 items-center justify-center gap-1.5 px-3 rounded-md text-xs font-medium shrink-0"
              >
                <i data-lucide="external-link" class="size-3.5"></i>
                <span>${trEn('Resmi Sayfa', 'Official Page')}</span>
              </a>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 staff-divider">
            ${filterTabs.map(tab => `
              <button
                type="button"
                data-portal-click="setStaffCategoryFilter" data-portal-click-args="[${jsArg(tab.id)}]"
                class="staff-tab" aria-pressed="${staffCategoryFilter === tab.id}"
              >
                <span>${esc(tab.label)}</span>
                <span class="font-mono text-[10px]">${tab.count}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div id="staffCardsSectionsContainer" class="space-y-6">
          ${renderStaffSectionsContent(highlightId)}
        </div>
        </div>
      `;

      lucide.createIcons();

      if (highlightId) {
        setTimeout(() => {
          const cardEl = document.getElementById(`staff-card-${highlightId}`);
          if (cardEl) {
            cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            cardEl.classList.remove('staff-card-highlighted');
            void cardEl.offsetWidth;
            cardEl.classList.add('staff-card-highlighted');
          }
        }, 80);
      }
    }

    function renderDataTableContent(allFilesFlat) {
      const q = tableSearchQuery.trim().toLowerCase();
      const filtered = allFilesFlat.filter(item => {
        if (tableCourseFilter !== 'ALL' && item.courseCode !== tableCourseFilter) return false;
        if (q && !item.node.name.toLowerCase().includes(q) && !item.courseCode.toLowerCase().includes(q) && !item.folderPath.toLowerCase().includes(q)) {
          return false;
        }
        return true;
      });

      const totalCount = filtered.length;
      const totalPages = Math.max(1, Math.ceil(totalCount / tablePageSize));
      if (tablePageIndex >= totalPages) tablePageIndex = Math.max(0, totalPages - 1);

      const startIdx = tablePageIndex * tablePageSize;
      const pageItems = filtered.slice(startIdx, startIdx + tablePageSize);

      return `
        <div class="w-full overflow-x-auto border-b border-border">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-border text-muted-foreground text-xs">
                <th class="h-10 px-4 font-medium">${trEn('Dosya', 'File')}</th>
                <th class="h-10 px-4 font-medium">${trEn('Ders', 'Course')}</th>
                <th class="h-10 px-4 font-medium hidden md:table-cell">${trEn('Klasör', 'Folder')}</th>
                <th class="h-10 px-4 font-medium">${trEn('Tür', 'Type')}</th>
                <th class="h-10 px-4 font-medium hidden sm:table-cell">${trEn('Boyut', 'Size')}</th>
                <th class="h-10 px-4 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              ${pageItems.length > 0 ? pageItems.map(({ node, courseCode, folderPath }) => {
                const kind = getFileKind(node);
                const conf = KIND_CONFIG[kind] || KIND_CONFIG.file;
                return `
                  <tr class="hover:bg-muted/40 transition">
                    <td class="px-4 py-3">
                      <div data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(node.id)}, ${jsArg(courseCode)}]" class="flex items-center gap-2.5 cursor-pointer group">
                        <div class="size-8 rounded-sm bg-primary-soft text-primary flex items-center justify-center shrink-0">
                          <i data-lucide="${conf.icon}" class="size-4"></i>
                        </div>
                        <span class="text-card-foreground text-xs sm:text-sm font-medium truncate max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-2xl 2xl:max-w-4xl group-hover:underline" title="${esc(node.name)}">${esc(node.name)}</span>
                      </div>
                    </td>
                    <td class="px-4 py-3">
                      <span class="rounded-sm bg-primary-soft text-primary px-2 py-0.5 text-xs font-mono font-medium">${esc(courseCode)}</span>
                    </td>
                    <td class="px-4 py-3 hidden md:table-cell text-xs text-muted-foreground">
                      <span class="truncate block max-w-[200px] lg:max-w-[320px] xl:max-w-[480px]">${esc(folderPath)}</span>
                    </td>
                    <td class="px-4 py-3">
                      <span class="rounded-sm bg-secondary text-secondary-foreground px-2 py-0.5 text-xs font-medium">${conf.badge}</span>
                    </td>
                    <td class="px-4 py-3 hidden sm:table-cell font-mono text-xs text-muted-foreground">
                      ${formatFileSize(node.size)}
                    </td>
                    <td class="px-4 py-3 text-right">
                      <div class="inline-flex items-center justify-end gap-1">
                        <button
                          data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(node.id)}, ${jsArg(courseCode)}]"
                          class="h-7 px-2.5 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition"
                        >
                          ${trEn('Aç', 'Open')}
                        </button>
                        ${kind !== 'youtube' ? `
                          <a
                            href="https://drive.google.com/uc?export=download&id=${realId(node)}"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="${trEn('İndir', 'Download')}"
                            class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
                          >
                            <i data-lucide="download" class="size-3.5"></i>
                          </a>
                        ` : ''}
                        <a
                          href="${esc(safeLink(node.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(realId(node))}/view`))}"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Drive"
                          class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
                        >
                          <i data-lucide="external-link" class="size-3.5"></i>
                        </a>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('') : `
                <tr>
                  <td colspan="6" class="h-20 text-center text-muted-foreground text-xs">
                    ${trEn('Sonuç bulunamadı.', 'No results found.')}
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>

        <div class="flex items-center justify-between gap-3 px-5 py-3">
          <span class="text-muted-foreground text-xs font-mono">
            ${totalCount === 0 ? '0' : `${startIdx + 1}-${Math.min(startIdx + tablePageSize, totalCount)} / ${totalCount}`}
          </span>
          <div class="flex items-center gap-1">
            <button
              type="button"
              data-portal-click="changeTablePage" data-portal-click-args="[${tablePageIndex - 1}]"
              ${tablePageIndex <= 0 ? 'disabled' : ''}
              class="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40 transition"
            >
              <i data-lucide="chevron-left" class="size-3.5"></i>
              <span>${trEn('Önceki', 'Previous')}</span>
            </button>
            <span class="px-2 text-xs font-mono text-muted-foreground">
              ${tablePageIndex + 1} / ${totalPages}
            </span>
            <button
              type="button"
              data-portal-click="changeTablePage" data-portal-click-args="[${tablePageIndex + 1}]"
              ${tablePageIndex >= totalPages - 1 ? 'disabled' : ''}
              class="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-40 transition"
            >
              <span>${trEn('Sonraki', 'Next')}</span>
              <i data-lucide="chevron-right" class="size-3.5"></i>
            </button>
          </div>
        </div>
      `;
    }

    window.handleTableSearch = function(val) {
      tableSearchQuery = val;
      tablePageIndex = 0;
      const body = $('admincnDataTableBody');
      if (body && driveTree) {
        body.innerHTML = renderDataTableContent(collectAllFiles(driveTree));
        lucide.createIcons();
      }
    };

    window.handleTableCourseFilter = function(val) {
      tableCourseFilter = val;
      tablePageIndex = 0;
      const body = $('admincnDataTableBody');
      if (body && driveTree) {
        body.innerHTML = renderDataTableContent(collectAllFiles(driveTree));
        lucide.createIcons();
      }
    };

    window.changeTablePage = function(newIndex) {
      tablePageIndex = Math.max(0, newIndex);
      const body = $('admincnDataTableBody');
      if (body && driveTree) {
        body.innerHTML = renderDataTableContent(collectAllFiles(driveTree));
        lucide.createIcons();
      }
    };

    // ================= RENDER COURSE HUB =================
    function renderCourseHub(courseId) {
      const container = $('courseHubView');
      const courseNode = getCourseNodeById(courseId);
      if (!courseNode) return;

      const code = courseNode.name.toUpperCase().trim();
      const curr = CURRICULUM_MAP.get(code);
      const practiceQuestions = window.PORTAL_PRACTICE_QUESTIONS?.[code];
      const hasStudyMode = (code === 'MTH0101' && typeof window !== 'undefined' && Boolean(window.CALCULUS_STUDY_DATA));
      const meta = courseMetadata[code] || {
        name: curr?.name || courseNode.name,
        instructorIds: curr?.instructorIds || [],
        assistantIds: curr?.assistantIds || [],
        instructor: '',
        email: '',
        credits: curr?.credits || '',
        icon: curr?.icon || 'book-open',
        links: []
      };

      const totalFiles = countFilesInFolder(courseNode.children);
      const folderId = parseFolderId(settings.folder);
      const driveFolderUrl = courseNode.isVirtual
        ? (folderId ? `https://drive.google.com/drive/folders/${folderId}` : 'https://drive.google.com')
        : `https://drive.google.com/drive/folders/${realId(courseNode)}`;

      const subfolders = (courseNode.children || []).filter(n => realMime(n) === FOLDER_MIME);
      const rootFiles = (courseNode.children || []).filter(n => realMime(n) !== FOLDER_MIME && !/^(info|bilgi)\.(txt|json)$/i.test(n.name));

      const weekFolders = [];
      const catFolders = [];

      subfolders.forEach(sub => {
        const nameLower = sub.name.toLowerCase();
        if (/(hafta|week)\s*0?(\d+)/i.test(nameLower)) {
          const match = nameLower.match(/(hafta|week)\s*0?(\d+)/i);
          weekFolders.push({ ...sub, weekNum: parseInt(match[2], 10) });
        } else {
          catFolders.push(sub);
        }
      });

      weekFolders.sort((a, b) => a.weekNum - b.weekNum);

      // Course-related links shown as a card grid under the banner
      const courseLinkCardsHtml = (meta.links || []).map(link => {
        let iconName = link.icon || 'external-link';
        if (link.url.includes('youtube.com') || link.url.includes('youtu.be') || iconName === 'youtube') iconName = 'play';
        const faviconUrl = getLinkFavicon(link);

        return `
          <a
            href="${esc(safeLink(link.url))}"
            target="_blank"
            rel="noopener noreferrer"
            title="${esc(formatLinkTitle(link.title))}"
            class="group flex h-10 min-w-0 items-center gap-2 rounded-lg border border-border bg-card px-2.5 sm:px-3 text-xs font-medium text-foreground shadow-sm hover:bg-muted transition"
          >
            <img
              src="${esc(safeImage(faviconUrl))}"
              alt=""
              width="16"
              height="16"
              class="size-4 shrink-0 rounded-sm object-contain"
              loading="eager"
              data-portal-error="imageFallback" data-portal-error-args="[{&quot;$context&quot;:&quot;element&quot;}]"
            />
            <i data-lucide="${esc(PortalSecurity.icon(iconName))}" class="size-4 shrink-0 text-muted-foreground group-hover:text-foreground transition hidden"></i>
            <span class="flex-1 truncate">${esc(formatLinkTitle(link.title))}</span>
          </a>
        `;
      }).join('');
      const courseLinksSectionHtml = courseLinkCardsHtml ? `
        <nav aria-label="${trEn('Ders bağlantıları', 'Course links')}" class="!mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
          ${courseLinkCardsHtml}
        </nav>
      ` : '';

      const [courseAccent, courseAccentLight] = COURSE_PAGE_PALETTE[code] || springCourseAccents.get(code) || ['#8e9aaf', '#5b6880'];
      const courseIcon = esc(PortalSecurity.icon(meta.icon || 'book-open'));
      const instructorStaffList = (meta.instructorIds || curr?.instructorIds || [])
        .map(id => STAFF_MAP.get(id))
        .filter(Boolean);
      const assistantStaffList = (meta.assistantIds || curr?.assistantIds || [])
        .map(id => STAFF_MAP.get(id))
        .filter(Boolean);

      const renderCourseStaffLink = (staff, isAssistant = false) => {
        const fullName = formatStaffFullName(staff);
        const initials = getStaffInitials(staff.name);
        return `
          <div class="course-staff-line">
            <button
              type="button"
              data-portal-click="goToStaffPage" data-portal-click-args="[${jsArg(staff.id)}]"
              title="${esc(fullName)} — ${trEn('Öğretim Görevlileri sayfasında kartına git', 'go to their card on the Academic Staff page')}"
              class="course-staff-link"
            >
              <span class="size-5 rounded-full overflow-hidden bg-zinc-200 dark:bg-zinc-700 inline-flex items-center justify-center shrink-0">
                <span class="text-[9px] font-bold">${esc(initials)}</span>
              </span>
              ${isAssistant ? `<span class="text-[10px] font-semibold text-sky-600 dark:text-sky-400">${trEn('Asistan:', 'Assistant:')}</span>` : ''}
              <span>${esc(fullName)}</span>
              <i data-lucide="arrow-up-right" class="size-3 opacity-70"></i>
            </button>
            ${staff.email ? `
              <button
                type="button"
                data-portal-click="copyInstructorEmail" data-portal-click-args="[${jsArg(staff.email)}, {&quot;$context&quot;:&quot;element&quot;}]"
                title="${trEn('E-postayı Kopyala', 'Copy Email')}: ${esc(staff.email)}"
                class="course-staff-email"
              >
                <i data-lucide="mail" class="size-3 shrink-0" aria-hidden="true"></i>
                <span class="email-text">${esc(staff.email)}</span>
              </button>
            ` : ''}
          </div>
        `;
      };

      let courseStaffHtml = '';
      if (instructorStaffList.length > 0 || assistantStaffList.length > 0) {
        courseStaffHtml = `
          <div class="course-instructors flex flex-wrap items-center gap-2 pt-0.5 text-xs">
            ${instructorStaffList.map(s => renderCourseStaffLink(s, false)).join('')}
            ${assistantStaffList.map(s => renderCourseStaffLink(s, true)).join('')}
          </div>
        `;
      } else if (meta.instructor || meta.email) {
        courseStaffHtml = `
          <div class="course-instructors flex flex-wrap items-center gap-2 pt-0.5 text-xs">
            ${meta.instructor ? `
              <div class="course-staff-line">
                <i data-lucide="user" class="size-3.5 text-zinc-600 dark:text-zinc-300"></i>
                <span>${esc(meta.instructor)}</span>
              </div>
            ` : ''}
            ${meta.email ? `
              <button
                data-portal-click="copyInstructorEmail" data-portal-click-args="[${jsArg(meta.email)}, {&quot;$context&quot;:&quot;element&quot;}]"
                title="${trEn('Kopyala', 'Copy')}"
                class="course-staff-line"
              >
                <i data-lucide="mail" class="size-3.5"></i>
                <span class="email-text">${esc(meta.email)}</span>
              </button>
            ` : ''}
          </div>
        `;
      }


      const courseDetails = [
        curr && formatClassOrdinal(curr.year),
        curr && formatSemesterLabel(curr.semester, true),
        CURRICULUM_TECHNICAL_ELECTIVE_CODES.has(code) && trEn('Teknik seçmeli', 'Technical elective'),
        ...formatCreditsText(meta.credits).split(/\s+[•·]\s+/),
        `${totalFiles} ${trEn('dosya', 'files')}`
      ].filter(Boolean).map(detail => `<span>${esc(detail)}</span>`).join(' ');

      container.innerHTML = `
        <div class="course-page space-y-6" data-course="${esc(code)}"
             style="--course-accent: ${courseAccent}; --course-accent-light: ${courseAccentLight};">
          <header class="course-page-banner">
            <i data-lucide="${courseIcon}" class="course-watermark" aria-hidden="true"></i>
            <div class="course-page-icon size-11 rounded-xl flex items-center justify-center shrink-0">
              <i data-lucide="${courseIcon}" class="size-5" aria-hidden="true"></i>
            </div>
            <div class="course-page-heading min-w-0 space-y-2">
              <span class="course-code-pill rounded-md px-2 py-0.5 font-mono text-xs font-semibold">${esc(code)}</span>
              <h1>${esc(formatCourseDisplayName(code, meta.name))}</h1>
              ${courseStaffHtml}
              <p class="course-details">${courseDetails}</p>
            </div>
          </header>

          <div class="course-toolbar">
            ${courseLinksSectionHtml}
            <div class="course-toolbar-controls">
                  <div class="course-toolbar-search relative w-44 sm:w-52">
                    <i data-lucide="search" class="size-3.5 text-zinc-500 dark:text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none"></i>
                    <input
                      type="text"
                      value="${esc(courseLocalSearch)}"
                      data-portal-input="filterCourseMaterials" data-portal-input-args="[{&quot;$context&quot;:&quot;value&quot;}]"
                      placeholder="${trEn('Ders içinde ara...', 'Search in course...')}"
                      class="course-ghost h-8 w-full rounded-md pl-8 pr-3 text-xs"
                    >
                  </div>
                  <a
                    href="${driveFolderUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="course-ghost shrink-0 inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium rounded-md"
                  >
                    <i data-lucide="folder-symlink" class="size-3.5"></i>
                    <span>Drive</span>
                  </a>
                  <button
                    data-portal-click="openEditCourseModal" data-portal-click-args="[${jsArg(code)}]"
                    title="${trEn('Düzenle', 'Edit')}"
                    class="${window.portalCanEdit?.() ? '' : 'hidden'} inline-flex size-8 items-center justify-center rounded-md border border-zinc-900/10 dark:border-white/15 bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/15 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition"
                  >
                    <i data-lucide="edit-3" class="size-3.5"></i>
                  </button>
            </div>
          </div>

        ${code === 'EEE1001' ? `
          <div class="flex items-center gap-3 pt-1 border-b border-border pb-3">
            <a href="./eee1001-vize-atolyesi.html" target="_blank" rel="noopener noreferrer"
              class="course-ghost inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
              aria-label="${trEn('Vize Atölyesi (yeni sekme)', 'Midterm Workshop (new tab)')}">
              <i data-lucide="graduation-cap" class="size-3.5" aria-hidden="true"></i>
              <span>${trEn('Vize Atölyesi', 'Midterm Workshop')}</span>
              <i data-lucide="external-link" class="size-3.5" aria-hidden="true"></i>
            </a>
          </div>
        ` : ''}

        ${hasStudyMode || practiceQuestions?.length ? `
          <div class="flex items-center justify-between flex-wrap gap-3 pt-1 border-b border-border pb-3">
            <div class="inline-flex p-1 rounded-xl bg-muted/60 border border-border text-xs font-medium">
              <button
                type="button"
                data-portal-click="setCourseActiveTab" data-portal-click-args="[&quot;materials&quot;]"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${activeCourseTab === 'materials' ? 'bg-background text-foreground shadow-2xs font-semibold' : 'text-muted-foreground hover:text-foreground'}"
              >
                <i data-lucide="folder" class="size-3.5"></i>
                <span>${trEn('Ders Materyalleri', 'Course Materials')}</span>
              </button>
              ${hasStudyMode ? `              <button
                type="button"
                data-portal-click="setCourseActiveTab" data-portal-click-args="[&quot;study&quot;]"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${activeCourseTab === 'study' ? 'bg-primary text-primary-foreground shadow-2xs font-semibold' : 'text-muted-foreground hover:text-foreground'}"
              >
                <i data-lucide="graduation-cap" class="size-3.5"></i>
                <span>${trEn('Adım Adım Öğren', 'Step-by-Step Study')}</span>
                <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold ${activeCourseTab === 'study' ? 'bg-blue-600 text-white shadow-2xs' : 'bg-blue-500/15 text-blue-600 dark:text-blue-400'}">Beta</span>
              </button>` : `
                <button type="button" data-portal-click="setCourseActiveTab" data-portal-click-args="[&quot;practice&quot;]"
                  aria-pressed="${activeCourseTab === 'practice'}" class="practice-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer">
                  <i data-lucide="list-checks" class="size-3.5"></i>
                  <span>${trEn('Vize Çalışma Soruları', 'Midterm Practice Questions')}</span>
                  <span class="practice-new">${trEn('Yeni', 'New')}</span>
                </button>
              `}
            </div>
            ${activeCourseTab === 'study' ? `
              <div class="flex items-center gap-2 text-xs text-muted-foreground">
                <span class="inline-flex items-center gap-1.5 font-medium">
                  <i data-lucide="book-open-check" class="size-3.5 text-blue-500"></i>
                  <span>${trEn('Kaynak', 'Source')}: Paul's Online Math Notes</span>
                </span>
              </div>
            ` : ''}
          </div>
        ` : ''}

        <div id="courseMaterialsContainer" class="space-y-6">
          ${(hasStudyMode && activeCourseTab === 'study')
            ? renderCalculusStudyHub(code)
            : (practiceQuestions?.length && activeCourseTab === 'practice')
              ? '<div data-practice-panel></div>'
              : renderCourseMaterialsSections(code, meta, weekFolders, catFolders, rootFiles, totalFiles, driveFolderUrl)}
        </div>
        </div>
      `;

      lucide.createIcons();
      if (practiceQuestions?.length && activeCourseTab === 'practice') {
        window.mountPortalPractice(container.querySelector('[data-practice-panel]'), code, practiceQuestions, triggerMathRendering);
      }
      if (hasStudyMode && activeCourseTab === 'study') {
        triggerMathRendering(container);
      }
    }

    // ================= CALCULUS STUDY HUB (PAUL'S NOTES) =================
    function renderCalculusStudyHub(code) {
      const data = typeof window !== 'undefined' ? (window.getCalculusStudyData ? window.getCalculusStudyData(currentLang) : window.CALCULUS_STUDY_DATA) : null;
      if (!data) {
        return `
          <div class="p-8 text-center rounded-xl border border-dashed border-border bg-card">
            <p class="text-sm text-muted-foreground">${trEn('Calculus öğrenme verisi yüklenemedi.', 'Calculus study data could not be loaded.')}</p>
          </div>
        `;
      }

      const allTopics = data.weeks.flatMap(w => w.topics);
      const currentTopic = allTopics.find(t => t.id === activeStudyTopicId) || allTopics[0];
      const currentTopicIndex = allTopics.findIndex(t => t.id === currentTopic.id);
      const prevTopic = currentTopicIndex > 0 ? allTopics[currentTopicIndex - 1] : null;
      const nextTopic = currentTopicIndex < allTopics.length - 1 ? allTopics[currentTopicIndex + 1] : null;

      const totalTopics = allTopics.length;
      const currentTopicScore = getTopicProgress(currentTopic);
      const currentTopicPercent = Math.round(currentTopicScore * 100);
      const isTopicDone = isTopicCompleted(currentTopic);
      const completedCount = allTopics.filter(t => isTopicCompleted(t)).length;
      const progressPercent = calculateCourseProgress(data);

      const userQuizChoice = studyQuizAnswers[currentTopic.id];
      const hasAnsweredQuiz = (typeof userQuizChoice === 'number');
      const isQuizCorrect = hasAnsweredQuiz && userQuizChoice === currentTopic.quiz.correctIndex;

      // Weeks & Topics Navigator List (Expanded View)
      const weeksNavHtml = data.weeks.map(week => {
        const weekCompletedCount = week.topics.filter(t => isTopicCompleted(t)).length;
        const weekTotal = week.topics.length;
        return `
          <div class="space-y-1 pt-2 first:pt-0">
            <div class="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2 flex items-center justify-between">
              <span class="truncate">${esc(week.title.split(':')[0])}</span>
              <span class="font-mono text-[9px] shrink-0 font-semibold">${weekCompletedCount}/${weekTotal}</span>
            </div>
            <div class="space-y-0.5">
              ${week.topics.map(topic => {
                const isSelected = topic.id === currentTopic.id;
                const isDone = isTopicCompleted(topic);
                const tPercent = Math.round(getTopicProgress(topic) * 100);
                return `
                  <button
                    type="button"
                    data-portal-click="selectStudyTopic" data-portal-click-args="[${jsArg(topic.id)}]"
                    class="w-full text-left flex items-start gap-2 p-1.5 rounded-lg text-xs transition group cursor-pointer ${
                      isSelected
                        ? 'bg-blue-500/15 dark:bg-blue-500/25 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/30 shadow-2xs'
                        : 'hover:bg-muted text-foreground/80 hover:text-foreground border border-transparent'
                    }"
                  >
                    <div class="mt-0.5 shrink-0">
                      <div class="px-1.5 py-0.5 rounded-md flex items-center gap-1 font-mono text-[9px] font-bold ${
                        isSelected
                          ? 'bg-blue-500 text-white shadow-2xs'
                          : isDone
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-muted text-muted-foreground border border-border/60'
                      }">
                        <span>${esc(topic.topicNum || '')}</span>
                        ${isDone ? '<i data-lucide="check" class="size-2.5 stroke-[3.5] text-emerald-600 dark:text-emerald-400"></i>' : ''}
                      </div>
                    </div>
                    <div class="min-w-0 flex-1">
                      <div class="truncate font-medium leading-tight">${esc(topic.title)}</div>
                      <div class="text-[10px] text-muted-foreground flex items-center justify-between gap-1 mt-0.5">
                        <span>${esc(topic.readTime)}</span>
                        <span class="font-mono font-medium ${isDone ? 'text-emerald-600 dark:text-emerald-400 font-bold' : ''}">%${tPercent}</span>
                      </div>
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      // Sidebar HTML (Collapsible Rail on Desktop / Sleek Horizontal Top Bar on Mobile)
      const sidebarHtml = isStudyNavCollapsed ? `
        <!-- Collapsed Rail: Horizontal Top Bar on Mobile, Slim Vertical Rail on Desktop -->
        <aside class="study-rail-collapsed rounded-2xl border border-border bg-card p-1.5 sm:p-2 md:p-1.5 shadow-2xs">
          <div class="flex items-center md:flex-col gap-1.5 shrink-0">
            <button
              type="button"
              data-portal-click="toggleStudyNav" data-portal-click-args="[]"
              title="${trEn('Müfredatı Genişlet', 'Expand Curriculum')}"
              class="size-8 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition cursor-pointer shrink-0"
            >
              <i data-lucide="chevrons-right" class="size-4 hidden md:block"></i>
              <i data-lucide="layout-grid" class="size-4 md:hidden"></i>
            </button>

            <div
              id="studyCollapsedProgressBadge"
              class="size-8 rounded-full border-2 border-blue-500 flex items-center justify-center text-[9px] font-mono font-bold text-blue-500 shrink-0"
              title="${trEn('Toplam İlerleme', 'Total Progress')}: %${progressPercent}"
            >
              %${progressPercent}
            </div>
          </div>

          <div class="w-px h-6 md:w-6 md:h-px bg-border my-0 md:my-0.5 shrink-0"></div>

          <!-- Topic Buttons: Horizontal Scroll on Mobile, Vertical Stack on Desktop -->
          <div class="study-rail-topics no-scrollbar">
            ${allTopics.map(t => {
              const isSelected = t.id === currentTopic.id;
              const isDone = isTopicCompleted(t);
              const tPercent = Math.round(getTopicProgress(t) * 100);
              return `
                <button
                  type="button"
                  data-portal-click="selectStudyTopic" data-portal-click-args="[${jsArg(t.id)}]"
                  title="${esc(t.topicNum || '')}: ${esc(t.title)} (%${tPercent})"
                  class="relative size-8 shrink-0 rounded-xl flex items-center justify-center text-[10px] font-mono font-bold transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-500 text-white shadow-xs'
                      : isDone
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/25'
                        : 'hover:bg-muted text-muted-foreground hover:text-foreground border border-transparent'
                  }"
                >
                  <span class="leading-none tracking-tight">${esc(t.topicNum || '')}</span>
                  ${isDone ? `
                    <span class="absolute -top-1 -right-1 size-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-2 ring-card shadow-2xs" title="${trEn('Tamamlandı', 'Completed')}">
                      <i data-lucide="check" class="size-2 stroke-[3.5]"></i>
                    </span>
                  ` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </aside>
      ` : `
        <!-- Expanded Sidebar: Sticky on Desktop, Collapsible with Left Chevron -->
        <aside class="study-sidebar-expanded rounded-2xl border border-border bg-card p-3 space-y-3 shadow-2xs">
          <!-- Top Header Banner embedded inside sidebar -->
          <div class="rounded-xl bg-blue-500/10 border border-blue-500/20 p-3 space-y-2">
            <div class="flex items-center justify-between gap-1.5">
              <div class="flex items-center gap-1.5 min-w-0">
                <span class="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-500 text-white font-mono tracking-wide">BETA</span>
                <span class="text-xs font-bold text-foreground truncate">Calculus I: ${trEn('Adım Adım', 'Step by Step')}</span>
              </div>
              <button
                type="button"
                data-portal-click="toggleStudyNav" data-portal-click-args="[]"
                title="${trEn('Müfredatı Daralt', 'Collapse Curriculum')}"
                class="size-7 rounded-lg hover:bg-blue-500/20 text-muted-foreground hover:text-foreground flex items-center justify-center transition cursor-pointer shrink-0"
              >
                <i data-lucide="chevrons-left" class="size-4"></i>
              </button>
            </div>

            <div class="flex items-center justify-between text-[11px] font-medium text-muted-foreground pt-0.5">
              <span>${trEn('Genel İlerleme', 'Overall Progress')}</span>
              <span id="studyProgressText" class="font-mono font-bold text-foreground">${completedCount}/${totalTopics} (%${progressPercent})</span>
            </div>
            <div class="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
              <div id="studyProgressBar" class="bg-blue-500 h-1.5 rounded-full transition-all duration-300" style="width: ${progressPercent}%;"></div>
            </div>
          </div>

          <!-- Weeks & Topics list -->
          <div class="space-y-2">
            ${weeksNavHtml}
          </div>

          <!-- Footer Attribution -->
          <div class="pt-2 border-t border-border/60 flex items-center justify-between text-[11px] text-muted-foreground">
            <a href="${esc(safeLink(currentTopic.sourceUrl))}" target="_blank" rel="noopener noreferrer" class="hover:text-blue-500 flex items-center gap-1">
              <span>Paul's Notes ↗</span>
            </a>
            ${progressPercent > 0 ? `
              <button type="button" data-portal-click="resetStudyProgress" data-portal-click-args="[]" class="hover:text-rose-500 transition cursor-pointer">
                ${trEn('İlerlemeyi Sıfırla', 'Reset Progress')}
              </button>
            ` : ''}
          </div>
        </aside>
      `;

      // 1. SECTION: Konu Anlatımı (Theory & Formulas)
      const formulasHtml = (currentTopic.keyFormulas || []).map(f => `
        <div class="p-3.5 sm:p-4 rounded-xl border border-border bg-card/70 space-y-2">
          <div class="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide flex items-center gap-1.5">
            <i data-lucide="sigma" class="size-4"></i>
            <span>${esc(f.label)}</span>
          </div>
          <div class="math-content overflow-x-auto py-1 text-center font-mono text-base sm:text-lg text-foreground">
            $$${f.latex}$$
          </div>
          ${f.desc ? `<p class="text-xs sm:text-sm text-muted-foreground leading-snug">${esc(f.desc)}</p>` : ''}
        </div>
      `).join('');

      const notesHtml = (currentTopic.notes || []).map(note => `
        <div class="flex items-start gap-2.5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-foreground/90">
          <i data-lucide="alert-circle" class="size-4 text-amber-500 shrink-0 mt-0.5"></i>
          <span class="leading-relaxed math-content">${esc(note)}</span>
        </div>
      `).join('');

      const theorySectionHtml = `
        <div class="space-y-4">
          <!-- Overview / Intuition -->
          <div class="p-3.5 sm:p-4 rounded-xl bg-muted/40 border border-border/80 text-sm sm:text-base leading-relaxed text-foreground/90 space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <i data-lucide="compass" class="size-4 text-blue-500"></i>
              <span>${trEn('Kavramsal Yaklaşım & Sezgisel Giriş', 'Conceptual Approach & Intuition')}</span>
            </div>
            <p class="math-content leading-relaxed">${esc(currentTopic.overview)}</p>
          </div>

          <!-- Key Formulas & Theorems -->
          ${formulasHtml ? `
            <div class="space-y-2.5">
              <div class="flex items-center gap-2 px-1">
                <i data-lucide="sigma" class="size-4 text-blue-500"></i>
                <h3 class="text-xs font-bold uppercase tracking-wider text-muted-foreground">${trEn('Temel Formüller ve Tanımlar', 'Key Formulas & Definitions')}</h3>
              </div>
              <div class="grid grid-cols-1 gap-2.5">
                ${formulasHtml}
              </div>
            </div>
          ` : ''}

          <!-- Critical Notes / Pitfalls -->
          ${notesHtml ? `
            <div class="space-y-2">
              <div class="flex items-center gap-2 px-1">
                <i data-lucide="alert-triangle" class="size-4 text-amber-500"></i>
                <h3 class="text-xs font-bold uppercase tracking-wider text-muted-foreground">${trEn('Dikkat Edilmesi Gereken Noktalar', 'Key Notes & Pitfalls')}</h3>
              </div>
              <div class="space-y-2">
                ${notesHtml}
              </div>
            </div>
          ` : ''}

          <!-- Two-way Navigation (Previous Topic <-> Next: Examples) -->
          <div class="pt-3 border-t border-border flex items-center justify-between gap-2.5 flex-wrap">
            <div>
              ${prevTopic ? `
                <button
                  type="button"
                  data-portal-click="navigateStudyTopic" data-portal-click-args="[-1]"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition cursor-pointer shadow-2xs"
                >
                  <i data-lucide="arrow-left" class="size-3.5"></i>
                  <span>${trEn('Önceki', 'Previous')}: ${esc(prevTopic.title.split('(')[0].trim())}</span>
                </button>
              ` : '<div></div>'}
            </div>
            <div>
              <button
                type="button"
                data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;examples&quot;]"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer shadow-xs"
              >
                <span>${trEn('Çözümlü Örneklere Geç', 'Go to Worked Examples')} (${currentTopic.examples.length} ${trEn('Soru', 'Questions')})</span>
                <i data-lucide="arrow-right" class="size-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      `;

      // 2. SECTION: Çözümlü Örnekler (Worked Examples)
      const examplesHtml = (currentTopic.examples || []).map(ex => {
        const isSolOpen = openStudyExamples.has(ex.id);
        const isHintOpen = openStudyHints.has(ex.id);
        return `
          <div class="border border-border rounded-xl bg-card overflow-hidden shadow-2xs transition">
            <div class="p-3.5 sm:p-4 space-y-2.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono">
                  ${esc(ex.title)}
                </span>
                ${ex.hint ? `
                  <button
                    type="button"
                    data-portal-click="toggleStudyHint" data-portal-click-args="[${jsArg(ex.id)}]"
                    class="inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 dark:text-amber-400 hover:text-amber-700 transition cursor-pointer"
                  >
                    <i data-lucide="lightbulb" class="size-3.5"></i>
                    <span>${isHintOpen ? trEn('İpucunu Kapat', 'Hide Hint') : trEn('İpucu Al', 'Show Hint')}</span>
                  </button>
                ` : ''}
              </div>

              <!-- Question statement in clean single sentence -->
              <div class="study-question-stem text-base sm:text-lg font-medium text-foreground leading-relaxed math-content">
                ${esc(ensureStudyDisplayStyle(ex.question))}
              </div>

              <!-- Hint box -->
              ${isHintOpen ? `
                <div class="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-start gap-2.5 math-content">
                  <i data-lucide="lightbulb" class="size-4 text-amber-500 shrink-0 mt-0.5"></i>
                  <div class="space-y-0.5">
                    <span class="font-semibold">${trEn('İpucu / Strateji:', 'Hint / Strategy:')}</span>
                    <div class="leading-relaxed">${esc(ex.hint)}</div>
                  </div>
                </div>
              ` : ''}

              <!-- Show/Hide Button (Paul's style) -->
              <div class="pt-1">
                <button
                  type="button"
                  data-portal-click="toggleStudyExample" data-portal-click-args="[${jsArg(ex.id)}]"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    isSolOpen
                      ? 'bg-muted text-foreground hover:bg-muted/80'
                      : 'bg-primary text-primary-foreground hover:opacity-90 shadow-2xs'
                  }"
                >
                  <i data-lucide="${isSolOpen ? 'chevron-up' : 'chevron-down'}" class="size-3.5"></i>
                  <span>${isSolOpen ? trEn('Çözümü Gizle', 'Hide Solution') : trEn('Çözümü Göster (Adım Adım)', 'Show Solution (Step-by-Step)')}</span>
                </button>
              </div>
            </div>

            <!-- Solution Steps (Expanded) -->
            ${isSolOpen ? `
              <div class="border-t border-border bg-muted/20 p-3.5 sm:p-5 space-y-4">
                <div class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <i data-lucide="check-circle-2" class="size-4 text-emerald-500"></i>
                  <span>${trEn('Adım Adım Çözüm', 'Step-by-Step Solution')}</span>
                </div>

                <div class="space-y-4 pt-1">
                  ${ex.steps.map((step, sIdx) => {
                    const cleanTitle = step.title.replace(/^(Adım|Step)\s*\d+\s*:\s*/i, '').trim() || step.title;
                    return `
                      <div class="relative pl-8 sm:pl-9 pb-3 border-l-2 border-blue-500/30 dark:border-blue-500/40 last:border-transparent last:pb-0">
                        <div class="absolute -left-[10px] top-0 size-5 rounded-full bg-blue-600 dark:bg-blue-500 text-white text-[10px] font-bold flex items-center justify-center shadow-xs ring-4 ring-card select-none">
                          ${sIdx + 1}
                        </div>
                        <div class="space-y-1.5">
                          <h4 class="text-xs sm:text-sm font-semibold text-foreground flex items-center gap-1.5 flex-wrap">
                            <span class="text-blue-600 dark:text-blue-400 font-bold font-mono">${trEn('Adım', 'Step')} ${sIdx + 1}:</span>
                            <span>${esc(cleanTitle)}</span>
                          </h4>
                          <div class="text-sm sm:text-base text-foreground/90 leading-relaxed math-content pl-0.5">
                            ${esc(step.content)}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>

                <!-- Final Answer Callout -->
                <div class="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-between gap-3 flex-wrap">
                  <div class="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <i data-lucide="check-check" class="size-4"></i>
                    <span>${trEn('Nihai Sonuç:', 'Final Answer:')}</span>
                  </div>
                  <div class="text-sm sm:text-base font-bold font-mono text-emerald-700 dark:text-emerald-300 math-content">
                    ${esc(ex.answer)}
                  </div>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      const examplesSectionHtml = `
        <div class="space-y-4">
          <div class="space-y-3">
            ${examplesHtml}
          </div>

          <!-- Two-way Navigation (Previous: Theory <-> Next: Quiz) -->
          <div class="pt-3 border-t border-border flex items-center justify-between gap-2.5 flex-wrap">
            <div>
              <button
                type="button"
                data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;theory&quot;]"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition cursor-pointer shadow-2xs"
              >
                <i data-lucide="arrow-left" class="size-3.5"></i>
                <span>${trEn('Konu Anlatımına Dön', 'Back to Topic Overview')}</span>
              </button>
            </div>
            <div>
              <button
                type="button"
                data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;quiz&quot;]"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition cursor-pointer shadow-xs"
              >
                <span>${trEn('Pratik ve Sınav Sorularına Geç', 'Go to Practice & Quiz')}</span>
                <i data-lucide="arrow-right" class="size-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      `;

      // 3. SECTION: Pratik & Sınav (Quiz & Checkpoint)
      const quiz = currentTopic.quiz;
      const quizHtml = quiz ? `
        <div class="border border-border rounded-xl bg-card p-3.5 sm:p-4 space-y-3 shadow-2xs">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <div class="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <i data-lucide="help-circle" class="size-3.5 text-primary"></i>
              <span>${trEn('Kendini Sına (Kavrama Sorusu)', 'Self-Check (Concept Quiz)')}</span>
            </div>
            ${hasAnsweredQuiz ? `
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded ${isQuizCorrect ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'}">
                ${isQuizCorrect ? trEn('Tebrikler! Doğru Cevap', 'Correct! Well done') : trEn('Tekrar İnceleyin', 'Review Again')}
              </span>
            ` : ''}
          </div>

          <div class="study-question-stem text-base sm:text-lg font-medium text-foreground math-content leading-relaxed">
            ${esc(ensureStudyDisplayStyle(quiz.question))}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${quiz.options.map((opt, oIdx) => {
              const isSelected = hasAnsweredQuiz && userQuizChoice === oIdx;
              const isCorrectOpt = oIdx === quiz.correctIndex;
              let btnClass = 'border-border bg-card hover:bg-muted text-foreground';
              if (hasAnsweredQuiz) {
                if (isCorrectOpt) {
                  btnClass = 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold';
                } else if (isSelected) {
                  btnClass = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300 font-semibold';
                } else {
                  btnClass = 'border-border bg-muted/40 text-muted-foreground opacity-60';
                }
              }

              return `
                <button
                  type="button"
                  data-portal-click="selectStudyQuizOption" data-portal-click-args="[${jsArg(currentTopic.id)}, ${oIdx}]"
                  class="p-3 text-left rounded-lg border text-xs sm:text-sm font-medium transition cursor-pointer flex items-center gap-2.5 ${btnClass}"
                >
                  <span class="size-5 rounded-full border border-current flex items-center justify-center shrink-0 text-[10px] font-bold">
                    ${['A', 'B', 'C', 'D'][oIdx] || oIdx + 1}
                  </span>
                  <span class="math-content flex-1 text-sm sm:text-base">${esc(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>

          ${hasAnsweredQuiz ? `
            <div class="p-3 rounded-lg ${isQuizCorrect ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-200' : 'bg-muted border border-border text-foreground/90'} text-xs sm:text-sm leading-relaxed math-content">
              <strong>${trEn('Açıklama:', 'Explanation:')}</strong> ${esc(quiz.explanation)}
            </div>
          ` : ''}
        </div>
      ` : '';

      const quizSectionHtml = `
        <div class="space-y-4">
          ${quizHtml}

          <!-- Two-way Navigation (Previous: Examples <-> Next: Next Topic) -->
          <div class="pt-3 border-t border-border flex items-center justify-between gap-2.5 flex-wrap">
            <div>
              <button
                type="button"
                data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;examples&quot;]"
                class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition cursor-pointer shadow-2xs"
              >
                <i data-lucide="arrow-left" class="size-3.5"></i>
                <span>${trEn('Çözümlü Örneklere Dön', 'Back to Worked Examples')}</span>
              </button>
            </div>

            <div class="flex items-center gap-2">
              ${nextTopic ? `
                <button
                  type="button"
                  data-portal-click="navigateStudyTopic" data-portal-click-args="[1]"
                  class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer shadow-2xs"
                >
                  <span>${trEn('Sonraki Konu', 'Next Topic')}: ${esc(nextTopic.title.split('(')[0].trim())}</span>
                  <i data-lucide="arrow-right" class="size-3.5"></i>
                </button>
              ` : `
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                  <i data-lucide="check-check" class="size-3.5"></i>
                  <span>${trEn('Tüm Konuları İncelediniz 🎉', 'You have reviewed all topics 🎉')}</span>
                </span>
              `}
            </div>
          </div>
        </div>
      `;

      attachStudyScrollTracker();

      return `
        <div id="studyTopicContentTop" class="calculus-study-view study-layout">
          <!-- Left Collapsible Sidebar -->
          ${sidebarHtml}

          <!-- Right Topic Main Content Area -->
          <div class="study-main-content space-y-4">
            <!-- Header Card for Topic -->
            <div id="studyTopicHeaderCard" class="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-3 shadow-2xs scroll-mt-20 sm:scroll-mt-24">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-mono">
                  Calculus I • ${trEn('Hafta', 'Week')} ${data.weeks.find(w => w.id === currentTopic.weekId)?.number || 1} • ${trEn('Konu', 'Topic')} ${esc(currentTopic.topicNum || '')}
                </span>

                <div class="flex items-center gap-2">
                  <a
                    href="${esc(safeLink(currentTopic.sourceUrl))}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="${trEn('Paul\'s Online Math Notes Orijinal Bölümünü Yeni Sekmede Aç', 'Open the original Paul\'s Online Math Notes section in a new tab')}"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80 text-foreground border border-border transition"
                  >
                    <span>Paul's Notes</span>
                    <i data-lucide="arrow-up-right" class="size-3"></i>
                  </a>

                  ${isTopicDone ? `
                    <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      <i data-lucide="check-circle" class="size-3.5"></i>
                      <span>${trEn('Tamamlandı', 'Completed')} (%${currentTopicPercent})</span>
                    </div>
                  ` : `
                    <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                      <div class="size-2 rounded-full bg-blue-500 animate-pulse"></div>
                      <span>${trEn('Konu İlerlemesi', 'Topic Progress')}: %${currentTopicPercent}</span>
                    </div>
                  `}
                </div>
              </div>

              <div class="space-y-0.5">
                <h1 class="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  ${esc(currentTopic.title)}
                </h1>
                <p class="text-xs text-muted-foreground font-medium">
                  ${esc(currentTopic.subTitle)} • ${esc(currentTopic.readTime)}
                </p>
              </div>

              <!-- 3-Section Nav Bar at top! -->
              <div id="studySectionContainer" class="pt-2 border-t border-border flex items-center gap-1.5 flex-wrap">
                <div class="inline-flex p-1 rounded-xl bg-muted/60 border border-border text-xs font-medium">
                  <button
                    type="button"
                    data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;theory&quot;]"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${activeStudySectionTab === 'theory' ? 'bg-background text-foreground shadow-xs font-bold' : 'text-muted-foreground hover:text-foreground'}"
                  >
                    <i data-lucide="book-open" class="size-3.5"></i>
                    <span>${trEn('Konu Anlatımı', 'Topic Overview')}</span>
                  </button>
                  <button
                    type="button"
                    data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;examples&quot;]"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${activeStudySectionTab === 'examples' ? 'bg-background text-foreground shadow-xs font-bold' : 'text-muted-foreground hover:text-foreground'}"
                  >
                    <i data-lucide="check-square" class="size-3.5 text-blue-500"></i>
                    <span>${trEn('Çözümlü Örnekler', 'Worked Examples')} (${currentTopic.examples.length})</span>
                  </button>
                  <button
                    type="button"
                    data-portal-click="setStudySectionTab" data-portal-click-args="[&quot;quiz&quot;]"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${activeStudySectionTab === 'quiz' ? 'bg-background text-foreground shadow-xs font-bold' : 'text-muted-foreground hover:text-foreground'}"
                  >
                    <i data-lucide="help-circle" class="size-3.5 text-purple-500"></i>
                    <span>${trEn('Pratik & Sınav', 'Practice & Quiz')}</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Active Section Tab Content -->
            <div class="space-y-4">
              ${activeStudySectionTab === 'examples'
                ? examplesSectionHtml
                : activeStudySectionTab === 'quiz'
                  ? quizSectionHtml
                  : theorySectionHtml}
            </div>
          </div>
        </div>
      `;
    }

    window.toggleStudyNav = function() {
      isStudyNavCollapsed = !isStudyNavCollapsed;
      try {
        localStorage.setItem('anku_study_nav_collapsed_v1', String(isStudyNavCollapsed));
      } catch {}
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.setStudySectionTab = function(tabName) {
      activeStudySectionTab = tabName;
      try {
        localStorage.setItem('anku_study_active_section_tab_v1', tabName);
      } catch {}
      if (tabName === 'examples' || tabName === 'quiz') {
        if (activeStudyTopicId) {
          const minScroll = tabName === 'quiz' ? 1.0 : 0.85;
          studyScrollProgress[activeStudyTopicId] = Math.max(studyScrollProgress[activeStudyTopicId] || 0, minScroll);
          saveStudyActivityState();
        }
      }
      updateStudyLocationHash();
      if (activeCourseId) renderCourseHub(activeCourseId);
      scrollToStudyTopicHeader();
    };

    window.setCourseActiveTab = function(tabName) {
      activeCourseTab = tabName;
      try {
        if (getCourseNodeById(activeCourseId)?.name.trim().toUpperCase() === 'MTH0101') {
          localStorage.setItem('anku_course_tab_MTH0101_v1', tabName);
        }
      } catch {}
      if (tabName === 'study') {
        // Restore last viewed topic and section instead of restarting from 1.1
        try {
          const savedTopic = localStorage.getItem('anku_study_active_topic_id_v1');
          if (savedTopic && isValidStudyTopic(savedTopic)) {
            activeStudyTopicId = savedTopic;
          }
          const savedSec = localStorage.getItem('anku_study_active_section_tab_v1');
          if (savedSec && ['theory', 'examples', 'quiz'].includes(savedSec)) {
            activeStudySectionTab = savedSec;
          }
        } catch {}
      }
      updateStudyLocationHash();
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.selectStudyTopic = function(topicId) {
      activeStudyTopicId = topicId;
      activeStudySectionTab = 'theory';
      try {
        localStorage.setItem('anku_study_active_topic_id_v1', topicId);
        localStorage.setItem('anku_study_active_section_tab_v1', 'theory');
      } catch {}
      updateStudyLocationHash();
      if (activeCourseId) renderCourseHub(activeCourseId);
      scrollToStudyTopicHeader();
    };

    window.toggleStudyExample = function(exampleId) {
      if (openStudyExamples.has(exampleId)) {
        openStudyExamples.delete(exampleId);
      } else {
        openStudyExamples.add(exampleId);
        viewedStudyExamples.add(exampleId);
        saveStudyActivityState();
      }
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.toggleStudyHint = function(exampleId) {
      if (openStudyHints.has(exampleId)) {
        openStudyHints.delete(exampleId);
      } else {
        openStudyHints.add(exampleId);
      }
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.toggleStudyTopicDone = function(topicId) {
      const topicObj = { id: topicId, examples: [] };
      if (isTopicCompleted(topicObj)) {
        delete studyScrollProgress[topicId];
        delete studyQuizAnswers[topicId];
      } else {
        studyScrollProgress[topicId] = 1;
        studyQuizAnswers[topicId] = 0;
      }
      saveStudyActivityState();
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.selectStudyQuizOption = function(topicId, optionIndex) {
      studyQuizAnswers[topicId] = Number(optionIndex);
      saveStudyActivityState();
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    window.navigateStudyTopic = function(direction) {
      const data = typeof window !== 'undefined' ? (window.getCalculusStudyData ? window.getCalculusStudyData(currentLang) : window.CALCULUS_STUDY_DATA) : null;
      if (!data) return;
      const allTopics = data.weeks.flatMap(w => w.topics);
      const idx = allTopics.findIndex(t => t.id === activeStudyTopicId);
      const nextIdx = idx + direction;
      if (nextIdx >= 0 && nextIdx < allTopics.length) {
        activeStudyTopicId = allTopics[nextIdx].id;
        activeStudySectionTab = 'theory';
        try {
          localStorage.setItem('anku_study_active_topic_id_v1', activeStudyTopicId);
          localStorage.setItem('anku_study_active_section_tab_v1', 'theory');
        } catch {}
        updateStudyLocationHash();
        if (activeCourseId) renderCourseHub(activeCourseId);
        scrollToStudyTopicHeader();
      }
    };

    window.resetStudyProgress = function() {
      if (!confirm(trEn('Tüm konu tamamlama ilerlemenizi sıfırlamak istediğinize emin misiniz?', 'Are you sure you want to reset all your topic progress?'))) return;
      studyScrollProgress = {};
      viewedStudyExamples.clear();
      studyQuizAnswers = {};
      openStudyExamples.clear();
      openStudyHints.clear();
      saveStudyActivityState();
      if (activeCourseId) renderCourseHub(activeCourseId);
    };

    function renderCourseMaterialsSections(code, meta, weekFolders, catFolders, rootFiles, totalFiles, driveFolderUrl) {
      const q = courseLocalSearch.trim().toLowerCase();

      const filterItems = (items) => {
        if (!q) return items;
        return items.filter(f => f.name.toLowerCase().includes(q));
      };

      const filteredWeeks = weekFolders.map(w => ({
        ...w,
        filteredChildren: filterItems((w.children || []).filter(f => !/^(info|bilgi)\.(txt|json)$/i.test(f.name)))
      })).filter(w => !q || w.filteredChildren.length > 0 || w.name.toLowerCase().includes(q));

      const filteredCats = catFolders.map(c => ({
        ...c,
        filteredChildren: filterItems((c.children || []).filter(f => !/^(info|bilgi)\.(txt|json)$/i.test(f.name)))
      })).filter(c => !q || c.filteredChildren.length > 0 || c.name.toLowerCase().includes(q));

      const filteredRoots = filterItems(rootFiles);

      const weekGridCols = filteredWeeks.length === 1
        ? 'grid-cols-1'
        : filteredWeeks.length === 2
          ? 'grid-cols-1 md:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4';

      const catGridCols = filteredCats.length === 1
        ? 'grid-cols-1'
        : filteredCats.length === 2
          ? 'grid-cols-1 md:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4';

      return `
        ${filteredWeeks.length > 0 ? `
          <div class="grid ${weekGridCols} gap-4">
            ${filteredWeeks.map(w => renderFolderCard(w, code, true, w.filteredChildren)).join('')}
          </div>
        ` : ''}

        ${filteredCats.length > 0 ? `
          <div class="grid ${catGridCols} gap-4">
            ${filteredCats.map(c => renderFolderCard(c, code, false, c.filteredChildren)).join('')}
          </div>
        ` : ''}

        ${filteredRoots.length > 0 ? `
          <div class="admincn-card overflow-hidden">
            <div class="px-5 py-3.5 border-b border-border flex items-center justify-between">
              <h3 class="text-sm font-semibold">${trEn('Dosyalar', 'Files')} (${filteredRoots.length})</h3>
            </div>
            <div class="divide-y divide-border px-3 py-1.5">
              ${filteredRoots.map(f => renderFileRow(f, code)).join('')}
            </div>
          </div>
        ` : ''}

        ${totalFiles === 0 ? `
          <div class="admincn-card text-center py-12 px-4">
            <p class="text-xs text-muted-foreground mb-3">${trEn('Bu ders için henüz Google Drive arşivine materyal yüklenmemiş.', 'No materials have been uploaded to the Google Drive archive for this course yet.')}</p>
            <a
              href="${driveFolderUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-8 items-center gap-1.5 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition"
            >
              <i data-lucide="external-link" class="size-3.5"></i>
              <span>${trEn('Drive Arşivini Aç', 'Open Drive Archive')}</span>
            </a>
          </div>
        ` : ''}
      `;
    }

    window.filterCourseMaterials = function(val) {
      courseLocalSearch = val;
      if (!activeCourseId) return;
      const courseNode = getCourseNodeById(activeCourseId);
      if (!courseNode) return;
      const code = courseNode.name.toUpperCase().trim();
      const meta = courseMetadata[code] || { name: courseNode.name };
      const totalFiles = countFilesInFolder(courseNode.children);
      const folderId = parseFolderId(settings.folder);
      const driveFolderUrl = courseNode.isVirtual
        ? (folderId ? `https://drive.google.com/drive/folders/${folderId}` : 'https://drive.google.com')
        : `https://drive.google.com/drive/folders/${realId(courseNode)}`;
      const subfolders = (courseNode.children || []).filter(n => realMime(n) === FOLDER_MIME);
      const rootFiles = (courseNode.children || []).filter(n => realMime(n) !== FOLDER_MIME && !/^(info|bilgi)\.(txt|json)$/i.test(n.name));

      const weekFolders = [];
      const catFolders = [];
      subfolders.forEach(sub => {
        const nameLower = sub.name.toLowerCase();
        if (/(hafta|week)\s*0?(\d+)/i.test(nameLower)) {
          const match = nameLower.match(/(hafta|week)\s*0?(\d+)/i);
          weekFolders.push({ ...sub, weekNum: parseInt(match[2], 10) });
        } else {
          catFolders.push(sub);
        }
      });
      weekFolders.sort((a, b) => a.weekNum - b.weekNum);

      const box = $('courseMaterialsContainer');
      if (activeCourseTab === 'practice') return;
      if (box) {
        box.innerHTML = renderCourseMaterialsSections(code, meta, weekFolders, catFolders, rootFiles, totalFiles, driveFolderUrl);
        lucide.createIcons();
      }
    };

    function renderFolderCard(folder, courseCode, isWeekly, overrideItems = null) {
      const items = overrideItems || (folder.children || []).filter(f => !/^(info|bilgi)\.(txt|json)$/i.test(f.name));
      const count = items.length;
      const headerIcon = isWeekly ? 'calendar' : 'folder';
      const stripped = folder.name.replace(/(hafta|week)\s*0?\d+[:\s-]*/i, '').trim();
      const title = isWeekly
        ? (stripped ? `${trEn(folder.weekNum + '. Hafta', 'Week ' + folder.weekNum)} — ${stripped}` : trEn(`${folder.weekNum}. Hafta`, `Week ${folder.weekNum}`))
        : folder.name;

      return `
        <div id="folder-${folder.id}" class="admincn-card flex flex-col overflow-hidden">
          <div class="px-4 py-3 border-b border-border flex items-center justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <div class="size-7 rounded-sm bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <i data-lucide="${headerIcon}" class="size-3.5"></i>
              </div>
              <h4 class="font-semibold text-sm text-foreground truncate" title="${esc(folder.name)}">${esc(title)}</h4>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="course-folder-count rounded-full px-2 py-0.5 text-xs font-medium font-mono tabular-nums">
                ${count}
              </span>
              <a
                href="https://drive.google.com/drive/folders/${realId(folder)}"
                target="_blank"
                rel="noopener noreferrer"
                title="${trEn('Drive\'da Aç', 'Open in Drive')}"
                class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="external-link" class="size-3.5"></i>
              </a>
            </div>
          </div>

          <div class="p-3 space-y-1.5">
            ${items.length > 0 ? items.map(item => renderFileItem(item, courseCode)).join('') : `
              <div class="text-xs text-muted-foreground py-3 text-center">${trEn('Boş', 'Empty')}</div>
            `}
          </div>
        </div>
      `;
    }

    function renderFileItem(item, courseCode) {
      const kind = getFileKind(item);
      const conf = KIND_CONFIG[kind] || KIND_CONFIG.file;
      const yt = extractYouTubeId(item.name) || extractYouTubeId(item.description);
      const sizeStr = formatFileSize(item.size);

      return `
        <div class="flex items-center justify-between gap-2 p-2 rounded-lg border border-border bg-background course-file-row transition group">
          <div class="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer" data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(item.id)}, ${jsArg(courseCode)}]">
            <div class="size-7 rounded-sm bg-primary-soft text-primary flex items-center justify-center shrink-0">
              <i data-lucide="${conf.icon}" class="size-3.5"></i>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-medium text-foreground truncate group-hover:underline" title="${esc(item.name)}">
                ${esc(item.name)}
              </div>
              <div class="text-[11px] text-muted-foreground font-mono">
                ${conf.badge}${sizeStr !== '—' ? ' · ' + sizeStr : ''}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <button
              data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(item.id)}, ${jsArg(courseCode)}]"
              class="h-7 px-2.5 text-xs font-medium rounded-md course-ghost"
            >
              ${kind === 'youtube' || yt ? trEn('İzle', 'Watch') : trEn('Aç', 'Open')}
            </button>
            ${kind !== 'youtube' ? `
              <a
                href="https://drive.google.com/uc?export=download&id=${realId(item)}"
                target="_blank"
                rel="noopener noreferrer"
                title="${trEn('İndir', 'Download')}"
                class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="download" class="size-3.5"></i>
              </a>
            ` : ''}
            <a
              href="${esc(safeLink(item.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(realId(item))}/view`))}"
              target="_blank"
              rel="noopener noreferrer"
              title="Drive"
              class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
            >
              <i data-lucide="external-link" class="size-3.5"></i>
            </a>
          </div>
        </div>
      `;
    }

    function renderFileRow(item, courseCode) {
      const kind = getFileKind(item);
      const conf = KIND_CONFIG[kind] || KIND_CONFIG.file;
      const sizeStr = formatFileSize(item.size);

      return `
        <div class="flex items-center justify-between gap-3 py-2 px-2 course-file-row rounded-md transition">
          <div class="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer" data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(item.id)}, ${jsArg(courseCode)}]">
            <div class="size-7 rounded-sm bg-primary-soft text-primary flex items-center justify-center shrink-0">
              <i data-lucide="${conf.icon}" class="size-3.5"></i>
            </div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-medium text-foreground truncate" title="${esc(item.name)}">${esc(item.name)}</div>
              <div class="text-[11px] text-muted-foreground font-mono">${conf.badge}${sizeStr !== '—' ? ' · ' + sizeStr : ''}</div>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button
              data-portal-click="openViewerModal" data-portal-click-args="[${jsArg(item.id)}, ${jsArg(courseCode)}]"
              class="h-7 px-2.5 text-xs font-medium rounded-md course-ghost"
            >
              ${trEn('Aç', 'Open')}
            </button>
            ${kind !== 'youtube' ? `
              <a
                href="https://drive.google.com/uc?export=download&id=${realId(item)}"
                target="_blank"
                rel="noopener noreferrer"
                title="${trEn('İndir', 'Download')}"
                class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
              >
                <i data-lucide="download" class="size-3.5"></i>
              </a>
            ` : ''}
            <a
              href="${esc(safeLink(item.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(realId(item))}/view`))}"
              target="_blank"
              rel="noopener noreferrer"
              class="size-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition"
            >
              <i data-lucide="external-link" class="size-3.5"></i>
            </a>
          </div>
        </div>
      `;
    }

    // ================= IN-PAGE UNIVERSAL VIEWER MODAL =================
    function findNodeRecursively(nodes, targetId) {
      for (const node of nodes) {
        if (node.id === targetId) return node;
        if (node.children) {
          const found = findNodeRecursively(node.children, targetId);
          if (found) return found;
        }
      }
      return null;
    }

    // ================= INDEXEDDB PERSISTENT PDF CACHE =================
    const PDF_CACHE_DB = 'AnkuPdfCacheDB';
    const PDF_CACHE_STORE = 'pdfs';

    function openPdfCacheDB() {
      return new Promise((resolve) => {
        if (!window.indexedDB) {
          resolve(null);
          return;
        }
        try {
          const request = indexedDB.open(PDF_CACHE_DB, 1);
          request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(PDF_CACHE_STORE)) {
              db.createObjectStore(PDF_CACHE_STORE, { keyPath: 'id' });
            }
          };
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    }

    async function getCachedPdfBlob(id) {
      try {
        const db = await openPdfCacheDB();
        if (!db) return null;
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(PDF_CACHE_STORE, 'readonly');
            const store = tx.objectStore(PDF_CACHE_STORE);
            const req = store.get(id);
            req.onsuccess = () => resolve(req.result ? req.result.blob : null);
            req.onerror = () => resolve(null);
          } catch (e) {
            resolve(null);
          }
        });
      } catch (e) {
        return null;
      }
    }

    async function saveCachedPdfBlob(id, blob, name) {
      try {
        const db = await openPdfCacheDB();
        if (!db) return;
        const tx = db.transaction(PDF_CACHE_STORE, 'readwrite');
        const store = tx.objectStore(PDF_CACHE_STORE);
        store.put({ id, blob, name, time: Date.now() });
      } catch (e) {
        console.warn('IndexedDB save failed:', e);
      }
    }

    async function clearPdfCache() {
      try {
        for (const blobUrl of sessionBlobCache.values()) {
          try { URL.revokeObjectURL(blobUrl); } catch (_) {}
        }
        sessionBlobCache.clear();
        const db = await openPdfCacheDB();
        if (!db) return;
        const tx = db.transaction(PDF_CACHE_STORE, 'readwrite');
        tx.objectStore(PDF_CACHE_STORE).clear();
      } catch (e) {}
    }
    window.clearPdfCache = clearPdfCache;

    let currentViewingNode = null;
    let currentViewerMode = 0;
    let activeStreamAbort = null;
    const MAX_SESSION_BLOBS = 2;
    const MOBILE_PDF_RANGE_THRESHOLD = 12 * 1024 * 1024;
    const MOBILE_PDF_CACHE_MAX_BYTES = 20 * 1024 * 1024;
    const sessionBlobCache = new Map();

    function setSessionBlob(id, blobUrl) {
      if (sessionBlobCache.has(id)) {
        const old = sessionBlobCache.get(id);
        if (old !== blobUrl) {
          try { URL.revokeObjectURL(old); } catch (_) {}
        }
        sessionBlobCache.delete(id);
      }
      sessionBlobCache.set(id, blobUrl);
      while (sessionBlobCache.size > MAX_SESSION_BLOBS) {
        const oldestKey = sessionBlobCache.keys().next().value;
        const oldestUrl = sessionBlobCache.get(oldestKey);
        sessionBlobCache.delete(oldestKey);
        try { URL.revokeObjectURL(oldestUrl); } catch (_) {}
      }
    }

    function shouldUseCanvasPdfViewer() {
      return Boolean(window.PortalPdfViewer && typeof window.PortalPdfViewer.open === 'function' && window.PortalPdfViewer.isMobileLike());
    }

    function hideCanvasPdfViewer() {
      if (window.PortalPdfViewer && typeof window.PortalPdfViewer.close === 'function') {
        window.PortalPdfViewer.close();
      }
      const frame = $('viewerFrame');
      if (frame) frame.classList.remove('hidden');
    }

    function showCanvasPdfSurface() {
      const frame = $('viewerFrame');
      if (frame) {
        frame.classList.add('hidden');
        if (frame.src !== 'about:blank') setViewerFrameSrc('about:blank', true);
      }
    }

    async function validPdfBlob(blob) {
      return blob?.type === 'application/pdf' && (await blob.slice(0,5).text()) === '%PDF-';
    }
    async function loadDirectStream(node) {
      if (!node) return;
      const id = realId(node);
      const mime = realMime(node);
      const isPdfFile = mime === 'application/pdf' || node.name.toLowerCase().endsWith('.pdf');
      // Only render verified PDFs as same-origin blobs/canvas; other formats stay in Google's isolated viewer.
      if (!isPdfFile) {
        hideCanvasPdfViewer();
        currentViewerMode = 1;
        $('viewerServerBadge').textContent = 'Drive';
        setViewerFrameSrc(getPreviewUrl(node));
        return;
      }
      const useCanvasPdf = shouldUseCanvasPdfViewer();
      const loader = $('viewerLoader');
      const streamBox = $('viewerStreamProgress');
      const bar = $('viewerProgressBar');
      const percentEl = $('viewerProgressPercent');
      const mbEl = $('viewerProgressMb');
      const statusEl = $('viewerStreamStatus');
      const serverBadge = $('viewerServerBadge');

      if (activeStreamAbort) {
        activeStreamAbort.abort();
        activeStreamAbort = null;
      }

      loader.classList.add('hidden');

      if (useCanvasPdf) {
        showCanvasPdfSurface();
      } else {
        hideCanvasPdfViewer();
        // 1. Instant RAM cache check (desktop blob iframe path)
        if (sessionBlobCache.has(id)) {
          streamBox.classList.add('hidden');
          setViewerFrameSrc(sessionBlobCache.get(id));
          serverBadge.textContent = trEn('Önbellek', 'Cached');
          return;
        }
      }

      // 2. Persistent IndexedDB cache check
      const cachedBlob = await getCachedPdfBlob(id);
      if (cachedBlob && await validPdfBlob(cachedBlob)) {
        if (useCanvasPdf) {
          try {
            streamBox.classList.add('hidden');
            loader.classList.remove('hidden');
            const bytes = new Uint8Array(await cachedBlob.arrayBuffer());
            await window.PortalPdfViewer.open({
              container: $('viewerStage'),
              data: bytes,
            });
            loader.classList.add('hidden');
            serverBadge.textContent = trEn('Önbellek', 'Cached');
            return;
          } catch (cacheRenderErr) {
            console.warn('Önbellekteki PDF canvas modunda açılamadı, Drive önizlemeye geçiliyor:', cacheRenderErr);
            hideCanvasPdfViewer();
            loader.classList.remove('hidden');
            currentViewerMode = 1;
            setViewerFrameSrc(`https://drive.google.com/file/d/${id}/preview`);
            serverBadge.textContent = 'Drive';
            return;
          }
        }
        const blobUrl = URL.createObjectURL(cachedBlob);
        setSessionBlob(id, blobUrl);
        streamBox.classList.add('hidden');
        setViewerFrameSrc(blobUrl);
        serverBadge.textContent = trEn('Önbellek', 'Cached');
        return;
      }

      // 3. Initiate active stream (or HTTP Range streaming on mobile for large PDFs)
      streamBox.classList.remove('hidden');
      $('viewerStreamTitle').textContent = node.name;
      if (statusEl) statusEl.textContent = trEn('Sunucuya bağlanılıyor...', 'Connecting to server...');
      bar.style.width = '3%';
      percentEl.textContent = '0%';
      const totalBytes = (node.size && !isNaN(node.size)) ? Number(node.size) : 0;
      const totalMbStr = totalBytes > 0 ? (totalBytes / (1024 * 1024)).toFixed(1) + ' MB' : '...';
      mbEl.textContent = `0.0 MB / ${totalMbStr}`;
      serverBadge.textContent = trEn('Aktarılıyor...', 'Streaming...');
      lucide.createIcons();

      const controller = new AbortController();
      activeStreamAbort = controller;
      const streamUrl = DRIVE_PROXY + '?mode=media&file=' + encodeURIComponent(id);

      // Large PDFs on mobile use HTTP Range requests so only viewed pages are fetched into RAM.
      if (useCanvasPdf && totalBytes > MOBILE_PDF_RANGE_THRESHOLD) {
        const rangeTimeoutId = setTimeout(() => {
          if (activeStreamAbort === controller) {
            console.warn('PDF parça aktarımı zaman aşımına uğradı, Drive önizlemeye geçiliyor');
            controller.abort('timeout');
            window.PortalPdfViewer?.close?.();
          }
        }, 25000);
        try {
          if (statusEl) statusEl.textContent = trEn('Sayfalar hazırlanıyor...', 'Preparing pages...');
          await window.PortalPdfViewer.open({
            container: $('viewerStage'),
            url: streamUrl,
            httpHeaders: DRIVE_HEADERS,
            fileSize: totalBytes,
            onProgress: (prog) => {
              if (!prog || !prog.loaded) return;
              const expected = prog.total || totalBytes;
              const loadedMb = (prog.loaded / (1024 * 1024)).toFixed(1);
              if (expected > 0) {
                const percent = Math.min(99, Math.round((prog.loaded / expected) * 100));
                bar.style.width = Math.max(8, percent) + '%';
                percentEl.textContent = percent + '%';
                mbEl.textContent = `${loadedMb} / ${(expected / (1024 * 1024)).toFixed(1)} MB`;
              } else {
                bar.style.width = '50%';
                mbEl.textContent = `${loadedMb} MB`;
              }
            },
          });
          clearTimeout(rangeTimeoutId);
          if (controller.signal.aborted) return;
          activeStreamAbort = null;
          streamBox.classList.add('hidden');
          loader.classList.add('hidden');
          serverBadge.textContent = trEn('Doğrudan', 'Direct');
          return;
        } catch (err) {
          clearTimeout(rangeTimeoutId);
          if (controller.signal.aborted && controller.signal.reason !== 'timeout') {
            return;
          }
          console.warn('Parçalı PDF aktarımı sağlanamadı, Drive moduna geçiliyor:', err);
          activeStreamAbort = null;
          hideCanvasPdfViewer();
          streamBox.classList.add('hidden');
          loader.classList.remove('hidden');
          currentViewerMode = 1;
          setViewerFrameSrc(`https://drive.google.com/file/d/${id}/preview`);
          serverBadge.textContent = 'Drive';
          return;
        }
      }

      const timeoutId = setTimeout(() => {
        if (activeStreamAbort === controller) {
          console.warn('Bağlantı zaman aşımına uğradı, Drive önizlemeye geçiliyor');
          controller.abort('timeout');
        }
      }, 25000);

      try {
        const response = await fetch(streamUrl, {
          headers: DRIVE_HEADERS,
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('text/html')) {
          throw new Error('Geçersiz yanıt tipi (HTML)');
        }

        const headerLen = response.headers.get('content-length');
        const expectedTotal = (headerLen && !isNaN(headerLen) && Number(headerLen) > 0)
          ? Number(headerLen)
          : totalBytes;

        if (statusEl) statusEl.textContent = trEn('Tarayıcıya aktarılıyor...', 'Streaming to browser...');

        const reader = response.body.getReader();
        const chunks = [];
        let loaded = 0;
        let lastUiUpdate = 0;
        const startTime = Date.now();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          chunks.push(value);
          loaded += value.length;

          const now = Date.now();
          if (now - lastUiUpdate > 30 || (expectedTotal > 0 && loaded >= expectedTotal)) {
            lastUiUpdate = now;
            const loadedMb = (loaded / (1024 * 1024)).toFixed(1);
            if (expectedTotal > 0) {
              const percent = Math.min(99, Math.round((loaded / expectedTotal) * 100));
              const tMb = (expectedTotal / (1024 * 1024)).toFixed(1);
              bar.style.width = Math.max(3, percent) + '%';
              percentEl.textContent = percent + '%';

              const elapsedSec = (now - startTime) / 1000;
              const speedMb = elapsedSec > 0.4 ? (loaded / (1024 * 1024) / elapsedSec).toFixed(1) : null;
              mbEl.textContent = speedMb
                ? `${loadedMb} / ${tMb} MB • ${speedMb} MB/s`
                : `${loadedMb} / ${tMb} MB`;
            } else {
              bar.style.width = '60%';
              mbEl.textContent = `${loadedMb} MB ${trEn('aktarıldı', 'transferred')}`;
            }
          }
        }

        bar.style.width = '100%';
        percentEl.textContent = '100%';
        if (statusEl) statusEl.textContent = trEn('Açılıyor...', 'Opening...');

        const blob = new Blob(chunks, { type: 'application/pdf' });
        chunks.length = 0;
        if (!await validPdfBlob(blob)) throw new Error('Geçersiz PDF dosyası');

        if (!useCanvasPdf || blob.size <= MOBILE_PDF_CACHE_MAX_BYTES) {
          saveCachedPdfBlob(id, blob, node.name);
        }

        if (useCanvasPdf) {
          const bytes = new Uint8Array(await blob.arrayBuffer());
          if (controller.signal.aborted) return;
          await window.PortalPdfViewer.open({
            container: $('viewerStage'),
            data: bytes,
          });
          if (controller.signal.aborted) {
            window.PortalPdfViewer?.close?.();
            return;
          }
          activeStreamAbort = null;
          streamBox.classList.add('hidden');
          loader.classList.add('hidden');
          serverBadge.textContent = trEn('Doğrudan', 'Direct');
          return;
        }

        const blobUrl = URL.createObjectURL(blob);
        setSessionBlob(id, blobUrl);

        activeStreamAbort = null;
        streamBox.classList.add('hidden');
        setViewerFrameSrc(blobUrl);
        serverBadge.textContent = trEn('Doğrudan', 'Direct');

      } catch (err) {
        clearTimeout(timeoutId);
        if (controller.signal.aborted && controller.signal.reason !== 'timeout') {
          return;
        }
        console.warn('Doğrudan aktarım sağlanamadı, Drive moduna geçiliyor:', err);
        activeStreamAbort = null;
        hideCanvasPdfViewer();
        streamBox.classList.add('hidden');
        loader.classList.remove('hidden');
        currentViewerMode = 1;
        setViewerFrameSrc(`https://drive.google.com/file/d/${id}/preview`);
        serverBadge.textContent = 'Drive';
      }
    }

    window.openViewerModal = function(fileId, courseCode) {
      if (!driveTree) return;
      const fileNode = findNodeRecursively(driveTree, fileId);
      if (!fileNode) return;

      currentViewingNode = fileNode;

      const modal = $('viewerModal');
      const frame = $('viewerFrame');
      const loader = $('viewerLoader');
      const streamBox = $('viewerStreamProgress');
      const title = $('viewerFileTitle');
      const breadcrumb = $('viewerFileBreadcrumb');
      const extBtn = $('viewerExternalBtn');
      const downloadBtn = $('viewerDownloadBtn');
      const serverBadge = $('viewerServerBadge');

      const sizeStr = formatFileSize(fileNode.size);
      title.textContent = fileNode.name;
      breadcrumb.textContent = `${courseCode}${sizeStr && sizeStr !== '—' ? ' • ' + sizeStr : ''}`;
      extBtn.href = safeLink(fileNode.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(realId(fileNode))}/view`);

      const id = realId(fileNode);
      downloadBtn.href = `https://drive.google.com/uc?export=download&id=${id}`;

      const kind = getFileKind(fileNode);

      if (!modal.open && !(history.state && history.state.viewer)) {
        history.pushState({ viewer: true }, '', location.href);
      }
      document.documentElement.classList.add('viewer-modal-open');
      if (!modal.open) {
        modal.showModal();
      }
      if (document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }

      streamBox.classList.add('hidden');
      loader.classList.remove('hidden');
      frame.onload = () => loader.classList.add('hidden');

      const yt = extractYouTubeId(fileNode.name) || extractYouTubeId(fileNode.description);
      if (yt) {
        hideCanvasPdfViewer();
        extBtn.href = `https://www.youtube.com/watch?v=${yt}`;
        downloadBtn.classList.add('hidden');
        $('viewerSwitchServerBtn').classList.add('hidden');
        const origin = encodeURIComponent(location.origin);
        setViewerFrameSrc(`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&modestbranding=1&origin=${origin}`);
      } else {
        downloadBtn.classList.remove('hidden');
        $('viewerSwitchServerBtn').classList.remove('hidden');

        const mime = realMime(fileNode);
        const isPdf = kind === 'pdf' || (mime && mime.includes('pdf')) || fileNode.name.toLowerCase().endsWith('.pdf');
        const isLarge = fileNode.size && Number(fileNode.size) > 20 * 1024 * 1024;
        const preferMobilePdf = isPdf && shouldUseCanvasPdfViewer();

        if (isPdf && (isLarge || preferMobilePdf)) {
          currentViewerMode = 0;
          loadDirectStream(fileNode);
        } else {
          hideCanvasPdfViewer();
          currentViewerMode = 1;
          serverBadge.textContent = 'Drive';
          setViewerFrameSrc(getPreviewUrl(fileNode));
        }
      }

      lucide.createIcons();
    };

    $('viewerSwitchServerBtn').onclick = () => {
      if (!currentViewingNode) return;
      currentViewerMode = (currentViewerMode + 1) % 3;
      const loader = $('viewerLoader');
      const id = realId(currentViewingNode);
      const serverBadge = $('viewerServerBadge');

      if (currentViewerMode === 0) {
        loadDirectStream(currentViewingNode);
      } else if (currentViewerMode === 1) {
        if (activeStreamAbort) { activeStreamAbort.abort(); activeStreamAbort = null; }
        hideCanvasPdfViewer();
        $('viewerStreamProgress').classList.add('hidden');
        loader.classList.remove('hidden');
        setViewerFrameSrc(`https://drive.google.com/file/d/${id}/preview`);
        serverBadge.textContent = 'Drive';
      } else {
        if (activeStreamAbort) { activeStreamAbort.abort(); activeStreamAbort = null; }
        hideCanvasPdfViewer();
        $('viewerStreamProgress').classList.add('hidden');
        loader.classList.remove('hidden');
        setViewerFrameSrc(`https://docs.google.com/viewer?srcid=${id}&pid=explorer&efh=false&a=v&chrome=false&embedded=true`);
        serverBadge.textContent = 'Docs';
      }
    };

    $('cancelStreamBtn').onclick = () => {
      if (activeStreamAbort) {
        activeStreamAbort.abort();
        activeStreamAbort = null;
      }
      hideCanvasPdfViewer();
      $('viewerStreamProgress').classList.add('hidden');
      if (currentViewingNode) {
        const id = realId(currentViewingNode);
        currentViewerMode = 1;
        $('viewerLoader').classList.remove('hidden');
        setViewerFrameSrc(`https://drive.google.com/file/d/${id}/preview`);
        $('viewerServerBadge').textContent = 'Drive';
      }
    };

    // A fresh frame avoids cross-origin navigation restrictions and stale viewer history.
    function setViewerFrameSrc(url, keepHidden = false) {
      const previous = $('viewerFrame');
      const frame = previous.cloneNode(false);
      if (keepHidden) frame.classList.add('hidden');
      else frame.classList.remove('hidden');
      frame.onload = () => $('viewerLoader').classList.add('hidden');
      frame.src = PortalSecurity.frameUrl(url);
      previous.replaceWith(frame);
    }

    let skipNextViewerPop = false;

    function cleanupViewerState() {
      document.documentElement.classList.remove('viewer-modal-open');
      if (!skipNextViewerPop && history.state && history.state.viewer) {
        skipNextViewerPop = true;
        history.back();
      }
      if (activeStreamAbort) {
        activeStreamAbort.abort();
        activeStreamAbort = null;
      }
      hideCanvasPdfViewer();
      hideFullscreenToast();
      if (isViewerFullscreen()) {
        exitViewerFullscreen();
      }
      $('viewerStreamProgress').classList.add('hidden');
      setViewerFrameSrc('about:blank');
    }

    function closeViewerModal() {
      cleanupViewerState();
      $('viewerModal').close();
    }

    $('viewerModal').addEventListener('close', cleanupViewerState);
    $('viewerCloseBtn').onclick = closeViewerModal;
    $('viewerBackBtn').onclick = closeViewerModal;

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
        dialog.addEventListener('click', (event) => {
          if (event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const isDialogContent = (
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width
          );
          if (isDialogContent) return;
          dialog.close();
        });
      });
    }

    let fullscreenToastTimer = null;
    let fullscreenExitHideTimer = null;

    function isViewerFullscreen() {
      const stage = $('viewerStage');
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      return fsEl === stage || stage.classList.contains('is-fullscreen');
    }

    function showFullscreenToast() {
      const toast = $('viewerFullscreenToast');
      if (!toast) return;
      if (fullscreenToastTimer) clearTimeout(fullscreenToastTimer);
      toast.classList.add('show-toast');
      fullscreenToastTimer = setTimeout(() => {
        toast.classList.remove('show-toast');
      }, 3200);
    }

    function hideFullscreenToast() {
      const toast = $('viewerFullscreenToast');
      if (!toast) return;
      if (fullscreenToastTimer) {
        clearTimeout(fullscreenToastTimer);
        fullscreenToastTimer = null;
      }
      toast.classList.remove('show-toast');
    }

    function enterViewerFullscreen() {
      const stage = $('viewerStage');
      const req = stage.requestFullscreen || stage.webkitRequestFullscreen;
      if (req) {
        req.call(stage).catch(() => {
          stage.classList.add('is-fullscreen');
          onViewerFullscreenChange();
        });
      } else {
        stage.classList.add('is-fullscreen');
        onViewerFullscreenChange();
      }
    }

    function exitViewerFullscreen() {
      const stage = $('viewerStage');
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) exit.call(document).catch(() => {});
      }
      if (stage.classList.contains('is-fullscreen')) {
        stage.classList.remove('is-fullscreen');
        onViewerFullscreenChange();
      }
    }

    function onViewerFullscreenChange() {
      const topZone = $('viewerFullscreenTopZone');
      if (isViewerFullscreen()) {
        showFullscreenToast();
      } else {
        hideFullscreenToast();
        topZone?.classList.remove('show-exit-btn');
      }
    }

    document.addEventListener('fullscreenchange', onViewerFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onViewerFullscreenChange);

    $('viewerFullscreenBtn').onclick = () => {
      if (!isViewerFullscreen()) {
        enterViewerFullscreen();
      } else {
        exitViewerFullscreen();
      }
    };

    $('viewerFullscreenExitBtn').onclick = () => {
      exitViewerFullscreen();
    };

    const fsTopZone = $('viewerFullscreenTopZone');
    if (fsTopZone) {
      fsTopZone.addEventListener('mouseenter', () => {
        if (!isViewerFullscreen()) return;
        if (fullscreenExitHideTimer) clearTimeout(fullscreenExitHideTimer);
        fsTopZone.classList.add('show-exit-btn');
      });

      fsTopZone.addEventListener('mouseleave', () => {
        if (fullscreenExitHideTimer) clearTimeout(fullscreenExitHideTimer);
        fullscreenExitHideTimer = setTimeout(() => {
          fsTopZone.classList.remove('show-exit-btn');
        }, 350);
      });
    }

    document.addEventListener('mousemove', (e) => {
      if (!isViewerFullscreen() || !fsTopZone) return;
      if (e.clientY <= 28) {
        if (fullscreenExitHideTimer) clearTimeout(fullscreenExitHideTimer);
        fsTopZone.classList.add('show-exit-btn');
      } else if (e.clientY > 72 && !fsTopZone.matches(':hover')) {
        fsTopZone.classList.remove('show-exit-btn');
      }
    });

    const staffCopyTimers = new WeakMap();

    window.copyInstructorEmail = function(email, btnEl) {
      if (!email) return;
      const contact = btnEl.closest('.staff-contact');
      navigator.clipboard.writeText(email).then(() => {
        if (contact) {
          const label = contact.querySelector('.staff-contact-text');
          const status = contact.querySelector('.staff-copy-status');
          const copied = trEn('Kopyalandı', 'Copied');
          clearTimeout(staffCopyTimers.get(contact));
          label.textContent = copied;
          status.textContent = copied;
          staffCopyTimers.set(contact, setTimeout(() => {
            label.textContent = email;
            status.textContent = '';
          }, 1200));
          return;
        }
        const textSpan = btnEl.querySelector('.email-text');
        const originalText = textSpan.textContent;

        textSpan.textContent = trEn('Kopyalandı ✓', 'Copied ✓');
        btnEl.classList.add('text-emerald-600', 'dark:text-emerald-400');

        setTimeout(() => {
          textSpan.textContent = originalText;
          btnEl.classList.remove('text-emerald-600', 'dark:text-emerald-400');
        }, 1500);
      }).catch(() => {
        prompt(contact ? trEn('Kopyala:', 'Copy:') : trEn('E-posta:', 'Email:'), email);
      });
    };

    // ================= EDIT COURSE METADATA =================
    window.openEditCourseModal = function(courseCode) {
      if (window.portalEditCourse) return window.portalEditCourse(courseCode);
      return;
      currentEditingCourseCode = courseCode;
      const meta = courseMetadata[courseCode] || { name: courseCode, instructor: '', email: '', credits: '', links: [] };

      $('editModalCourseCode').textContent = `${courseCode} ${trEn('Düzenle', 'Edit')}`;
      $('editCourseName').value = meta.name || '';
      $('editCourseInstructor').value = meta.instructor || '';
      $('editCourseEmail').value = meta.email || '';
      $('editCourseCredits').value = meta.credits || '';

      renderEditLinksRows(meta.links || []);
      $('editCourseModal').showModal();
      lucide.createIcons();
    };

    function renderEditLinksRows(links) {
      const container = $('editLinksContainer');
      container.innerHTML = links.map((link) => `
        <div class="flex items-center gap-2 link-row">
          <input type="text" placeholder="${trEn('Başlık', 'Title')}" value="${esc(link.title)}" class="h-8 w-1/3 px-2.5 bg-background border border-input rounded-md text-xs text-foreground">
          <input type="url" placeholder="https://..." value="${esc(link.url)}" class="h-8 flex-1 px-2.5 bg-background border border-input rounded-md text-xs text-foreground">
          <button type="button" data-portal-click="removeParent" data-portal-click-args="[{&quot;$context&quot;:&quot;element&quot;}]" class="size-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive">
            <i data-lucide="trash-2" class="size-4"></i>
          </button>
        </div>
      `).join('');
      lucide.createIcons();
    }

    $('addNewLinkRowBtn').onclick = () => {
      const container = $('editLinksContainer');
      const div = document.createElement('div');
      div.className = 'flex items-center gap-2 link-row';
      div.innerHTML = `
        <input type="text" placeholder="${trEn('Başlık', 'Title')}" value="" class="h-8 w-1/3 px-2.5 bg-background border border-input rounded-md text-xs text-foreground">
        <input type="url" placeholder="https://..." value="" class="h-8 flex-1 px-2.5 bg-background border border-input rounded-md text-xs text-foreground">
        <button type="button" data-portal-click="removeParent" data-portal-click-args="[{&quot;$context&quot;:&quot;element&quot;}]" class="size-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive">
          <i data-lucide="trash-2" class="size-4"></i>
        </button>
      `;
      container.appendChild(div);
      lucide.createIcons();
    };

    $('closeEditCourseBtn').onclick = () => $('editCourseModal').close();
    $('cancelEditCourseBtn').onclick = () => $('editCourseModal').close();

    $('editCourseForm').onsubmit = (e) => {
      e.preventDefault();
      if (!currentEditingCourseCode) return;

      const code = currentEditingCourseCode;
      const meta = courseMetadata[code] || {};

      meta.name = $('editCourseName').value.trim() || code;
      meta.instructor = $('editCourseInstructor').value.trim();
      meta.email = $('editCourseEmail').value.trim();
      meta.credits = $('editCourseCredits').value.trim();

      const linkRows = document.querySelectorAll('.link-row');
      meta.links = [];
      linkRows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const title = inputs[0].value.trim();
        const url = inputs[1].value.trim();
        if (title && url) {
          meta.links.push({ title, url, icon: 'external-link' });
        }
      });

      courseMetadata[code] = meta;
      localStorage.setItem('anku_course_meta_v11', JSON.stringify(courseMetadata));

      $('editCourseModal').close();
      renderSidebarCourses();
      if (activeCourseId) {
        renderCourseHub(activeCourseId);
      } else {
        renderWelcomeHub();
      }
    };

    $('copyInfoTxtBtn').onclick = () => {
      if (!currentEditingCourseCode) return;
      const code = currentEditingCourseCode;

      let sample = `# ${code}\n`;
      sample += `Hoca: ${$('editCourseInstructor').value.trim()}\n`;
      sample += `Email: ${$('editCourseEmail').value.trim()}\n`;
      sample += `Kredi: ${$('editCourseCredits').value.trim()}\n`;

      const linkRows = document.querySelectorAll('.link-row');
      linkRows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const title = inputs[0].value.trim();
        const url = inputs[1].value.trim();
        if (title && url) {
          sample += `Link: ${title} | ${url}\n`;
        }
      });

      navigator.clipboard.writeText(sample);
    };


    // ================= THEME TOGGLE =================
    function applyResolvedTheme(storedVal) {
      const meta = document.querySelector('meta[name="color-scheme"]');
      const themeColor = $('portalThemeColor');
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = storedVal === 'dark' || (storedVal !== 'light' && sysDark);
      const scheme = isDark ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', isDark);
      if (meta) meta.content = themeColor ? scheme : (storedVal ?? 'light dark');
      if (themeColor) themeColor.content = isDark ? '#09090b' : '#ffffff';
    }

    function switchTheme() {
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const sysScheme = sysDark ? 'dark' : 'light';
      const currentlyDark = document.documentElement.classList.contains('dark');
      const targetScheme = currentlyDark ? 'light' : 'dark';

      try {
        if (targetScheme === sysScheme) {
          localStorage.removeItem('color-scheme');
          applyResolvedTheme(null);
        } else {
          localStorage.setItem('color-scheme', targetScheme);
          applyResolvedTheme(targetScheme);
        }
      } catch (e) {
        applyResolvedTheme(targetScheme);
      }
    }

    // ---------- Seamless Circular Theme Transition ----------
    let isThemeSwitching = false;

    $('themeToggleBtn').onclick = async (event) => {
      if (isThemeSwitching) return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduceMotion) {
        switchTheme();
        return;
      }

      isThemeSwitching = true;
      const rect = $('themeToggleBtn').getBoundingClientRect();
      const x = event && typeof event.clientX === 'number' && event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
      const y = event && typeof event.clientY === 'number' && event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      try {
        const transition = document.startViewTransition(() => {
          document.documentElement.classList.add('theme-transitioning');
          switchTheme();
          void document.documentElement.offsetHeight;
        });

        await transition.ready;
        document.documentElement.classList.remove('theme-transitioning');

        const anim = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 480,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );

        await anim.finished;
      } catch (e) {
        // Graceful handling of transition cancellation
      } finally {
        document.documentElement.classList.remove('theme-transitioning');
        isThemeSwitching = false;
      }
    };

    window.addEventListener('storage', (e) => {
      if (e.key === PORTAL_LANG_STORAGE_KEY && ['tr', 'en'].includes(e.newValue)) window.setPortalLanguage(e.newValue);
      if (e.key === 'color-scheme') {
        applyResolvedTheme(e.newValue);
      }
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      try {
        const stored = localStorage.getItem('color-scheme');
        if (!stored) applyResolvedTheme(null);
      } catch (e) {}
    });

    // ================= TOP GLOBAL SEARCH BAR (COURSES, STAFF, IMPORTANT DATES, FILES) =================
    function normalizeTr(str) {
      return String(str || '')
        .toLocaleLowerCase('tr-TR')
        .replace(/ı/g, 'i')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/â/g, 'a');
    }

    window.closeGlobalSearchDropdown = function() {
      const dd = $('globalSearchDropdown');
      if (dd) dd.classList.add('hidden');
    };

    window.clearGlobalSearch = function() {
      const inp = $('globalSearchInput');
      if (inp) {
        inp.value = '';
        inp.focus();
      }
      $('globalSearchClearBtn')?.classList.add('hidden');
      $('globalSearchKbdHint')?.classList.remove('hidden');
      closeGlobalSearchDropdown();
    };

    window.selectGlobalSearchCourse = function(code) {
      closeGlobalSearchDropdown();
      selectCourseByCode(code);
    };

    window.selectGlobalSearchStaff = function(staffId) {
      closeGlobalSearchDropdown();
      goToStaffPage(staffId);
    };

    window.selectGlobalSearchFile = function(fileId, courseCode) {
      closeGlobalSearchDropdown();
      openViewerModal(fileId, courseCode);
    };

    window.navigateToEventFromSearch = function(dateStr) {
      closeGlobalSearchDropdown();
      if (!dateStr) return;
      const [y, m] = dateStr.split('-').map(Number);
      calendarViewDate = new Date(y, m - 1, 1);
      calendarActiveDateStr = dateStr;
      if (activeView !== 'home') {
        goHome();
      } else {
        refreshCalendarWidget();
      }
      setTimeout(() => {
        const calEl = document.getElementById('academicCalendarContainer');
        if (calEl) {
          calEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        const targetCell = document.querySelector(`.calendar-day-cell[data-date="${dateStr}"]`);
        if (targetCell) {
          showCalendarDayPopover(targetCell, dateStr, true);
        }
      }, 120);
    };

    window.handleGlobalSearchFocus = function() {
      const inp = $('globalSearchInput');
      if (inp && inp.value.trim().length > 0) {
        handleGlobalSearchInput(inp.value);
      }
    };

    window.handleGlobalSearchInput = function(rawVal) {
      const dd = $('globalSearchDropdown');
      const clearBtn = $('globalSearchClearBtn');
      const kbdHint = $('globalSearchKbdHint');
      if (!dd) return;

      const val = String(rawVal || '').trim();
      if (val.length > 0) {
        clearBtn?.classList.remove('hidden');
        kbdHint?.classList.add('hidden');
      } else {
        clearBtn?.classList.add('hidden');
        kbdHint?.classList.remove('hidden');
        dd.classList.add('hidden');
        return;
      }

      const qNorm = normalizeTr(val);
      const qLower = val.toLocaleLowerCase('tr-TR');

      // 1. Search Courses (CURRICULUM_COURSES + courseMetadata)
      const matchedCourses = CURRICULUM_COURSES.filter(c => {
        const meta = courseMetadata[c.code] || c;
        const semStr = c.semester === 'guz' ? 'güz dönemi' : 'bahar dönemi';
        const hay = `${c.code} ${meta.name} ${formatCourseDisplayName(c.code, meta.name)} ${meta.instructor || ''} ${meta.assistantsText || ''} ${c.year}. sınıf ${semStr} ${formatClassOrdinal(c.year)} ${formatSemesterLabel(c.semester, true)}`;
        return normalizeTr(hay).includes(qNorm) || hay.toLocaleLowerCase('tr-TR').includes(qLower);
      }).slice(0, 6);

      // 2. Search Academic Staff (STAFF_DATA)
      const matchedStaff = STAFF_DATA.filter(s => {
        const hay = `${s.title} ${formatStaffTitle(s.title)} ${s.name} ${s.role || ''} ${formatStaffRole(s.role)} ${s.email || ''} ${(s.courses || []).join(' ')}`;
        return normalizeTr(hay).includes(qNorm) || hay.toLocaleLowerCase('tr-TR').includes(qLower);
      }).slice(0, 6);

      // 3. Search Important Dates & Exams (getAcademicEvents)
      const curYear = new Date().getFullYear();
      const allEvents = getCalendarEvents().filter(e => e.date && e.date.startsWith(String(curYear)));
      const matchedEvents = allEvents.filter(ev => {
        const [, m, d] = ev.date.split('-').map(Number);
        const monthName = `${MONTH_NAMES_TR[m - 1] || ''} ${MONTH_NAMES_EN[m - 1] || ''}`;
        const hay = `${ev.title} ${ev.courseCode} ${d} ${monthName} ${ev.date} sınav vize quiz proje exam midterm project`;
        return normalizeTr(hay).includes(qNorm) || hay.toLocaleLowerCase('tr-TR').includes(qLower);
      }).slice(0, 5);

      // 4. Search Drive Files & Materials
      const allFiles = driveTree ? collectAllFiles(driveTree) : [];
      const matchedFiles = allFiles.filter(item => {
        const hay = `${item.node.name} ${item.courseCode} ${item.folderPath}`;
        return normalizeTr(hay).includes(qNorm) || hay.toLocaleLowerCase('tr-TR').includes(qLower);
      }).slice(0, 8);

      const totalResults = matchedCourses.length + matchedStaff.length + matchedEvents.length + matchedFiles.length;

      if (totalResults === 0) {
        dd.innerHTML = `
          <div class="p-6 text-center text-xs text-muted-foreground">
            ${trEn('', 'No courses, staff, dates or files found for ')}"<span class="font-medium text-foreground">${esc(val)}</span>"${trEn(' için ders, öğretim görevlisi, tarih veya dosya bulunamadı.', '.')}
          </div>
        `;
        dd.classList.remove('hidden');
        return;
      }

      let html = `<div class="p-2 space-y-3">`;

      // Section: Courses
      if (matchedCourses.length > 0) {
        html += `
          <div>
            <div class="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5"><i data-lucide="book-open" class="size-3"></i> ${trEn('Dersler', 'Courses')}</span>
              <span class="font-mono text-[10px]">${matchedCourses.length}</span>
            </div>
            <div class="space-y-0.5 mt-0.5">
              ${matchedCourses.map(c => {
                const meta = courseMetadata[c.code] || c;
                const semLabel = `${formatClassOrdinal(c.year)} • ${formatSemesterLabel(c.semester)}`;
                return `
                  <button
                    type="button"
                    data-portal-click="selectGlobalSearchCourse" data-portal-click-args="[${jsArg(c.code)}]"
                    class="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-muted text-left transition group"
                  >
                    <div class="flex items-center gap-2.5 min-w-0">
                      <span class="rounded bg-primary-soft px-2 py-0.5 font-mono text-xs font-bold text-foreground shrink-0">${esc(c.code)}</span>
                      <div class="min-w-0">
                        <div class="text-xs font-semibold text-foreground truncate group-hover:underline">${esc(formatCourseDisplayName(c.code, meta.name))}</div>
                        <div class="text-[11px] text-muted-foreground truncate">${esc(semLabel)}${meta.instructor ? ' • ' + esc(meta.instructor) : ''}</div>
                      </div>
                    </div>
                    <i data-lucide="arrow-right" class="size-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition"></i>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // Section: Academic Staff
      if (matchedStaff.length > 0) {
        html += `
          <div>
            <div class="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5"><i data-lucide="users" class="size-3"></i> ${trEn('Öğretim Görevlileri & Asistanlar', 'Faculty & Assistants')}</span>
              <span class="font-mono text-[10px]">${matchedStaff.length}</span>
            </div>
            <div class="space-y-0.5 mt-0.5">
              ${matchedStaff.map(s => {
                const fullName = formatStaffFullName(s);
                const initials = getStaffInitials(s.name);
                return `
                  <button
                    type="button"
                    data-portal-click="selectGlobalSearchStaff" data-portal-click-args="[${jsArg(s.id)}]"
                    class="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-muted text-left transition group"
                  >
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="size-8 rounded-full overflow-hidden bg-muted border border-border flex items-center justify-center shrink-0">
                        ${s.photo ? `<img src="${esc(safeImage(s.photo))}" alt="" class="size-full object-cover object-top" data-portal-error="hideImage" data-portal-error-args="[{&quot;$context&quot;:&quot;element&quot;}]" />` : `<span class="text-[10px] font-bold text-muted-foreground">${esc(initials)}</span>`}
                      </div>
                      <div class="min-w-0">
                        <div class="text-xs font-semibold text-foreground truncate group-hover:underline">${esc(fullName)}</div>
                        <div class="text-[11px] text-muted-foreground truncate">
                          ${s.role ? esc(formatStaffRole(s.role)) + (s.email ? ' • ' : '') : ''}${s.email ? esc(s.email) : ''}
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      ${(s.courses || []).slice(0, 2).map(code => `<span class="rounded bg-secondary px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground">${esc(code)}</span>`).join('')}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // Section: Important Dates & Exams
      if (matchedEvents.length > 0) {
        html += `
          <div>
            <div class="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5"><i data-lucide="calendar" class="size-3"></i> ${trEn('Önemli Tarihler & Sınavlar', 'Important Dates & Exams')}</span>
              <span class="font-mono text-[10px]">${matchedEvents.length}</span>
            </div>
            <div class="space-y-0.5 mt-0.5">
              ${matchedEvents.map(ev => {
                const solid = getCourseSolidColor(ev.courseCode, ev);
                const [, m, d] = ev.date.split('-').map(Number);
                return `
                  <button
                    type="button"
                    data-portal-click="navigateToEventFromSearch" data-portal-click-args="[${jsArg(ev.date)}]"
                    class="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-muted text-left transition group"
                  >
                    <div class="flex items-center gap-2.5 min-w-0">
                      <span
                        class="inline-flex items-center justify-center px-2 py-0.5 rounded font-bold text-[11px] shrink-0"
                        style="background-color: ${solid.bg}; color: ${solid.text};"
                      >
                        ${d} ${getMonthShort(m - 1)}
                      </span>
                      <div class="min-w-0">
                        <div class="text-xs font-semibold text-foreground truncate group-hover:underline">${esc(ev.title)}</div>
                        <div class="text-[11px] text-muted-foreground truncate">${esc(ev.courseCode)}${ev.time ? ' • ' + trEn('Saat', 'Time') + ' ' + esc(ev.time) : ''}</div>
                      </div>
                    </div>
                    <span class="text-[11px] text-muted-foreground font-mono shrink-0">${trEn('Takvimde Gör', 'View in Calendar')}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      // Section: Files & Materials
      if (matchedFiles.length > 0) {
        html += `
          <div>
            <div class="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5"><i data-lucide="file-text" class="size-3"></i> ${trEn('Dosyalar & Materyaller', 'Files & Materials')}</span>
              <span class="font-mono text-[10px]">${matchedFiles.length}</span>
            </div>
            <div class="space-y-0.5 mt-0.5">
              ${matchedFiles.map(({ node, courseCode, folderPath }) => {
                const kind = getFileKind(node);
                const conf = KIND_CONFIG[kind] || KIND_CONFIG.file;
                return `
                  <button
                    type="button"
                    data-portal-click="selectGlobalSearchFile" data-portal-click-args="[${jsArg(node.id)}, ${jsArg(courseCode)}]"
                    class="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-muted text-left transition group"
                  >
                    <div class="flex items-center gap-2.5 min-w-0">
                      <div class="size-7 rounded bg-primary-soft text-primary flex items-center justify-center shrink-0">
                        <i data-lucide="${conf.icon}" class="size-3.5"></i>
                      </div>
                      <div class="min-w-0">
                        <div class="text-xs font-medium text-foreground truncate group-hover:underline">${esc(node.name)}</div>
                        <div class="text-[11px] text-muted-foreground truncate">${esc(courseCode)} • ${esc(folderPath)}</div>
                      </div>
                    </div>
                    <span class="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-secondary-foreground shrink-0">${conf.badge}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      html += `</div>`;
      dd.innerHTML = html;
      dd.classList.remove('hidden');
      lucide.createIcons({ root: dd });
    };

    // Close global search dropdown when clicking outside
    document.addEventListener('click', (e) => {
      const wrapper = $('globalSearchWrapper');
      if (wrapper && !wrapper.contains(e.target)) {
        closeGlobalSearchDropdown();
      }
    });

    // ================= SIDEBAR & SHORTCUTS =================
    $('refreshBtn').onclick = () => {
      localStorage.removeItem('anku_tree_cache_v3');
      loadDriveData();
    };

    function toggleMobileSidebar(show) {
      $('sidebar').classList.toggle('-translate-x-full', !show);
      $('sidebarBackdrop').classList.toggle('hidden', !show);
      document.documentElement.classList.toggle('mobile-sidebar-open', !!show);
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) document.documentElement.classList.remove('mobile-sidebar-open');
    });

    function openCourseNavigation() {
      if (window.innerWidth < 768) {
        toggleMobileSidebar(true);
      } else {
        $('sidebarWrapper').setAttribute('data-state', 'expanded');
      }
      $('courseListNav').querySelector('button')?.focus({ preventScroll: true });
    }

    function toggleSidebarAction() {
      if (window.innerWidth < 768) {
        const isHidden = $('sidebar').classList.contains('-translate-x-full');
        toggleMobileSidebar(isHidden);
      } else {
        const wrapper = $('sidebarWrapper');
        const nextState = wrapper.getAttribute('data-state') === 'collapsed' ? 'expanded' : 'collapsed';
        wrapper.setAttribute('data-state', nextState);
      }
    }

    $('sidebarTriggerBtn').onclick = toggleSidebarAction;
    $('mobileCloseSidebarBtn').onclick = () => toggleMobileSidebar(false);
    $('sidebarBackdrop').onclick = () => toggleMobileSidebar(false);

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebarAction();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('globalSearchInput')?.focus();
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        $('globalSearchInput')?.focus();
      } else if (e.key === 'Escape') {
        closeGlobalSearchDropdown();
      }
    });


    // ================= LANGUAGE SWITCHER =================
    const STATIC_TRANSLATIONS = [
      // [selector, attr|null, tr, en]
      ["label[for=\"editCourseName\"]", null, "Ders Adı", "Course Name"],
      ["label[for=\"editCourseInstructor\"]", null, "Öğretim Üyesi", "Instructor"],
      ["label[for=\"editCourseEmail\"]", null, "E-Posta", "Email"],
      ["label[for=\"editCourseCredits\"]", null, "Kredi & AKTS", "Credits & ECTS"],
      ["#editCourseForm .pt-2 label", null, "Kısayol Linkleri", "Shortcut Links"],
      ["#addNewLinkRowBtn span", null, "Ekle", "Add"],
      ["#copyInfoTxtBtn span", null, "info.txt Kopyala", "Copy info.txt"],
      ["#eventInputTime", "aria-label", "Saat", "Time"],
      ["[data-portal-click=\"handleResetAcademicEvents\"]", null, "Varsayılana Sıfırla", "Reset to Defaults"],
      ["[data-portal-click=\"closeEventDialog\"]", null, "İptal", "Cancel"],
      ["#editCourseForm button[type=\"submit\"]", null, "Kaydet", "Save"],
      ["#cancelEditCourseBtn", null, "İptal", "Cancel"],
      ["#editCourseForm button[type=\"submit\"]", null, "Kaydet", "Save"],
      ["#closeEditCourseBtn", "aria-label", "Kapat", "Close"],
      [".sidebar-brand-btn img", "alt", "Ankara Üniversitesi Elektrik-Elektronik Mühendisliği Logosu", "Ankara University Electrical & Electronics Engineering Logo"],
      ['#sidebarTriggerBtn', 'title', 'Menü (Ctrl+B)', 'Menu (Ctrl+B)'],
      ['#sidebarTriggerBtn', 'aria-label', 'Menü', 'Menu'],
      ['.sidebar-brand-btn', 'title', 'Ana Sayfa', 'Home'],
      ['#mobileCloseSidebarBtn', 'aria-label', 'Kapat', 'Close'],
      ['#sidebarCoursesHeading', null, 'Dersler', 'Courses'],
      ['#sidebarLinksHeading', null, 'Bağlantılar', 'Links'],
      ['#portalFeedbackButton', 'title', 'İstek ve Görüşler', 'Feedback & Requests'],
      ['#portalFeedbackButton span', null, 'İstek ve Görüşler', 'Feedback & Requests'],
      ['#sidebarDriveLink', 'title', 'Dosyalar (Google Drive)', 'Files (Google Drive)'],
      ['#sidebarDriveLink span', null, 'Dosyalar', 'Files'],
      ['#globalSearchInput', 'placeholder', 'Ara...', 'Search...'],
      ['#globalSearchInput', 'aria-label', 'Portalda ara', 'Search the portal'],
      ['#globalSearchClearBtn', 'title', 'Temizle', 'Clear'],
      ['#refreshBtn', 'title', 'Yenile', 'Refresh'],
      ['#themeToggleBtn', 'title', 'Tema', 'Theme'],
      ['#portalSettingsButton', 'title', 'Ayarlar', 'Settings'],
      ['#portalSettingsButton', 'aria-label', 'Ayarlar', 'Settings'],
      ['#mainLoader progress', 'aria-label', 'Yükleniyor', 'Loading'],
      ['#mainLoader span', null, 'Yükleniyor...', 'Loading...'],
      ['#footerPrivacyLink', null, 'Gizlilik Politikası', 'Privacy Policy'],
      ['#viewerBackBtn span', null, 'Geri', 'Back'],
      ['#viewerDownloadBtn', 'title', 'İndir', 'Download'],
      ['#viewerDownloadBtn span', null, 'İndir', 'Download'],
      ['#viewerSwitchServerBtn', 'title', 'Önizleme Motorunu Değiştir', 'Switch Preview Engine'],
      ['#viewerExternalBtn', 'title', "Drive'da Aç", 'Open in Drive'],
      ['#viewerFullscreenBtn', 'title', 'Tam Ekran', 'Fullscreen'],
      ['#viewerCloseBtn', 'title', 'Kapat', 'Close'],
      ['#viewerFullscreenExitBtn', 'title', 'Tam Ekrandan Çık (ESC)', 'Exit Fullscreen (ESC)'],
      ['#viewerFullscreenExitBtn span', null, 'Tam Ekrandan Çık', 'Exit Fullscreen'],
      ['#viewerToastPre', null, 'Tam ekrandan çıkmak için', 'Press'],
      ['#viewerToastPost', null, 'tuşuna basın', 'to exit fullscreen'],
      ['#viewerLoader progress', 'aria-label', 'Önizleme Yükleniyor', 'Loading Preview'],
      ['#viewerLoader span', null, 'Yükleniyor...', 'Loading...'],
      ['#cancelStreamBtn span', null, 'Drive Önizleme', 'Drive Preview'],
      ['#viewerStreamNote', null, 'Kitap doğrudan tarayıcınıza aktarılıp önbelleğe alınıyor. İptal edip standart Drive önizlemesine de geçebilirsiniz.', 'The book is being streamed directly to your browser and cached. You can cancel and switch to the standard Drive preview.'],
      ['#addEventModalTitle', null, 'Etkinlik / Sınav Ekle', 'Add Event / Exam'],
      ['label[for="eventInputCourse"]', null, 'Ders / Kategori', 'Course / Category'],
      ['label[for="eventInputTitle"]', null, 'Etkinlik Başlığı', 'Event Title'],
      ['#eventInputTitle', 'placeholder', 'Örn: Kimya Vizesi, Laboratuvar Sınavı...', 'e.g. Chemistry Midterm, Lab Exam...'],
      ['label[for="eventInputDate"]', null, 'Tarih', 'Date'],
      ['label[for="eventInputTime"]', null, 'Saat', 'Time'],
      ['label[for="eventInputLocation"]', null, 'Yer / Sınıf / Not (İsteğe bağlı)', 'Location / Room / Note (optional)'],
      ['#eventInputLocation', 'placeholder', 'Örn: Amfi 1 (D-101), Online...', 'e.g. Hall 1 (D-101), Online...']
    ];

    function applyStaticTranslations() {
      const en = isEn();
      window.PortalLanguage?.write(currentLang);
      document.documentElement.lang = en ? 'en' : 'tr';
      document.querySelector('meta[property="og:locale"]')?.setAttribute('content', en ? 'en_US' : 'tr_TR');
      document.querySelector('meta[property="og:site_name"]')?.setAttribute('content', trEn('ANKU EEE Ders Portalı', 'ANKU EEE Course Portal'));
      STATIC_TRANSLATIONS.forEach(([sel, attr, tr, enStr]) => {
        document.querySelectorAll(sel).forEach(el => {
          const val = en ? enStr : tr;
          if (attr) el.setAttribute(attr, val); else el.textContent = val;
        });
      });
      document.querySelectorAll('#eventInputCourse option').forEach(opt => {
        opt.textContent = opt.value === 'GENEL'
          ? trEn('GENEL - Akademik Takvim / Tatil', 'GENERAL - Academic Calendar / Holiday')
          : `${opt.value} - ${formatCourseDisplayName(opt.value, '')}`;
      });
      const previewStates = [
        ['Önbellek', 'Cached'], ['Doğrudan', 'Direct'], ['Aktarılıyor...', 'Streaming...'],
        ['Sunucuya bağlanıyor...', 'Connecting to server...'], ['Sunucuya bağlanılıyor...', 'Connecting to server...'],
        ['Tarayıcıya aktarılıyor...', 'Streaming to browser...'], ['Sayfalar hazırlanıyor...', 'Preparing pages...'],
        ['Açılıyor...', 'Opening...']
      ];
      window.PortalPdfViewer?.applyLanguage?.();
      ['viewerServerBadge', 'viewerStreamStatus'].forEach(id => {
        const el = $(id);
        const state = previewStates.find(pair => pair.includes(el?.textContent.trim()));
        if (el && state) el.textContent = trEn(...state);
      });
      const totalBadge = $('totalFilesBadge');
      if (totalBadge) totalBadge.textContent = `${driveTree ? countFilesInFolder(driveTree) : 0} ${trEn('dosya', 'files')}`;
      const st = $('statusText');
      if (st) {
        const map = { 'Hata': 'Error', 'Yükleniyor': 'Loading' };
        const rev = { 'Error': 'Hata', 'Loading': 'Yükleniyor' };
        const cur = st.textContent.trim();
        if (en && map[cur]) st.textContent = map[cur];
        if (!en && rev[cur]) st.textContent = rev[cur];
      }
    }

    window.setPortalLanguage = function(lang) {
      if (lang !== 'tr' && lang !== 'en') return;
      currentLang = lang;
      window.PortalLanguage?.write(lang);
      if (window.getCalculusStudyData) window.CALCULUS_STUDY_DATA = window.getCalculusStudyData(lang);
      applyStaticTranslations();
      window.portalApplyLanguage?.();
      renderSidebarCourses();
      closeGlobalSearchDropdown();
      hideCalendarDayPopover();
      if (activeView === 'staff') {
        updateHeaderBreadcrumb(null, null);
        document.title = trEn('Öğretim Görevlileri', 'Academic Staff') + ' — ANKU EEE Portal';
        renderStaffHub(highlightedStaffId);
      } else if (activeCourseId) {
        const code = getCourseCodeById(activeCourseId);
        const meta = courseMetadata[code] || { name: code };
        updateHeaderBreadcrumb(code, meta.name);
        updatePageMeta(code, meta);
        renderCourseHub(activeCourseId);
      } else {
        updateHeaderBreadcrumb(null);
        updatePageMeta(null, null);
        renderWelcomeHub();
      }
      window.portalApplyBrand?.();
      lucide.createIcons();
    };

    window.addEventListener('popstate', () => {
      const lang = window.PortalLanguage?.read();
      if (lang && lang !== currentLang) window.setPortalLanguage(lang);
    });

    // Data attributes select a fixed handler; no dynamic code evaluation is used.
    const portalEventHandlers = Object.freeze({
      changeTablePage: (...args) => { if (typeof changeTablePage === 'function') return changeTablePage(...args); },
      clearGlobalSearch: (...args) => { if (typeof clearGlobalSearch === 'function') return clearGlobalSearch(...args); },
      copyInstructorEmail: (...args) => { if (typeof copyInstructorEmail === 'function') return copyInstructorEmail(...args); },
      filterCourseMaterials: (...args) => { if (typeof filterCourseMaterials === 'function') return filterCourseMaterials(...args); },
      goHome: (...args) => { if (typeof goHome === 'function') return goHome(...args); },
      goToStaffPage: (...args) => { if (typeof goToStaffPage === 'function') return goToStaffPage(...args); },
      handleAgendaItemClick: (...args) => { if (typeof handleAgendaItemClick === 'function') return handleAgendaItemClick(...args); },
      handleCalendarDayClick: (...args) => { if (typeof handleCalendarDayClick === 'function') return handleCalendarDayClick(...args); },
      handleCalendarDayHover: (...args) => { if (typeof handleCalendarDayHover === 'function') return handleCalendarDayHover(...args); },
      handleCalendarDayLeave: (...args) => { if (typeof handleCalendarDayLeave === 'function') return handleCalendarDayLeave(...args); },
      handleGlobalSearchFocus: (...args) => { if (typeof handleGlobalSearchFocus === 'function') return handleGlobalSearchFocus(...args); },
      handleGlobalSearchInput: (...args) => { if (typeof handleGlobalSearchInput === 'function') return handleGlobalSearchInput(...args); },
      handleResetAcademicEvents: (...args) => { if (typeof handleResetAcademicEvents === 'function') return handleResetAcademicEvents(...args); },
      handleSaveAcademicEvent: (...args) => { if (typeof handleSaveAcademicEvent === 'function') return handleSaveAcademicEvent(...args); },
      handleStaffSearch: (...args) => { if (typeof handleStaffSearch === 'function') return handleStaffSearch(...args); },
      handleTableCourseFilter: (...args) => { if (typeof handleTableCourseFilter === 'function') return handleTableCourseFilter(...args); },
      handleTableSearch: (...args) => { if (typeof handleTableSearch === 'function') return handleTableSearch(...args); },
      hideCalendarDayPopover: (...args) => { if (typeof hideCalendarDayPopover === 'function') return hideCalendarDayPopover(...args); },
      openAcademicTimetable: () => window.openAcademicTimetable?.(),
      cycleCalendarClass: () => cycleCalendarClass(),
      navigateCalendarMonth: (...args) => { if (typeof navigateCalendarMonth === 'function') return navigateCalendarMonth(...args); },
      navigateToEventFromSearch: (...args) => { if (typeof navigateToEventFromSearch === 'function') return navigateToEventFromSearch(...args); },
      openCourseNavigation: (...args) => { if (typeof openCourseNavigation === 'function') return openCourseNavigation(...args); },
      openEditCourseModal: (...args) => { if (typeof openEditCourseModal === 'function') return openEditCourseModal(...args); },
      openViewerModal: (...args) => { if (typeof openViewerModal === 'function') return openViewerModal(...args); },
      portalOpenCalendar: (...args) => { if (typeof portalOpenCalendar === 'function') return portalOpenCalendar(...args); },
      resetCalendarToToday: (...args) => { if (typeof resetCalendarToToday === 'function') return resetCalendarToToday(...args); },
      selectCourseByCode: (...args) => { if (typeof selectCourseByCode === 'function') return selectCourseByCode(...args); },
      selectGlobalSearchCourse: (...args) => { if (typeof selectGlobalSearchCourse === 'function') return selectGlobalSearchCourse(...args); },
      selectGlobalSearchFile: (...args) => { if (typeof selectGlobalSearchFile === 'function') return selectGlobalSearchFile(...args); },
      selectGlobalSearchStaff: (...args) => { if (typeof selectGlobalSearchStaff === 'function') return selectGlobalSearchStaff(...args); },
      setStaffCategoryFilter: (...args) => { if (typeof setStaffCategoryFilter === 'function') return setStaffCategoryFilter(...args); },
      setCourseActiveTab: (...args) => { if (typeof setCourseActiveTab === 'function') return setCourseActiveTab(...args); },
      toggleStudyNav: (...args) => { if (typeof toggleStudyNav === 'function') return toggleStudyNav(...args); },
      setStudySectionTab: (...args) => { if (typeof setStudySectionTab === 'function') return setStudySectionTab(...args); },
      selectStudyTopic: (...args) => { if (typeof selectStudyTopic === 'function') return selectStudyTopic(...args); },
      toggleStudyExample: (...args) => { if (typeof toggleStudyExample === 'function') return toggleStudyExample(...args); },
      toggleStudyHint: (...args) => { if (typeof toggleStudyHint === 'function') return toggleStudyHint(...args); },
      toggleStudyTopicDone: (...args) => { if (typeof toggleStudyTopicDone === 'function') return toggleStudyTopicDone(...args); },
      selectStudyQuizOption: (...args) => { if (typeof selectStudyQuizOption === 'function') return selectStudyQuizOption(...args); },
      navigateStudyTopic: (...args) => { if (typeof navigateStudyTopic === 'function') return navigateStudyTopic(...args); },
      resetStudyProgress: (...args) => { if (typeof resetStudyProgress === 'function') return resetStudyProgress(...args); },
      toggleSidebarSemester: (...args) => { if (typeof toggleSidebarSemester === 'function') return toggleSidebarSemester(...args); },
      toggleSidebarYear: (...args) => { if (typeof toggleSidebarYear === 'function') return toggleSidebarYear(...args); },
      setPortalLanguage: (lang) => window.setPortalLanguage(lang),
      togglePortalLanguage: () => window.setPortalLanguage(isEn() ? 'tr' : 'en'),

      closeEventDialog: () => $('addAcademicEventModal').close(),
      removeParent: element => element.parentElement.remove(),
      hideImage: image => { image.style.display='none'; },
      hideImageParent: image => { image.parentElement.style.display='none'; },
      imageFallback: image => { image.style.display='none'; image.nextElementSibling?.classList.remove('hidden'); },
      fitBanner: image => { if(image.naturalWidth&&image.naturalHeight)image.parentElement.style.setProperty('--banner-ratio',Math.max(image.naturalWidth/image.naturalHeight,.8)); },
      dismissCalendarDayPopover: () => hideCalendarDayPopover(true),
      hideCalendarDayPopover: () => hideCalendarDayPopover(true),
      pauseCalendarPopup: () => clearTimeout(calendarPopoverHideTimer),
      resumeCalendarPopup: () => {
        clearTimeout(calendarPopoverHideTimer);
        if (!calendarActiveDateStr) {
          calendarPopoverHideTimer = setTimeout(() => {
            if (!calendarActiveDateStr) {
              hideCalendarDayPopover();
            }
          }, 140);
        }
      }
    });
    for(const type of ['click','input','change','focus','submit','mouseenter','mouseleave','load','error']) {
      document.addEventListener(type,event=>{
        const target=event.target;
        if(!(target instanceof Element))return;
        const element=['load','error','mouseenter','mouseleave'].includes(type)?target:target.closest('[data-portal-'+type+']');
        const name=element?.getAttribute('data-portal-'+type);
        if(!name||!Object.hasOwn(portalEventHandlers,name))return;
        let args;
        try{args=JSON.parse(element.getAttribute('data-portal-'+type+'-args')||'[]');if(!Array.isArray(args))return;}catch{return;}
        args=args.map(value=>value&&typeof value==='object'&&value.$context==='element'?element:value&&typeof value==='object'&&value.$context==='value'?element.value:value&&typeof value==='object'&&value.$context==='event'?event:value);
        if(type==='submit')event.preventDefault();
        portalEventHandlers[name](...args);
      },true);
    }

    if (window.getCalculusStudyData) window.CALCULUS_STUDY_DATA = window.getCalculusStudyData(currentLang);
    applyStaticTranslations();
    updatePageMeta(null, null);
    syncCourseFromHash();
    renderSidebarCourses();
    if (activeView === 'staff') {
      renderStaffHub(highlightedStaffId);
    }
    lucide.createIcons();
    const initialDriveLoad = loadDriveData();
    if (window.portalIntro) {
      window.portalIntro.waitForHome(initialDriveLoad.finally(() => {
        if (activeView === 'home' && !document.querySelector('.portal-hero h1.portal-brand-lockup')) {
          $('mainLoader')?.classList.add('hidden');
          $('mainContainer')?.setAttribute('aria-busy', 'false');
          renderWelcomeHub();
        }
      }));
    }

    // ================= SERVICE WORKER =================
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then((reg) => {
          reg.update().catch(() => {});
        }).catch(() => {});
      });
      const wasControlled = Boolean(navigator.serviceWorker.controller);
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (wasControlled && !window.portalIntro && !refreshing) {
          refreshing = true;
          window.location.reload();
        }
      });
    }
