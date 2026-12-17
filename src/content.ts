export type Lang = "en" | "tr" | "ar";

export const LINKS = {
  email: "mohamedabouzeid1350@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-abuzaid-860a41339",
  github: "https://github.com/mohamadabuzaid",
};

export interface Content {
  dir: "ltr" | "rtl";
  htmlLang: string;
  meta: { title: string; description: string };
  nav: { projects: string; experience: string; about: string; contact: string };
  hero: {
    role: string;
    intro: string;
    cv: string;
    email: string;
    location: string;
  };
  sections: {
    projects: string;
    experience: string;
    education: string;
    certificates: string;
    skills: string;
    languages: string;
    contact: string;
  };
  btms: {
    label: string;
    title: string;
    summary: string[];
    resultsTitle: string;
    resultsNote: string;
    table: { head: string[]; rows: string[][] };
    points: string[];
    figures: { src: string; caption: string }[];
    openFull: string;
  };
  solar: {
    label: string;
    title: string;
    summary: string;
    stats: { value: string; label: string }[];
    points: string[];
    monthlyTitle: string;
    months: string[];
    figures: { src: string; caption: string }[];
    download: string;
  };
  appointment: {
    label: string;
    title: string;
    summary: string;
    points: string[];
  };
  experience: { role: string; org: string; period: string; text: string }[];
  education: { school: string; degree: string; period: string };
  certificates: { name: string; issuer: string; date: string }[];
  skills: { group: string; items: string }[];
  languages: { name: string; level: string }[];
  contact: {
    text: string;
    email: string;
    linkedin: string;
    github: string;
    status: string;
    formLabel: string;
    formTitle: string;
    name: string;
    namePh: string;
    yourEmail: string;
    emailPh: string;
    subject: string;
    subjectPh: string;
    message: string;
    messagePh: string;
    send: string;
    sendNote: string;
    sent: string;
    channelsLabel: string;
    channelsTitle: string;
    linkedinSub: string;
    location: string;
    locationSub: string;
    cv: string;
    cvSub: string;
    copy: string;
    copied: string;
  };
  footer: string;
}

const MONTHLY_MWH = [181.1, 164.9, 183.5, 167.9, 159.1, 142.7, 140.4, 143.7, 159.6, 169.5, 170.8, 176.1];
export const SOLAR_MONTHLY = MONTHLY_MWH;

const solarFigures = {
  layout3d: "images/solar/pvsol-3d-layout.jpg",
  pv01: "images/solar/pv-01-site-layout.png",
  pv02: "images/solar/pv-02-row-section.png",
  pv03: "images/solar/pv-03-single-line.png",
};

const figures = {
  block: "images/btms/block-diagram.png",
  comparison: "images/btms/comparison-3c.png",
  gui: "images/btms/gui.png",
};

export const content: Record<Lang, Content> = {
  en: {
    dir: "ltr",
    htmlLang: "en",
    meta: {
      title: "Mohamed Abuzaid · Electrical & Electronics Engineering",
      description:
        "Mohamed Abuzaid, Electrical and Electronics Engineering student at Selçuk University. Projects in control systems and web development.",
    },
    nav: { projects: "Projects", experience: "Experience", about: "About", contact: "Contact" },
    hero: {
      role: "Electrical & Electronics Engineering student, Selçuk University",
      intro:
        "I'm a final-year student in Konya. Most of my work sits where engineering maths turns into working code: control systems, simulation, and web applications. I write mainly in Python, C and C#, and I built a full-stack booking system with Next.js and Express.js during my internship at Entegre Yazılım.",
      cv: "Download CV",
      email: "Email me",
      location: "Konya, Türkiye",
    },
    sections: {
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      certificates: "Certificates",
      skills: "Skills",
      languages: "Languages",
      contact: "Contact",
    },
    btms: {
      label: "Course project · Fall 2026",
      title: "PID temperature control for a lithium-ion battery cell",
      summary: [
        "A lithium-ion cell heats up quickly under high current, and above about 45 °C it ages faster and becomes unsafe. I modelled a single 18650 cell on a liquid cooling plate as a lumped thermal system, with internal resistance that changes with temperature.",
        "I then designed a PID controller with anti-windup that sets the pump/fan level, and compared it with simple on/off control and with no cooling at all, in four scenarios: 3C discharge, a 35 °C ambient, a pulsed driving profile and 2C fast charging.",
      ],
      resultsTitle: "Result at 3C discharge, 25 °C ambient, 30 °C target",
      resultsNote: "Settling time is how long the temperature takes to stay within the target band.",
      table: {
        head: ["Controller", "Peak temp.", "Settling time", "Steady-state error"],
        rows: [
          ["No cooling", "49.1 °C", "never settles", "18.5 K"],
          ["On / off", "30.5 °C", "1131 s", "0.26 K"],
          ["PID", "30.4 °C", "131 s", "0"],
        ],
      },
      points: [
        "Simulation with a 4th-order Runge–Kutta solver, written in Python (NumPy, Matplotlib)",
        "Desktop GUI in Tkinter with sliders for every parameter, three tabs (time response, linear analysis, parameter sweeps) and PNG/CSV export",
        "Linearised the model around the operating point: G(s) = −25.7 / (231.4 s + 1), then checked it with Bode and pole plots",
        "Validation tests for equilibrium, energy conservation and agreement with the analytic solution",
        "Same model rebuilt in MATLAB, plus a written report based on 20 journal papers",
      ],
      figures: [
        { src: figures.block, caption: "Closed-loop block diagram" },
        { src: figures.comparison, caption: "PID vs on/off vs no cooling" },
        { src: figures.gui, caption: "The Python GUI" },
      ],
      openFull: "Open full size",
    },
    solar: {
      label: "Course project · Renewable Energy Sources · Fall 2026",
      title: "981 kWp ground-mounted solar plant for Wad Madani, Sudan",
      summary:
        "I designed a grid-connected solar plant on a 1.2-hectare field near Wad Madani, using 20 years of local weather data (2001–2020). I placed 1,800 modules in PV*SOL premium, sized the inverters and strings, ran a full-year simulation, and then drew the site plan, a typical row section and the single-line diagram in AutoCAD.",
      stats: [
        { value: "981 kWp", label: "DC power" },
        { value: "1,959 MWh", label: "energy per year" },
        { value: "1,997", label: "kWh per kWp" },
        { value: "85.6 %", label: "performance ratio" },
      ],
      points: [
        "1,800 × 545 W modules on 360 fixed tables, tilted 25° to the south, with a 2.78 m row pitch",
        "8 × Huawei SUN2000-100KTL inverters (800 kW AC, DC/AC ratio 1.23), 10 strings each, mostly 23 modules per string",
        "Checked the row spacing: even at noon on 21 December the shadow of one row ends before the next row starts",
        "Output is lowest in July–August, during the rainy season, and highest in March",
      ],
      monthlyTitle: "Simulated energy per month (MWh)",
      months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      figures: [
        { src: solarFigures.layout3d, caption: "PV*SOL layout, 360 tables" },
        { src: solarFigures.pv01, caption: "PV-01 Site layout plan (AutoCAD)" },
        { src: solarFigures.pv02, caption: "PV-02 Typical row section (AutoCAD)" },
        { src: solarFigures.pv03, caption: "PV-03 Single-line diagram (AutoCAD)" },
      ],
      download: "Download the drawings (PDF)",
    },
    appointment: {
      label: "Internship project · Entegre Yazılım",
      title: "Online appointment system",
      summary:
        "A booking system for a business: customers choose a free time slot, pay a deposit and receive an invoice, while staff manage everything from an admin panel. Built in two phases with a Next.js frontend and an Express.js + PostgreSQL backend.",
      points: [
        "Login with JWT and separate roles for customers and administrators",
        "Stripe payments, including partial deposits",
        "Two-way Google Calendar sync so booked slots disappear straight away",
        "PDF invoices with PDFKit, plus SMS (Twilio) and email (Nodemailer) notifications",
      ],
    },
    experience: [
      {
        role: "Software Engineering Intern",
        org: "Entegre Yazılım",
        period: "Internship",
        text: "Built the online appointment system described in the projects below, working on both the frontend and the backend.",
      },
      {
        role: "General Secretary",
        org: "African Students Union in Konya (AFROKONYA)",
        period: "Dec 2024 – present",
        text: "Run the union's day-to-day work and events, and represent African students at university and city events.",
      },
      {
        role: "Cultural and Social Secretary",
        org: "Sudanese Students Union in Konya",
        period: "Aug 2023 – Aug 2024",
        text: "Organised cultural and social events and kept members in touch with the union.",
      },
    ],
    education: {
      school: "Selçuk University",
      degree: "B.Sc. Electrical and Electronics Engineering · final year",
      period: "2022 – present",
    },
    certificates: [
      { name: "Introduction to Deep Learning", issuer: "BTK Akademi", date: "Mar 2026" },
      { name: "English", issuer: "BTK Akademi", date: "Apr 2026" },
      { name: "Foreign Trade Expertise Training", issuer: "TADD", date: "Feb – Mar 2025" },
    ],
    skills: [
      { group: "Programming", items: "Python, C, C#, TypeScript" },
      { group: "Web", items: "Next.js, Express.js, PostgreSQL, HTML/CSS" },
      { group: "Engineering", items: "MATLAB, AutoCAD, PV*SOL, PID and control design" },
      { group: "Tools", items: "Git, GitHub, video editing" },
    ],
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "Turkish", level: "C1" },
      { name: "English", level: "C1" },
    ],
    contact: {
      text: "I'm looking for a software internship for the spring 2027 semester. The quickest way to reach me is email.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      status: "Available for a spring 2027 internship",
      formLabel: "Message",
      formTitle: "Send me a message",
      name: "Name",
      namePh: "Your name",
      yourEmail: "Email",
      emailPh: "you@company.com",
      subject: "Subject",
      subjectPh: "Internship opportunity",
      message: "Message",
      messagePh: "Hello Mohamed, I'd like to talk about…",
      send: "Send message",
      sendNote: "Opens your email app with the message ready to send.",
      sent: "Your email app should open now. If it doesn't, write to me directly at the address on the right.",
      channelsLabel: "Channels",
      channelsTitle: "Find me here",
      linkedinSub: "Connect professionally",
      location: "Location",
      locationSub: "Konya, Türkiye · GMT+3",
      cv: "CV",
      cvSub: "Download PDF · 1 page",
      copy: "Copy",
      copied: "Copied",
    },
    footer: "Mohamed Abuzaid · Konya, 2026",
  },

  tr: {
    dir: "ltr",
    htmlLang: "tr",
    meta: {
      title: "Mohamed Abuzaid · Elektrik-Elektronik Mühendisliği",
      description:
        "Mohamed Abuzaid, Selçuk Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisi. Kontrol sistemleri ve web geliştirme projeleri.",
    },
    nav: { projects: "Projeler", experience: "Deneyim", about: "Hakkımda", contact: "İletişim" },
    hero: {
      role: "Elektrik-Elektronik Mühendisliği öğrencisi, Selçuk Üniversitesi",
      intro:
        "Konya'da son sınıf öğrencisiyim. En çok mühendislik matematiğinin çalışan koda dönüştüğü işleri seviyorum: kontrol sistemleri, simülasyon ve web uygulamaları. Çoğunlukla Python, C ve C# ile yazıyorum. Entegre Yazılım'daki stajımda Next.js ve Express.js ile full-stack bir randevu sistemi geliştirdim.",
      cv: "CV'yi indir",
      email: "E-posta gönder",
      location: "Konya, Türkiye",
    },
    sections: {
      projects: "Projeler",
      experience: "Deneyim",
      education: "Eğitim",
      certificates: "Sertifikalar",
      skills: "Yetkinlikler",
      languages: "Diller",
      contact: "İletişim",
    },
    btms: {
      label: "Ders projesi · Güz 2026",
      title: "Lityum-iyon batarya hücresi için PID tabanlı sıcaklık kontrolü",
      summary: [
        "Lityum-iyon hücreler yüksek akımda hızla ısınır; yaklaşık 45 °C'nin üzerinde hem daha hızlı yaşlanır hem de güvenlik riski oluşur. Sıvı soğutma plakası üzerindeki tek bir 18650 hücreyi, iç direnci sıcaklıkla değişen toplu (lumped) bir termal sistem olarak modelledim.",
        "Ardından pompa/fan seviyesini belirleyen, anti-windup'lı bir PID denetleyici tasarladım ve onu açık-kapalı kontrol ve kontrolsüz durumla dört senaryoda karşılaştırdım: 3C deşarj, 35 °C ortam, darbeli sürüş profili ve 2C hızlı şarj.",
      ],
      resultsTitle: "3C deşarj, 25 °C ortam, 30 °C hedef için sonuçlar",
      resultsNote: "Oturma süresi, sıcaklığın hedef bant içinde kalmaya başladığı süredir.",
      table: {
        head: ["Denetleyici", "En yüksek sıcaklık", "Oturma süresi", "Kalıcı hata"],
        rows: [
          ["Kontrolsüz", "49,1 °C", "oturmuyor", "18,5 K"],
          ["Açık-kapalı", "30,5 °C", "1131 s", "0,26 K"],
          ["PID", "30,4 °C", "131 s", "0"],
        ],
      },
      points: [
        "4. dereceden Runge–Kutta çözücüyle simülasyon, Python (NumPy, Matplotlib)",
        "Tkinter masaüstü arayüzü: her parametre için kaydırıcı, üç sekme (zaman cevabı, doğrusal analiz, parametre taraması), PNG/CSV dışa aktarma",
        "Modelin çalışma noktasında doğrusallaştırılması: G(s) = −25,7 / (231,4 s + 1), Bode ve kutup analizi ile kontrol",
        "Denge, enerji korunumu ve analitik çözümle uyum için doğrulama testleri",
        "Aynı modelin MATLAB sürümü ve 20 makaleye dayanan proje raporu",
      ],
      figures: [
        { src: figures.block, caption: "Kapalı çevrim blok diyagramı" },
        { src: figures.comparison, caption: "PID, açık-kapalı ve kontrolsüz karşılaştırması" },
        { src: figures.gui, caption: "Python arayüzü" },
      ],
      openFull: "Tam boyutta aç",
    },
    solar: {
      label: "Ders projesi · Yenilenebilir Enerji Kaynakları · Güz 2026",
      title: "Sudan, Wad Madani için 981 kWp arazi tipi güneş santrali",
      summary:
        "Wad Madani yakınındaki 1,2 hektarlık bir arazi için, 20 yıllık yerel meteoroloji verisiyle (2001–2020) şebekeye bağlı bir güneş santrali tasarladım. PV*SOL premium'da 1.800 modülü yerleştirdim, evirici ve dizi boyutlandırmasını yaptım, bir yıllık simülasyonu çalıştırdım; ardından vaziyet planını, tipik sıra kesitini ve tek hat şemasını AutoCAD'de çizdim.",
      stats: [
        { value: "981 kWp", label: "DC güç" },
        { value: "1.959 MWh", label: "yıllık enerji" },
        { value: "1.997", label: "kWh / kWp" },
        { value: "%85,6", label: "performans oranı" },
      ],
      points: [
        "360 sabit masa üzerinde 1.800 × 545 W modül, güneye 25° eğim, 2,78 m sıra aralığı",
        "8 × Huawei SUN2000-100KTL evirici (800 kW AC, DC/AC oranı 1,23), her biri 10 dizi, dizilerin çoğu 23 modül",
        "Sıra aralığı kontrolü: 21 Aralık öğlen bile bir sıranın gölgesi bir sonraki sıraya ulaşmıyor",
        "Üretim yağmur mevsimi olan Temmuz–Ağustos'ta en düşük, Mart'ta en yüksek",
      ],
      monthlyTitle: "Aylık simüle edilen enerji (MWh)",
      months: ["O", "Ş", "M", "N", "M", "H", "T", "A", "E", "E", "K", "A"],
      figures: [
        { src: solarFigures.layout3d, caption: "PV*SOL yerleşimi, 360 masa" },
        { src: solarFigures.pv01, caption: "PV-01 Vaziyet planı (AutoCAD)" },
        { src: solarFigures.pv02, caption: "PV-02 Tipik sıra kesiti (AutoCAD)" },
        { src: solarFigures.pv03, caption: "PV-03 Tek hat şeması (AutoCAD)" },
      ],
      download: "Çizimleri indir (PDF)",
    },
    appointment: {
      label: "Staj projesi · Entegre Yazılım",
      title: "Online randevu sistemi",
      summary:
        "Bir işletme için randevu sistemi: müşteri boş bir saat seçer, ön ödeme yapar ve faturasını alır; çalışanlar her şeyi yönetim panelinden yönetir. Next.js ön yüzü ve Express.js + PostgreSQL arka ucu ile iki aşamada geliştirildi.",
      points: [
        "JWT ile giriş, müşteri ve yönetici için ayrı roller",
        "Kısmi ön ödeme dahil Stripe ile ödeme",
        "Dolu saatlerin anında kapanması için iki yönlü Google Takvim senkronizasyonu",
        "PDFKit ile PDF fatura, Twilio ile SMS ve Nodemailer ile e-posta bildirimleri",
      ],
    },
    experience: [
      {
        role: "Yazılım Stajyeri",
        org: "Entegre Yazılım",
        period: "Staj",
        text: "Aşağıdaki projelerde yer alan online randevu sistemini geliştirdim; hem ön yüz hem arka uç tarafında çalıştım.",
      },
      {
        role: "Genel Sekreter",
        org: "Konya Afrikalı Öğrenciler Birliği (AFROKONYA)",
        period: "Ara 2024 – devam ediyor",
        text: "Birliğin günlük işlerini ve etkinliklerini yürütüyorum; Afrikalı öğrencileri üniversite ve şehir etkinliklerinde temsil ediyorum.",
      },
      {
        role: "Kültür ve Sosyal İşler Sekreteri",
        org: "Konya Sudanlı Öğrenciler Birliği",
        period: "Ağu 2023 – Ağu 2024",
        text: "Kültürel ve sosyal etkinlikler düzenledim, üyelerle birlik arasındaki iletişimi sağladım.",
      },
    ],
    education: {
      school: "Selçuk Üniversitesi",
      degree: "Elektrik-Elektronik Mühendisliği (Lisans) · son sınıf",
      period: "2022 – devam ediyor",
    },
    certificates: [
      { name: "Derin Öğrenmeye Giriş", issuer: "BTK Akademi", date: "Mart 2026" },
      { name: "İngilizce", issuer: "BTK Akademi", date: "Nisan 2026" },
      { name: "Dış Ticaret Uzmanlık Eğitimi", issuer: "TADD", date: "Şubat – Mart 2025" },
    ],
    skills: [
      { group: "Programlama", items: "Python, C, C#, TypeScript" },
      { group: "Web", items: "Next.js, Express.js, PostgreSQL, HTML/CSS" },
      { group: "Mühendislik", items: "MATLAB, AutoCAD, PV*SOL, PID ve kontrol tasarımı" },
      { group: "Araçlar", items: "Git, GitHub, video düzenleme" },
    ],
    languages: [
      { name: "Arapça", level: "Ana dil" },
      { name: "Türkçe", level: "C1" },
      { name: "İngilizce", level: "C1" },
    ],
    contact: {
      text: "2027 bahar dönemi için yazılım stajı arıyorum. Bana en hızlı e-posta ile ulaşabilirsiniz.",
      email: "E-posta",
      linkedin: "LinkedIn",
      github: "GitHub",
      status: "2027 bahar dönemi stajı için uygunum",
      formLabel: "Mesaj",
      formTitle: "Bana mesaj gönderin",
      name: "Ad Soyad",
      namePh: "Adınız",
      yourEmail: "E-posta",
      emailPh: "siz@sirket.com",
      subject: "Konu",
      subjectPh: "Staj fırsatı",
      message: "Mesaj",
      messagePh: "Merhaba Mohamed, … hakkında konuşmak istiyorum",
      send: "Mesajı gönder",
      sendNote: "E-posta uygulamanız mesaj hazır şekilde açılır.",
      sent: "E-posta uygulamanız şimdi açılmalı. Açılmazsa sağdaki adrese doğrudan yazabilirsiniz.",
      channelsLabel: "Kanallar",
      channelsTitle: "Bana buradan ulaşın",
      linkedinSub: "Profesyonel bağlantı",
      location: "Konum",
      locationSub: "Konya, Türkiye · GMT+3",
      cv: "CV",
      cvSub: "PDF indir · 1 sayfa",
      copy: "Kopyala",
      copied: "Kopyalandı",
    },
    footer: "Mohamed Abuzaid · Konya, 2026",
  },

  ar: {
    dir: "rtl",
    htmlLang: "ar",
    meta: {
      title: "محمد أبوزيد · هندسة كهربائية وإلكترونية",
      description:
        "محمد أبوزيد، طالب هندسة كهربائية وإلكترونية في جامعة سلجوق. مشاريع في أنظمة التحكم وتطوير الويب.",
    },
    nav: { projects: "المشاريع", experience: "الخبرة", about: "عنّي", contact: "تواصل" },
    hero: {
      role: "طالب هندسة كهربائية وإلكترونية، جامعة سلجوق",
      intro:
        "أدرس في السنة الأخيرة في قونيا. أكثر ما يشدّني هو اللحظة التي تتحول فيها معادلات الهندسة إلى كود يعمل: أنظمة التحكم، والمحاكاة، وتطبيقات الويب. أكتب غالباً بـ Python وC وC#، وخلال تدريبي في Entegre Yazılım بنيت نظام حجوزات متكامل باستخدام Next.js وExpress.js.",
      cv: "تحميل السيرة الذاتية",
      email: "راسلني",
      location: "قونيا، تركيا",
    },
    sections: {
      projects: "المشاريع",
      experience: "الخبرة",
      education: "التعليم",
      certificates: "الشهادات",
      skills: "المهارات",
      languages: "اللغات",
      contact: "تواصل",
    },
    btms: {
      label: "مشروع مادة · خريف 2026",
      title: "التحكم في حرارة خلية بطارية ليثيوم أيون بمتحكم PID",
      summary: [
        "خلية الليثيوم أيون تسخن بسرعة عند التيار العالي، وفوق 45 درجة تقريباً تتلف أسرع وتصبح خطرة. نمذجتُ خلية 18650 واحدة على لوح تبريد سائل كنظام حراري مُجمّع (lumped)، مع مقاومة داخلية تتغير بتغير الحرارة.",
        "ثم صممت متحكم PID مع anti-windup يحدد مستوى المضخة أو المروحة، وقارنته بالتحكم البسيط تشغيل/إيقاف وبعدم التبريد إطلاقاً في أربعة سيناريوهات: تفريغ 3C، وحرارة محيطة 35 درجة، ونمط قيادة متقطع، وشحن سريع 2C.",
      ],
      resultsTitle: "النتيجة عند تفريغ 3C، حرارة محيطة 25 °C، والهدف 30 °C",
      resultsNote: "زمن الاستقرار هو الوقت الذي تحتاجه الحرارة لتبقى داخل نطاق الهدف.",
      table: {
        head: ["المتحكم", "أعلى حرارة", "زمن الاستقرار", "الخطأ الدائم"],
        rows: [
          ["بدون تبريد", "49.1 °C", "لا تستقر", "18.5 K"],
          ["تشغيل / إيقاف", "30.5 °C", "1131 ث", "0.26 K"],
          ["PID", "30.4 °C", "131 ث", "0"],
        ],
      },
      points: [
        "محاكاة بطريقة Runge–Kutta من الدرجة الرابعة، مكتوبة بـ Python (NumPy وMatplotlib)",
        "واجهة سطح مكتب بـ Tkinter فيها منزلق لكل متغير، وثلاث تبويبات (الاستجابة الزمنية، التحليل الخطي، مسح المتغيرات) وتصدير PNG/CSV",
        "تحويل النموذج إلى نموذج خطي حول نقطة التشغيل: G(s) = −25.7 / (231.4 s + 1)، والتحقق منه بمخططات Bode والأقطاب",
        "اختبارات تحقق للاتزان وحفظ الطاقة والتطابق مع الحل التحليلي",
        "نفس النموذج مبني أيضاً بـ MATLAB، مع تقرير مكتوب يعتمد على 20 بحثاً علمياً",
      ],
      figures: [
        { src: figures.block, caption: "المخطط الصندوقي للحلقة المغلقة" },
        { src: figures.comparison, caption: "مقارنة PID وتشغيل/إيقاف وبدون تبريد" },
        { src: figures.gui, caption: "واجهة البرنامج بـ Python" },
      ],
      openFull: "فتح بالحجم الكامل",
    },
    solar: {
      label: "مشروع مادة · مصادر الطاقة المتجددة · خريف 2026",
      title: "محطة طاقة شمسية أرضية بقدرة 981 kWp في ود مدني، السودان",
      summary:
        "صممت محطة طاقة شمسية متصلة بالشبكة على أرض مساحتها 1.2 هكتار قرب ود مدني، باستخدام بيانات الطقس المحلية لعشرين سنة (2001–2020). وزعت 1,800 لوح في برنامج PV*SOL premium، وحددت عدد العاكسات والسلاسل، وشغلت محاكاة لسنة كاملة، ثم رسمت مخطط الموقع ومقطع الصف والمخطط أحادي الخط في AutoCAD.",
      stats: [
        { value: "981 kWp", label: "القدرة DC" },
        { value: "1,959 MWh", label: "الطاقة في السنة" },
        { value: "1,997", label: "kWh لكل kWp" },
        { value: "85.6 %", label: "نسبة الأداء" },
      ],
      points: [
        "1,800 لوح بقدرة 545 واط على 360 طاولة ثابتة، بميل 25° نحو الجنوب، والمسافة بين الصفوف 2.78 م",
        "8 عاكسات Huawei SUN2000-100KTL (‏800 kW AC، نسبة DC/AC ‏1.23)، لكل عاكس 10 سلاسل وأغلب السلاسل 23 لوحاً",
        "تحققت من المسافة بين الصفوف: حتى ظهر 21 ديسمبر ينتهي ظل الصف قبل أن يبدأ الصف التالي",
        "أقل إنتاج في يوليو وأغسطس بسبب موسم الأمطار، وأعلى إنتاج في مارس",
      ],
      monthlyTitle: "الطاقة الشهرية من المحاكاة (MWh)",
      months: ["ينا", "فبر", "مار", "أبر", "ماي", "يون", "يول", "أغس", "سبت", "أكت", "نوف", "ديس"],
      figures: [
        { src: solarFigures.layout3d, caption: "التوزيع في PV*SOL، ‏360 طاولة" },
        { src: solarFigures.pv01, caption: "PV-01 مخطط الموقع (AutoCAD)" },
        { src: solarFigures.pv02, caption: "PV-02 مقطع صف نموذجي (AutoCAD)" },
        { src: solarFigures.pv03, caption: "PV-03 المخطط أحادي الخط (AutoCAD)" },
      ],
      download: "تحميل الرسومات (PDF)",
    },
    appointment: {
      label: "مشروع تدريب · Entegre Yazılım",
      title: "نظام حجز مواعيد أونلاين",
      summary:
        "نظام حجوزات لنشاط تجاري: يختار العميل موعداً متاحاً ويدفع عربوناً ويستلم فاتورة، ويدير الموظفون كل شيء من لوحة تحكم. بُني على مرحلتين بواجهة Next.js وخادم Express.js مع PostgreSQL.",
      points: [
        "تسجيل دخول بـ JWT مع صلاحيات منفصلة للعملاء والإدارة",
        "دفع عبر Stripe مع دعم العربون",
        "مزامنة باتجاهين مع تقويم Google حتى تختفي المواعيد المحجوزة فوراً",
        "فواتير PDF عبر PDFKit، وإشعارات SMS عبر Twilio وبريد إلكتروني عبر Nodemailer",
      ],
    },
    experience: [
      {
        role: "متدرب هندسة برمجيات",
        org: "Entegre Yazılım",
        period: "تدريب",
        text: "بنيت نظام حجز المواعيد المذكور في المشاريع أدناه، وعملت على الواجهة والخادم معاً.",
      },
      {
        role: "الأمين العام",
        org: "اتحاد الطلاب الأفارقة في قونيا (AFROKONYA)",
        period: "ديسمبر 2024 – الآن",
        text: "أدير العمل اليومي للاتحاد وفعالياته، وأمثل الطلاب الأفارقة في فعاليات الجامعة والمدينة.",
      },
      {
        role: "أمين الشؤون الثقافية والاجتماعية",
        org: "اتحاد الطلاب السودانيين في قونيا",
        period: "أغسطس 2023 – أغسطس 2024",
        text: "نظمت فعاليات ثقافية واجتماعية، وحافظت على التواصل بين الأعضاء والاتحاد.",
      },
    ],
    education: {
      school: "جامعة سلجوق",
      degree: "بكالوريوس الهندسة الكهربائية والإلكترونية · السنة الأخيرة",
      period: "2022 – الآن",
    },
    certificates: [
      { name: "مقدمة في التعلم العميق", issuer: "BTK Akademi", date: "مارس 2026" },
      { name: "اللغة الإنجليزية", issuer: "BTK Akademi", date: "أبريل 2026" },
      { name: "تدريب خبرة التجارة الخارجية", issuer: "TADD", date: "فبراير – مارس 2025" },
    ],
    skills: [
      { group: "البرمجة", items: "Python، C، C#، TypeScript" },
      { group: "الويب", items: "Next.js، Express.js، PostgreSQL، HTML/CSS" },
      { group: "الهندسة", items: "MATLAB، AutoCAD، PV*SOL، تصميم متحكمات PID" },
      { group: "أدوات", items: "Git، GitHub، مونتاج الفيديو" },
    ],
    languages: [
      { name: "العربية", level: "اللغة الأم" },
      { name: "التركية", level: "C1" },
      { name: "الإنجليزية", level: "C1" },
    ],
    contact: {
      text: "أبحث عن تدريب في البرمجيات للفصل الدراسي الربيعي 2027. أسرع طريقة للتواصل معي هي البريد الإلكتروني.",
      email: "البريد",
      linkedin: "LinkedIn",
      github: "GitHub",
      status: "متاح لتدريب الفصل الربيعي 2027",
      formLabel: "رسالة",
      formTitle: "أرسل لي رسالة",
      name: "الاسم",
      namePh: "اسمك",
      yourEmail: "البريد الإلكتروني",
      emailPh: "you@company.com",
      subject: "الموضوع",
      subjectPh: "فرصة تدريب",
      message: "الرسالة",
      messagePh: "مرحباً محمد، أود التحدث معك عن…",
      send: "إرسال الرسالة",
      sendNote: "يفتح تطبيق البريد عندك والرسالة جاهزة للإرسال.",
      sent: "سيفتح تطبيق البريد الآن. إن لم يفتح، راسلني مباشرة على العنوان المجاور.",
      channelsLabel: "قنوات التواصل",
      channelsTitle: "تجدني هنا",
      linkedinSub: "تواصل مهني",
      location: "الموقع",
      locationSub: "قونيا، تركيا · GMT+3",
      cv: "السيرة الذاتية",
      cvSub: "تحميل PDF · صفحة واحدة",
      copy: "نسخ",
      copied: "تم النسخ",
    },
    footer: "محمد أبوزيد · قونيا، 2026",
  },
};
