document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================
  // 1. Mobile Navigation Toggle
  // =========================================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenu(open) {
    if (!mobileMenu || !mobileMenuBtn) return;
    mobileMenu.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
  }

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isClosed = mobileMenu.classList.contains('hidden');
      setMobileMenu(isClosed);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // =========================================================
  // 2. Sticky Navbar Shadow & Active Link Highlight
  // =========================================================
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener(
    'scroll',
    () => {
      if (!navbar) return;
      if (window.scrollY > 12) {
        navbar.classList.add('shadow-sm');
      } else {
        navbar.classList.remove('shadow-sm');
      }
    },
    { passive: true }
  );

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // =========================================================
  // 3. Toast Helper
  // =========================================================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    toastEl.classList.add('toast-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
      toastEl.classList.remove('toast-visible');
    }, 3500);
  }

  // =========================================================
  // 4. Language Toggle (ID / EN)
  // =========================================================
  const translations = {
    id: {
      'nav.about': 'Tentang',
      'nav.skills': 'Keahlian',
      'nav.experience': 'Pengalaman',
      'nav.cases': 'Studi Kasus',
      'nav.contact': 'Kontak',
      'nav.downloadCv': 'Unduh CV',
      'hero.badge': 'Tersedia untuk Konsultasi Keuangan & Perpajakan',
      'hero.role': 'Akuntan Korporasi Senior & Konsultan Kepatuhan Pajak (Brevet A & B)',
      'hero.summary':
        'Membantu perusahaan bertumbuh dan UMKM menjaga akurasi laporan keuangan sesuai PSAK, meminimalkan risiko temuan audit, serta mengoptimalkan kepatuhan pajak secara transparan dan terukur selama lebih dari 7 tahun.',
      'hero.ctaContact': 'Hubungi Saya',
      'hero.ctaCv': 'Unduh CV',
      'hero.stat1': 'Pengalaman Akuntansi & Pajak',
      'hero.stat2': 'Entitas & Proyek Audit',
      'hero.stat3': 'Kepatuhan Pelaporan Tepat Waktu',
      'skills.eyebrow': 'Kompetensi Inti',
      'skills.title': 'Keahlian Akuntansi & Perangkat Kerja',
      'skills.subtitle':
        'Kombinasi ketelitian standar akuntansi keuangan, kepatuhan regulasi perpajakan Indonesia, serta penguasaan sistem ERP dan otomasi pelaporan.',
      'skills.col1Title': 'Kompetensi Akuntansi & Pajak',
      'skills.c1Item1Title': 'Pelaporan Keuangan PSAK',
      'skills.c1Item1Desc': 'Penyusunan neraca, laba rugi, arus kas, dan CALK sesuai PSAK Umum & EMKM.',
      'skills.c1Item2Title': 'Audit Internal & Pengendalian',
      'skills.c1Item2Desc': 'Evaluasi SOP keuangan, pengujian kepatuhan transaksi, dan mitigasi selisih aset.',
      'skills.c1Item3Title': 'Rekonsiliasi Bank & Buku Besar',
      'skills.c1Item3Desc': 'Penyelarasan mutasi kas, piutang, dan utang usaha secara berkala tanpa backlog.',
      'skills.c1Item4Title': 'SPT Masa & Tahunan',
      'skills.c1Item4Desc': 'Perhitungan, penyetoran, dan pelaporan PPh 21/23/25/29, PPN, serta rekonsiliasi fiskal.',
      'skills.c1Item5Title': 'Analisis Rasio & Arus Kas',
      'skills.c1Item5Desc': 'Pemantauan likuiditas, profitabilitas, dan proyeksi anggaran untuk keputusan direksi.',
      'skills.col2Title': 'Software & Tools Akuntansi',
      'skills.t1Desc': 'Advanced Formulas, Pivot Table, Power Query & Macro VBA',
      'skills.t2Desc': 'Setup COA, multi-cabang, aset tetap, & modul manufaktur',
      'skills.t3Desc': 'Integrasi bank feed, faktur otomatis, & laporan real-time',
      'skills.t4Desc': 'General Ledger, Accounts Payable/Receivable & Month-End Closing',
      'skills.t5Desc': 'Pembukuan ritel/dagang, e-Bupot Unifikasi & pelaporan pajak',
      'exp.eyebrow': 'Rekam Jejak Profesional',
      'exp.title': 'Pengalaman Kerja',
      'exp.job1Title': 'Senior Accounting & Tax Manager',
      'exp.job1B1':
        'Mempercepat proses tutup buku bulanan (month-end closing) dari H+14 menjadi H+5 melalui standardisasi templat rekonsiliasi.',
      'exp.job1B2':
        'Memimpin audit laporan keuangan tahunan dengan hasil Wajar Tanpa Pengecualian (WTP) selama 3 tahun berturut-turut.',
      'exp.job1B3':
        'Mengidentifikasi koreksi pengkreditan Pajak Masukan yang menghemat beban kas pajak hingga 14% per tahun secara legal.',
      'exp.job2Title': 'Accounting & Internal Audit Supervisor',
      'exp.job2B1':
        'Menurunkan selisih pencatatan persediaan gudang dari 3,8% menjadi di bawah 0,4% dalam 6 bulan pasca implementasi SOP stok opname.',
      'exp.job2B2':
        'Mengelola migrasi pembukuan 4 lini produksi dari spreadsheet manual ke SAP Business One tanpa kehilangan data historis.',
      'exp.job3Title': 'External Auditor (Associate – Senior)',
      'exp.job3B1':
        'Melaksanakan audit laporan keuangan untuk lebih dari 18 klien sektor ritel, jasa konstruksi, dan logistik.',
      'exp.job3B2':
        'Menyusun kertas kerja pemeriksaan (audit working papers) dan rekomendasi pengendalian internal bagi manajemen klien.',
      'cert.eyebrow': 'Kredensial Resmi',
      'cert.title': 'Sertifikasi & Lisensi',
      'cert.c1Desc': 'Akuntan Beregister Negara · Aktif',
      'cert.c2Desc': 'Perpajakan Orang Pribadi & Badan',
      'cert.c3Desc': 'Kandidat / Lulus Ujian Inti Audit & Asurans',
      'cert.c4Desc': 'Pendidikan Profesi Akuntansi',
      'cases.eyebrow': 'Dampak Nyata',
      'cases.title': 'Studi Kasus Terpilih (Anonim)',
      'cases.subtitle':
        'Ringkasan penanganan masalah keuangan dan perpajakan dengan menjaga kerahasiaan penuh identitas klien.',
      'cases.problemLabel': 'Masalah',
      'cases.solutionLabel': 'Solusi',
      'cases.resultLabel': 'Hasil',
      'cases.k1Tag': 'Perusahaan Distribusi FMCG',
      'cases.k1Title': 'Percepatan Tutup Buku & Rekonsiliasi Multi-Rekening',
      'cases.k1Problem':
        'Laporan keuangan bulanan selalu terlambat hingga tanggal 20 karena 14 rekening bank cabang direkonsiliasi manual.',
      'cases.k1Solution':
        'Merancang skema auto-matching via Power Query & integrasi bank feed di Accurate Online beserta jadwal cut-off H+2.',
      'cases.k1Result':
        'Waktu closing terpangkas 65% (selesai H+5) dan selisih kas tak teridentifikasi turun menjadi nol.',
      'cases.k2Tag': 'Grup F&B (12 Outlet)',
      'cases.k2Title': 'Restrukturisasi Pembukuan & Kepatuhan Pajak',
      'cases.k2Problem':
        'Terbit SP2DK akibat ketidaksinkronan omzet POS dengan pelaporan SPT Masa PPN dan PPh Final.',
      'cases.k2Solution':
        'Audit silang data POS vs mutasi QRIS/EDC, menyusun tanggapan resmi berbasis kertas kerja, dan menata ulang alur faktur di Jurnal.id.',
      'cases.k2Result':
        'Klarifikasi SP2DK diterima tanpa sanksi denda tambahan dan kepatuhan pelaporan pajak mencapai 100% tepat waktu.',
      'cases.k3Tag': 'Startup Jasa B2B',
      'cases.k3Title': 'Kesiapan Audit Laporan Keuangan untuk Pendanaan',
      'cases.k3Problem':
        'Pencatatan berbasis kas (cash basis) belum memenuhi standar PSAK saat perusahaan bersiap menjalani due diligence investor.',
      'cases.k3Solution':
        'Konversi pembukuan ke accrual basis, pengakuan pendapatan kontrak (PSAK 72), serta penyusunan laporan komparatif 2 tahun.',
      'cases.k3Result':
        'Memperoleh opini audit WTP dari KAP independen dan lolos proses financial due diligence tanpa temuan material.',
      'resource.eyebrow': 'Resource Gratis untuk Pelaku Usaha',
      'resource.title': 'Template Cashflow Bulanan UMKM (Excel)',
      'resource.desc':
        'Format pencatatan arus kas masuk & keluar yang siap pakai untuk memantau saldo operasional harian dan proyeksi kas bulanan usaha Anda.',
      'resource.cta': 'Unduh Template (.CSV / Excel)',
      'contact.eyebrow': 'Diskusi & Konsultasi',
      'contact.title': 'Mari Berdiskusi',
      'contact.subtitle':
        'Terbuka untuk konsultasi pelaporan keuangan, pendampingan audit internal, maupun peran strategis di bidang akuntansi dan perpajakan.',
      'form.nameLabel': 'Nama Lengkap',
      'form.namePlaceholder': 'Contoh: Budi Santoso',
      'form.emailLabel': 'Alamat Email',
      'form.emailPlaceholder': 'nama@perusahaan.co.id',
      'form.msgLabel': 'Pesan / Kebutuhan Konsultasi',
      'form.msgPlaceholder': 'Ceritakan secara singkat kebutuhan akuntansi, audit, atau perpajakan Anda...',
      'form.submit': 'Kirim Pesan',
      'footer.rights': 'Seluruh hak cipta dilindungi.',
      'footer.note': 'Disusun dengan standar kerahasiaan & etika profesi akuntan.',
    },
    en: {
      'nav.about': 'About',
      'nav.skills': 'Expertise',
      'nav.experience': 'Experience',
      'nav.cases': 'Case Studies',
      'nav.contact': 'Contact',
      'nav.downloadCv': 'Download CV',
      'hero.badge': 'Available for Financial & Tax Advisory',
      'hero.role': 'Senior Corporate Accountant & Tax Compliance Consultant (Brevet A & B)',
      'hero.summary':
        'Helping growing companies and SMEs maintain PSAK-compliant financial reporting, minimize audit findings, and optimize tax compliance transparently with over 7 years of measurable experience.',
      'hero.ctaContact': 'Contact Me',
      'hero.ctaCv': 'Download CV',
      'hero.stat1': 'Accounting & Tax Experience',
      'hero.stat2': 'Entities & Audit Engagements',
      'hero.stat3': 'On-Time Regulatory Filing',
      'skills.eyebrow': 'Core Competencies',
      'skills.title': 'Accounting Expertise & Software Stack',
      'skills.subtitle':
        'Combining rigorous financial accounting standards, Indonesian tax compliance, and ERP workflow automation.',
      'skills.col1Title': 'Accounting & Tax Competencies',
      'skills.c1Item1Title': 'PSAK Financial Reporting',
      'skills.c1Item1Desc': 'Preparation of balance sheets, income statements, cash flows, and notes per PSAK & EMKM.',
      'skills.c1Item2Title': 'Internal Audit & Controls',
      'skills.c1Item2Desc': 'Financial SOP evaluation, transaction compliance testing, and asset variance mitigation.',
      'skills.c1Item3Title': 'Bank & General Ledger Reconciliation',
      'skills.c1Item3Desc': 'Periodic cash, AR, and AP alignment with zero backlog.',
      'skills.c1Item4Title': 'Monthly & Annual Tax Returns (SPT)',
      'skills.c1Item4Desc': 'Calculation, payment, and filing of PPh 21/23/25/29, VAT (PPN), and fiscal reconciliation.',
      'skills.c1Item5Title': 'Financial Ratio & Cashflow Analysis',
      'skills.c1Item5Desc': 'Liquidity, profitability, and budget forecasting insights for executive decisions.',
      'skills.col2Title': 'Accounting Software & Tools',
      'skills.t1Desc': 'Advanced Formulas, Pivot Tables, Power Query & VBA Macros',
      'skills.t2Desc': 'COA setup, multi-branch consolidation, fixed assets & manufacturing',
      'skills.t3Desc': 'Bank feed integration, automated invoicing & real-time dashboards',
      'skills.t4Desc': 'General Ledger, Accounts Payable/Receivable & Month-End Closing',
      'skills.t5Desc': 'Retail/trading bookkeeping, e-Bupot Unifikasi & DJP Online filing',
      'exp.eyebrow': 'Professional Track Record',
      'exp.title': 'Work Experience',
      'exp.job1Title': 'Senior Accounting & Tax Manager',
      'exp.job1B1':
        'Accelerated monthly closing cycle from D+14 to D+5 by standardizing bank and ledger reconciliation templates.',
      'exp.job1B2':
        'Led annual statutory financial audits achieving Unqualified Opinions (WTP) for 3 consecutive years.',
      'exp.job1B3':
        'Identified eligible Input VAT credit optimizations reducing annual tax cash outflow by up to 14% legally.',
      'exp.job2Title': 'Accounting & Internal Audit Supervisor',
      'exp.job2B1':
        'Reduced warehouse inventory variance from 3.8% to below 0.4% within 6 months of implementing stock-opname SOPs.',
      'exp.job2B2':
        'Managed bookkeeping migration across 4 production lines from manual spreadsheets to SAP Business One with full historical integrity.',
      'exp.job3Title': 'External Auditor (Associate – Senior)',
      'exp.job3B1':
        'Executed financial statement audits for 18+ clients across retail, construction services, and logistics sectors.',
      'exp.job3B2':
        'Prepared audit working papers and internal control recommendations for client management.',
      'cert.eyebrow': 'Official Credentials',
      'cert.title': 'Certifications & Licenses',
      'cert.c1Desc': 'State Registered Accountant · Active',
      'cert.c2Desc': 'Individual & Corporate Taxation',
      'cert.c3Desc': 'Core Audit & Assurance Examination Passer',
      'cert.c4Desc': 'Professional Accounting Education',
      'cases.eyebrow': 'Proven Impact',
      'cases.title': 'Selected Case Studies (Anonymized)',
      'cases.subtitle':
        'Real-world financial and tax problem solving while strictly preserving client confidentiality.',
      'cases.problemLabel': 'Problem',
      'cases.solutionLabel': 'Solution',
      'cases.resultLabel': 'Result',
      'cases.k1Tag': 'FMCG Distribution Company',
      'cases.k1Title': 'Closing Acceleration & Multi-Bank Reconciliation',
      'cases.k1Problem':
        'Monthly financial statements were consistently delayed until the 20th due to manual reconciliation of 14 branch bank accounts.',
      'cases.k1Solution':
        'Built Power Query auto-matching workflows, enabled Accurate Online bank feeds, and enforced a D+2 cut-off schedule.',
      'cases.k1Result':
        'Closing time cut by 65% (completed on D+5) and unidentified cash variances dropped to zero.',
      'cases.k2Tag': 'F&B Group (12 Outlets)',
      'cases.k2Title': 'Bookkeeping Restructuring & Tax Compliance',
      'cases.k2Problem':
        'Received a tax clarification notice (SP2DK) due to mismatches between POS revenue and VAT/Final Tax filings.',
      'cases.k2Solution':
        'Cross-audited POS data against QRIS/EDC settlements, drafted working-paper-backed responses, and streamlined invoicing in Jurnal.id.',
      'cases.k2Result':
        'SP2DK clarification accepted with zero additional penalties and 100% on-time tax filing compliance.',
      'cases.k3Tag': 'B2B Services Startup',
      'cases.k3Title': 'Audit Readiness for Series-A Fundraising',
      'cases.k3Problem':
        'Cash-basis bookkeeping did not meet PSAK standards ahead of institutional investor due diligence.',
      'cases.k3Solution':
        'Converted ledgers to accrual basis, applied PSAK 72 revenue recognition, and compiled 2-year comparative statements.',
      'cases.k3Result':
        'Earned an Unqualified Audit Opinion from an independent firm and passed financial due diligence with zero material findings.',
      'resource.eyebrow': 'Free Resource for Business Owners',
      'resource.title': 'Monthly SME Cashflow Template (Excel)',
      'resource.desc':
        'Ready-to-use cash inflow and outflow tracker to monitor daily operational balances and monthly cash projections.',
      'resource.cta': 'Download Template (.CSV / Excel)',
      'contact.eyebrow': 'Consultation & Inquiries',
      'contact.title': "Let's Discuss",
      'contact.subtitle':
        'Open for financial reporting advisory, internal audit support, or strategic accounting and tax leadership roles.',
      'form.nameLabel': 'Full Name',
      'form.namePlaceholder': 'e.g. Budi Santoso',
      'form.emailLabel': 'Email Address',
      'form.emailPlaceholder': 'name@company.com',
      'form.msgLabel': 'Message / Consultation Needs',
      'form.msgPlaceholder': 'Briefly describe your accounting, audit, or tax requirements...',
      'form.submit': 'Send Message',
      'footer.rights': 'All rights reserved.',
      'footer.note': 'Prepared in accordance with accounting ethics & client confidentiality.',
    },
  };

  let currentLang = 'id';
  const langToggleBtn = document.getElementById('lang-toggle');
  const langToggleMobileBtn = document.getElementById('lang-toggle-mobile');
  const langLabel = document.getElementById('lang-label');
  const langLabelMobile = document.getElementById('lang-label-mobile');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    const labelText = lang.toUpperCase();
    if (langLabel) langLabel.textContent = labelText;
    if (langLabelMobile) langLabelMobile.textContent = labelText;
  }

  function handleLangToggle() {
    const next = currentLang === 'id' ? 'en' : 'id';
    applyLanguage(next);
    showToast(next === 'en' ? 'Language switched to English' : 'Bahasa diubah ke Bahasa Indonesia');
  }

  if (langToggleBtn) langToggleBtn.addEventListener('click', handleLangToggle);
  if (langToggleMobileBtn) langToggleMobileBtn.addEventListener('click', handleLangToggle);

  // =========================================================
  // 5. Downloadable Cashflow Template (.CSV for Excel)
  // =========================================================
  const downloadTemplateBtn = document.getElementById('download-template-btn');
  if (downloadTemplateBtn) {
    downloadTemplateBtn.addEventListener('click', () => {
      const csvRows = [
        ['TEMPLATE CASHFLOW BULANAN UMKM - RESIANA MAHARANI, S.E., Ak., CA'],
        ['Tanggal', 'Kategori', 'Deskripsi Transaksi', 'Arus Kas Masuk (Rp)', 'Arus Kas Keluar (Rp)', 'Saldo Berjalan (Rp)', 'Catatan'],
        ['2026-01-01', 'Saldo Awal', 'Saldo kas & bank awal bulan', '25000000', '0', '25000000', 'Rekening operasional'],
        ['2026-01-03', 'Penjualan', 'Pendapatan penjualan tunai & QRIS', '8500000', '0', '33500000', 'Rekap POS harian'],
        ['2026-01-05', 'Pembelian Bahan', 'Pembelian stok bahan baku', '0', '4200000', '29300000', 'Supplier utama'],
        ['2026-01-10', 'Operasional', 'Biaya listrik, air & internet', '0', '1150000', '28150000', 'Tagihan bulanan'],
        ['2026-01-25', 'Gaji & Pajak', 'Pembayaran gaji staf & PPh Final 0.5%', '0', '6500000', '21650000', 'Slip & bukti setor'],
      ];

      // UTF-8 BOM so Microsoft Excel opens Indonesian characters cleanly
      const csvContent = '\uFEFF' + csvRows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'Template-Cashflow-Bulanan-UMKM.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast(
        currentLang === 'id'
          ? 'Template Cashflow UMKM berhasil diunduh.'
          : 'SME Cashflow Template downloaded.'
      );
    });
  }

  // =========================================================
  // 6. Download CV Action
  // =========================================================
  const downloadCvButtons = document.querySelectorAll('[data-action="download-cv"]');
  downloadCvButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cvText = [
        'CURRICULUM VITAE',
        'Resiana Maharani, S.E., Ak., CA',
        'Senior Corporate Accountant & Tax Compliance Consultant (Brevet A & B)',
        'Email: resiana.maharani@akuntanpro.id | LinkedIn: linkedin.com/in/resiana-maharani',
        '------------------------------------------------------------------------',
        'RINGKASAN PROFESIONAL',
        'Akuntan bersertifikat CA & Brevet A/B dengan pengalaman >7 tahun di bidang',
        'pelaporan keuangan PSAK, audit internal, rekonsiliasi bank, dan kepatuhan pajak.',
        '',
        'PENGALAMAN KERJA',
        '1. Senior Accounting & Tax Manager - PT Nusantara Distribusi Niaga (2022 - Sekarang)',
        '   - Mempercepat month-end closing dari H+14 menjadi H+5.',
        '   - Memimpin audit tahunan dengan opini WTP selama 3 tahun berturut-turut.',
        '2. Accounting & Internal Audit Supervisor - PT Mitra Manufaktur Sejahtera (2019 - 2022)',
        '   - Menurunkan selisih persediaan gudang dari 3,8% menjadi <0,4%.',
        '3. External Auditor (Associate - Senior) - KAP Hendrawan & Rekan (2017 - 2019)',
        '   - Mengaudit >18 klien sektor ritel, konstruksi, dan logistik.',
        '',
        'SERTIFIKASI & PENDIDIKAN',
        '- Chartered Accountant (CA) - IAI (2020)',
        '- Brevet Pajak A & B Terpadu - IKPI (2019)',
        '- Certified Public Accountant (CPA) - IAPI (2021)',
        '- S1 Akuntansi & PPAk - Universitas Indonesia (2017)',
      ].join('\n');

      const blob = new Blob([cvText], { type: 'text/plain;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'CV-Resiana-Maharani.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast(
        currentLang === 'id'
          ? 'Ringkasan CV Resiana Maharani berhasil diunduh.'
          : 'Resiana Maharani CV summary downloaded.'
      );
    });
  });

  // =========================================================
  // 7. Contact Form Validation
  // =========================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const errorName = document.getElementById('error-name');
  const errorEmail = document.getElementById('error-email');
  const errorMessage = document.getElementById('error-message');
  const formStatus = document.getElementById('form-status');

  function setFieldError(inputEl, errorEl, msg) {
    if (!inputEl || !errorEl) return;
    if (msg) {
      errorEl.textContent = msg;
      errorEl.classList.remove('hidden');
      inputEl.classList.add('border-rose-500');
    } else {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
      inputEl.classList.remove('border-rose-500');
    }
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const msgVal = messageInput ? messageInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        setFieldError(
          nameInput,
          errorName,
          currentLang === 'id' ? 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).' : 'Please enter your full name (at least 2 characters).'
        );
        isValid = false;
      } else {
        setFieldError(nameInput, errorName, '');
      }

      if (!emailRegex.test(emailVal)) {
        setFieldError(
          emailInput,
          errorEmail,
          currentLang === 'id' ? 'Format alamat email tidak valid.' : 'Please enter a valid email address.'
        );
        isValid = false;
      } else {
        setFieldError(emailInput, errorEmail, '');
      }

      if (msgVal.length < 10) {
        setFieldError(
          messageInput,
          errorMessage,
          currentLang === 'id' ? 'Mohon tuliskan pesan minimal 10 karakter.' : 'Please write a message of at least 10 characters.'
        );
        isValid = false;
      } else {
        setFieldError(messageInput, errorMessage, '');
      }

      if (!isValid) {
        if (formStatus) formStatus.classList.add('hidden');
        return;
      }

      if (formStatus) {
        formStatus.textContent =
          currentLang === 'id'
            ? 'Terima kasih! Pesan Anda telah diterima dan akan segera ditindaklanjuti.'
            : 'Thank you! Your message has been received and will be responded to shortly.';
        formStatus.classList.remove('hidden');
      }

      contactForm.reset();
      showToast(
        currentLang === 'id' ? 'Pesan berhasil dikirim.' : 'Message sent successfully.'
      );
    });
  }
});
