export type Lang = "en" | "fr" | "tr" | "ar";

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
  plc: {
    label: string;
    title: string;
    summary: string[];
    stats: { value: string; label: string }[];
    points: string[];
    diagramTitle: string;
    steps: { name: string; detail: string }[];
    safety: string;
    figures: { src: string; caption: string }[];
  };
  appointment: {
    label: string;
    title: string;
    summary: string[];
    stats: { value: string; label: string }[];
    phases: { period: string; title: string; text: string }[];
    flowTitle: string;
    flow: { name: string; detail: string }[];
    points: string[];
    figures: { src: string; caption: string }[];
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
  ui: {
    viewProject: string;
    allProjects: string;
    backToProjects: string;
    nextProject: string;
    menu: string;
    close: string;
    moreAbout: string;
    workIntro: string;
    toTop: string;
    home: string;
    letsTalk: string;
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
    plc: {
      label: "Course project · Industrial Automation · Spring 2026",
      title: "PLC control of a chemical dosing and packaging line",
      summary: [
        "A tank takes two liquids in turn, mixes and heats them, then fills boxes on a conveyor. I wrote the whole sequence in ladder logic for a Siemens S7-1200 in TIA Portal and checked every network with online monitoring.",
        "The hard part was the safety logic: a normal Stop pauses the line and resumes from the same step, but an emergency stop or high pressure shuts everything down, flashes the alarm and siren on separate cycles, and sends the process back to the first step.",
      ],
      stats: [
        { value: "12", label: "ladder networks" },
        { value: "17", label: "I/O points" },
        { value: "9", label: "TON timers" },
        { value: "10", label: "PLC scenarios solved" },
      ],
      points: [
        "Step logic with memory bits (M10.0–M10.3), so the PLC always knows which phase it is in",
        "Interlock: the heater can only run while the mixer runs and cuts out instantly if the mixer stops",
        "Conveyor runs 5 s and stops 2 s using two cascaded TON timers; a CTU counter stops the line at 12 boxes and resets when the tank is empty",
        "Alarm lamp (1 s on / 1 s off) and siren (3 s on / 2 s off) driven by independent timer pairs",
        "Same approach applied to nine more plants: wastewater treatment, milk pasteurisation and bottling, cement silo bagging, metal coating and steel heat treatment",
      ],
      diagramTitle: "Process cycle (animated)",
      steps: [
        { name: "Fill A", detail: "V1 open until S2 · wait 3 s" },
        { name: "Fill B", detail: "V2 open until S1" },
        { name: "Mix and heat", detail: "M1 on · G after 4 s · stop at T, M1 +3 s" },
        { name: "Discharge", detail: "V3 open · M2 5 s run / 2 s stop · 12 boxes" },
      ],
      safety: "P = 1 or E-stop → all outputs off · alarm 1 s/1 s · siren 3 s/2 s · restart from step 1",
      figures: [
        { src: "images/plc/heater-interlock.png", caption: "Network 6: heater with 4 s delay and mixer interlock" },
        { src: "images/plc/conveyor-cycle.png", caption: "Network 9: conveyor cycle, 5 s run / 2 s stop" },
        { src: "images/plc/box-counter.png", caption: "Network 10: CTU box counter, stops at 12" },
        { src: "images/plc/alarm-flasher.png", caption: "Network 11: alarm flasher during live monitoring" },
      ],
    },
    appointment: {
      label: "Internship project · Entegre Yazılım · Jun – Aug 2025",
      title: "Online appointment system (RandevuPro)",
      summary: [
        "A booking platform for service businesses: a customer picks a free time slot, pays a deposit online and gets a PDF invoice by email, while the business manages bookings, staff and income from an admin panel.",
        "I built it over two internships at Entegre Yazılım, 40 working days in total. In the first I set up the Next.js + TailwindCSS interface and a REST API in Express.js. In the second I moved the data to PostgreSQL and added authentication, payments, notifications, calendar sync and reporting.",
      ],
      stats: [
        { value: "40", label: "working days" },
        { value: "5", label: "database tables" },
        { value: "3", label: "user roles" },
        { value: "3", label: "interface languages" },
      ],
      phases: [
        { period: "Phase 1 · Jun 30 – Jul 28, 2025", title: "Interface and core API", text: "Project setup with TypeScript, TailwindCSS and ESLint; home page, navbar and booking form; Express.js endpoints to create, list, update and delete appointments; user–appointment relations, form validation and Postman tests." },
        { period: "Phase 2 · Jul 29 – Aug 25, 2025", title: "Payments, security and admin tools", text: "PostgreSQL schema with Knex migrations and indexes; register/login with bcrypt and JWT; Stripe deposits with webhook confirmation; PDF invoices, email and SMS; Google Calendar; admin charts and sub-admin roles; Turkish, English and Arabic interface." },
      ],
      flowTitle: "What happens when a customer books (animated)",
      flow: [
        { name: "Pick a slot", detail: "react-big-calendar" },
        { name: "Conflict check", detail: "SQL transaction" },
        { name: "Pay deposit", detail: "Stripe PaymentIntent" },
        { name: "Confirm", detail: "signed webhook" },
        { name: "Invoice", detail: "PDFKit + email" },
        { name: "Notify", detail: "SMS · Google Calendar" },
      ],
      points: [
        "Double bookings are blocked: the overlap check and the insert run inside one database transaction, so two requests at the same moment cannot take the same slot",
        "Passwords are stored only as bcrypt hashes (12 salt rounds); a JWT middleware protects every private endpoint, with customer, admin and sub-admin roles",
        "Stripe PaymentIntent for deposits or full payment; the webhook verifies Stripe's signature, marks the payment as paid and triggers the invoice",
        "Invoices generated with PDFKit and sent as an email attachment (Nodemailer); short SMS alerts through Twilio",
        "Bookings added to the customer's Google Calendar through OAuth 2.0",
        "Admin dashboard with monthly revenue and booking-status charts (Recharts); responsive layout and i18next translations",
      ],
      figures: [
        { src: "images/appointment/home.png", caption: "RandevuPro home page" },
        { src: "images/appointment/features.png", caption: "Feature overview: bookings, subscriptions, deposits, reports" },
      ],
    },
    experience: [
      {
        role: "Software Engineering Intern",
        org: "Entegre Yazılım",
        period: "Jun – Aug 2025",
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
    ui: {
      viewProject: "View project",
      allProjects: "All projects",
      backToProjects: "All projects",
      nextProject: "Next project",
      menu: "Menu",
      close: "Close",
      moreAbout: "More about me",
      workIntro: "Four projects from my courses and my internship, each with the numbers and drawings behind it.",
      toTop: "Back to top",
      home: "Home",
      letsTalk: "Get in touch",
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
    plc: {
      label: "Ders projesi · Endüstriyel Otomasyon · Bahar 2026",
      title: "Kimyasal dozajlama ve paketleme hattının PLC ile kontrolü",
      summary: [
        "Bir tank iki sıvıyı sırayla alıyor, karıştırıp ısıtıyor ve ardından konveyör üzerindeki kutuları dolduruyor. Tüm sırayı TIA Portal'da Siemens S7-1200 için merdiven diyagramıyla yazdım ve her network'ü online izleme ile kontrol ettim.",
        "En zor kısım güvenlik mantığıydı: normal Stop hattı duraklatıp aynı adımdan devam ettiriyor; acil stop veya yüksek basınç ise her şeyi durduruyor, alarm ve sireni ayrı döngülerle çalıştırıyor ve prosesi ilk adıma döndürüyor.",
      ],
      stats: [
        { value: "12", label: "ladder network" },
        { value: "17", label: "G/Ç noktası" },
        { value: "9", label: "TON zamanlayıcı" },
        { value: "10", label: "çözülen PLC senaryosu" },
      ],
      points: [
        "Hafıza bitleriyle (M10.0–M10.3) adım mantığı; PLC hangi fazda olduğunu her zaman biliyor",
        "Kilit (interlock): ısıtıcı yalnızca mikser çalışırken çalışıyor, mikser durursa anında kapanıyor",
        "Konveyör iki kaskad TON ile 5 s çalışıp 2 s duruyor; CTU sayıcı 12 kutuda hattı durduruyor, tank boşalınca sıfırlanıyor",
        "Alarm lambası (1 s yanık / 1 s sönük) ve siren (3 s / 2 s) bağımsız zamanlayıcı çiftleriyle çalışıyor",
        "Aynı yöntemi dokuz tesise daha uyguladım: atık su arıtma, süt pastörizasyonu ve şişeleme, çimento silosu torbalama, metal kaplama ve çelik ısıl işlem",
      ],
      diagramTitle: "Proses döngüsü (animasyonlu)",
      steps: [
        { name: "A sıvısı", detail: "V1 açık, S2'ye kadar · 3 s bekleme" },
        { name: "B sıvısı", detail: "V2 açık, S1'e kadar" },
        { name: "Karıştırma ve ısıtma", detail: "M1 çalışır · G 4 s sonra · T'de durur, M1 +3 s" },
        { name: "Boşaltma", detail: "V3 açık · M2 5 s çalış / 2 s dur · 12 kutu" },
      ],
      safety: "P = 1 veya acil stop → tüm çıkışlar kapalı · alarm 1 s/1 s · siren 3 s/2 s · 1. adımdan yeniden başlar",
      figures: [
        { src: "images/plc/heater-interlock.png", caption: "Network 6: 4 s gecikmeli ısıtıcı ve mikser kilidi" },
        { src: "images/plc/conveyor-cycle.png", caption: "Network 9: konveyör döngüsü, 5 s çalış / 2 s dur" },
        { src: "images/plc/box-counter.png", caption: "Network 10: CTU kutu sayıcı, 12'de durur" },
        { src: "images/plc/alarm-flasher.png", caption: "Network 11: online izleme sırasında alarm flaşörü" },
      ],
    },
    appointment: {
      label: "Staj projesi · Entegre Yazılım · Haziran – Ağustos 2025",
      title: "Online randevu sistemi (RandevuPro)",
      summary: [
        "Hizmet veren işletmeler için bir randevu platformu: müşteri boş bir saat seçer, kaporayı online öder ve PDF faturasını e-posta ile alır; işletme ise randevuları, çalışanları ve gelirini yönetim panelinden takip eder.",
        "Projeyi Entegre Yazılım'daki iki stajım boyunca, toplam 40 iş gününde geliştirdim. İlk stajda Next.js + TailwindCSS arayüzünü ve Express.js ile REST API'yi kurdum. İkinci stajda verileri PostgreSQL'e taşıdım; kimlik doğrulama, ödeme, bildirim, takvim senkronizasyonu ve raporlama ekledim.",
      ],
      stats: [
        { value: "40", label: "iş günü" },
        { value: "5", label: "veritabanı tablosu" },
        { value: "3", label: "kullanıcı rolü" },
        { value: "3", label: "arayüz dili" },
      ],
      phases: [
        { period: "1. aşama · 30 Haz – 28 Tem 2025", title: "Arayüz ve temel API", text: "TypeScript, TailwindCSS ve ESLint ile proje kurulumu; ana sayfa, menü ve randevu formu; randevu oluşturma, listeleme, güncelleme ve silme için Express.js endpointleri; kullanıcı–randevu ilişkisi, form doğrulama ve Postman testleri." },
        { period: "2. aşama · 29 Tem – 25 Ağu 2025", title: "Ödeme, güvenlik ve yönetim araçları", text: "Knex migration ve indexlerle PostgreSQL şeması; bcrypt ve JWT ile kayıt/giriş; webhook ile onaylanan Stripe kapora ödemesi; PDF fatura, e-posta ve SMS; Google Takvim; yönetici grafikleri ve alt admin rolleri; Türkçe, İngilizce ve Arapça arayüz." },
      ],
      flowTitle: "Müşteri randevu aldığında ne oluyor (animasyonlu)",
      flow: [
        { name: "Saat seçimi", detail: "react-big-calendar" },
        { name: "Çakışma kontrolü", detail: "SQL transaction" },
        { name: "Kapora", detail: "Stripe PaymentIntent" },
        { name: "Onay", detail: "imzalı webhook" },
        { name: "Fatura", detail: "PDFKit + e-posta" },
        { name: "Bildirim", detail: "SMS · Google Takvim" },
      ],
      points: [
        "Çift randevu engellenir: çakışma kontrolü ve kayıt tek bir veritabanı transaction'ı içinde yapılır, böylece aynı anda gelen iki istek aynı saati alamaz",
        "Şifreler yalnızca bcrypt hash'i olarak saklanır (12 salt round); JWT middleware'i tüm korumalı endpointleri kontrol eder; müşteri, admin ve alt admin rolleri vardır",
        "Kapora veya tam ödeme için Stripe PaymentIntent; webhook Stripe imzasını doğrular, ödemeyi tamamlandı olarak işaretler ve faturayı tetikler",
        "PDFKit ile oluşturulan fatura e-posta eki olarak gönderilir (Nodemailer); Twilio ile kısa SMS bildirimleri",
        "Randevular OAuth 2.0 ile müşterinin Google Takvim'ine eklenir",
        "Aylık gelir ve randevu durumu grafikleri olan yönetici paneli (Recharts); responsive tasarım ve i18next ile çeviri",
      ],
      figures: [
        { src: "images/appointment/home.png", caption: "RandevuPro ana sayfası" },
        { src: "images/appointment/features.png", caption: "Özellikler: randevu, abonelik, kapora, raporlama" },
      ],
    },
    experience: [
      {
        role: "Yazılım Stajyeri",
        org: "Entegre Yazılım",
        period: "Haz – Ağu 2025",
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
    ui: {
      viewProject: "Projeyi incele",
      allProjects: "Tüm projeler",
      backToProjects: "Tüm projeler",
      nextProject: "Sonraki proje",
      menu: "Menü",
      close: "Kapat",
      moreAbout: "Hakkımda daha fazla",
      workIntro: "Derslerimden ve stajımdan dört proje; her birinde arkasındaki sayılar ve çizimler var.",
      toTop: "Başa dön",
      home: "Ana sayfa",
      letsTalk: "İletişime geç",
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
    plc: {
      label: "مشروع مادة · الأتمتة الصناعية · ربيع 2026",
      title: "التحكم بخط جرعات كيميائية وتعبئة باستخدام PLC",
      summary: [
        "خزان يستقبل سائلين بالترتيب، ثم يخلطهما ويسخّنهما، وبعدها يعبّئ صناديق على سير ناقل. كتبت التسلسل كاملاً بلغة السلّم (Ladder) لمتحكم Siemens S7-1200 في TIA Portal، وفحصت كل Network بالمراقبة المباشرة.",
        "أصعب جزء كان منطق الأمان: زر الإيقاف العادي يوقف الخط مؤقتاً ويكمل من نفس الخطوة، أما الإيقاف الطارئ أو الضغط العالي فيوقف كل شيء، ويشغّل لمبة الإنذار والصفّارة بدورتين منفصلتين، ويعيد العملية للخطوة الأولى.",
      ],
      stats: [
        { value: "12", label: "Network في السلّم" },
        { value: "17", label: "نقطة إدخال/إخراج" },
        { value: "9", label: "مؤقّت TON" },
        { value: "10", label: "سيناريوهات PLC محلولة" },
      ],
      points: [
        "منطق خطوات باستخدام بتات الذاكرة (M10.0–M10.3)، فيعرف الـ PLC دائماً في أي مرحلة هو",
        "قفل أمان (Interlock): السخان لا يعمل إلا والخلاط يعمل، وينطفئ فوراً إذا توقف الخلاط",
        "السير الناقل يعمل 5 ثوانٍ ويتوقف ثانيتين بمؤقّتي TON متتاليين، وعدّاد CTU يوقف الخط عند 12 صندوقاً ويُصفَّر عند فراغ الخزان",
        "لمبة الإنذار (ثانية تشتغل / ثانية تنطفئ) والصفّارة (3 ثوانٍ / ثانيتين) بزوجين مستقلين من المؤقتات",
        "طبّقت نفس الطريقة على تسعة مصانع أخرى: معالجة مياه الصرف، وبسترة الحليب وتعبئته، وتعبئة الأسمنت من الصوامع، وطلاء المعادن، والمعالجة الحرارية للصلب",
      ],
      diagramTitle: "دورة العملية (متحركة)",
      steps: [
        { name: "السائل A", detail: "V1 مفتوح حتى S2 · انتظار 3 ث" },
        { name: "السائل B", detail: "V2 مفتوح حتى S1" },
        { name: "الخلط والتسخين", detail: "M1 يعمل · G بعد 4 ث · يتوقف عند T، و M1 +3 ث" },
        { name: "التفريغ", detail: "V3 مفتوح · M2 يعمل 5 ث / يقف 2 ث · 12 صندوقاً" },
      ],
      safety: "P = 1 أو إيقاف طارئ ← كل المخارج تنطفئ · إنذار 1/1 ث · صفّارة 3/2 ث · البدء من الخطوة 1",
      figures: [
        { src: "images/plc/heater-interlock.png", caption: "Network 6: السخان بتأخير 4 ث مع قفل الخلاط" },
        { src: "images/plc/conveyor-cycle.png", caption: "Network 9: دورة السير الناقل، 5 ث تشغيل / 2 ث توقف" },
        { src: "images/plc/box-counter.png", caption: "Network 10: عدّاد CTU للصناديق، يتوقف عند 12" },
        { src: "images/plc/alarm-flasher.png", caption: "Network 11: وميض الإنذار أثناء المراقبة المباشرة" },
      ],
    },
    appointment: {
      label: "مشروع تدريب · Entegre Yazılım · يونيو – أغسطس 2025",
      title: "نظام حجز مواعيد أونلاين (RandevuPro)",
      summary: [
        "منصة حجوزات للأنشطة الخدمية: يختار العميل موعداً متاحاً، ويدفع العربون أونلاين، وتصله فاتورة PDF على بريده، بينما يدير صاحب العمل الحجوزات والموظفين والدخل من لوحة التحكم.",
        "طوّرته خلال تدريبين في Entegre Yazılım بمجموع 40 يوم عمل. في الأول بنيت الواجهة بـ Next.js وTailwindCSS وواجهة REST API بـ Express.js. وفي الثاني نقلت البيانات إلى PostgreSQL وأضفت تسجيل الدخول والدفع والإشعارات ومزامنة التقويم والتقارير.",
      ],
      stats: [
        { value: "40", label: "يوم عمل" },
        { value: "5", label: "جداول قاعدة بيانات" },
        { value: "3", label: "أدوار مستخدمين" },
        { value: "3", label: "لغات للواجهة" },
      ],
      phases: [
        { period: "المرحلة 1 · 30 يونيو – 28 يوليو 2025", title: "الواجهة والـ API الأساسية", text: "تجهيز المشروع بـ TypeScript وTailwindCSS وESLint؛ الصفحة الرئيسية والقائمة ونموذج الحجز؛ endpoints في Express.js لإنشاء المواعيد وعرضها وتعديلها وحذفها؛ ربط المستخدم بالمواعيد، والتحقق من النموذج، واختبارات Postman." },
        { period: "المرحلة 2 · 29 يوليو – 25 أغسطس 2025", title: "الدفع والأمان وأدوات الإدارة", text: "قاعدة PostgreSQL مع Knex migrations وفهارس؛ تسجيل ودخول بـ bcrypt وJWT؛ عربون عبر Stripe يتأكد بـ webhook؛ فواتير PDF وبريد وSMS؛ تقويم Google؛ رسوم بيانية للإدارة وصلاحيات مشرف فرعي؛ واجهة بالتركية والإنجليزية والعربية." },
      ],
      flowTitle: "ماذا يحدث عندما يحجز العميل (متحرك)",
      flow: [
        { name: "اختيار الموعد", detail: "react-big-calendar" },
        { name: "فحص التعارض", detail: "SQL transaction" },
        { name: "دفع العربون", detail: "Stripe PaymentIntent" },
        { name: "التأكيد", detail: "webhook موقّع" },
        { name: "الفاتورة", detail: "PDFKit + بريد" },
        { name: "الإشعار", detail: "SMS · تقويم Google" },
      ],
      points: [
        "منع الحجز المزدوج: فحص التداخل والإضافة يتمّان داخل transaction واحدة، فلا يمكن لطلبين في نفس اللحظة أخذ نفس الموعد",
        "كلمات المرور تُحفظ كـ hash فقط عبر bcrypt (12 جولة salt)، وmiddleware بـ JWT يحمي كل endpoint خاص، مع أدوار عميل ومدير ومشرف فرعي",
        "Stripe PaymentIntent للعربون أو الدفع الكامل؛ الـ webhook يتحقق من توقيع Stripe ويثبّت الدفع ثم يُطلق الفاتورة",
        "فواتير بـ PDFKit تُرسل كمرفق في البريد (Nodemailer)، وتنبيهات SMS قصيرة عبر Twilio",
        "إضافة المواعيد إلى تقويم Google الخاص بالعميل عبر OAuth 2.0",
        "لوحة إدارة فيها رسوم للدخل الشهري وحالات الحجوزات (Recharts)، وتصميم متجاوب وترجمة عبر i18next",
      ],
      figures: [
        { src: "images/appointment/home.png", caption: "الصفحة الرئيسية لـ RandevuPro" },
        { src: "images/appointment/features.png", caption: "المزايا: الحجز، الاشتراكات، العربون، التقارير" },
      ],
    },
    experience: [
      {
        role: "متدرب هندسة برمجيات",
        org: "Entegre Yazılım",
        period: "يونيو – أغسطس 2025",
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
    ui: {
      viewProject: "عرض المشروع",
      allProjects: "كل المشاريع",
      backToProjects: "كل المشاريع",
      nextProject: "المشروع التالي",
      menu: "القائمة",
      close: "إغلاق",
      moreAbout: "المزيد عني",
      workIntro: "أربعة مشاريع من موادي الدراسية ومن تدريبي، ومع كل واحد الأرقام والرسومات اللي وراه.",
      toTop: "العودة للأعلى",
      home: "الرئيسية",
      letsTalk: "تواصل معي",
    },
    footer: "محمد أبوزيد · قونيا، 2026",
  },

  fr: {
    dir: "ltr",
    htmlLang: "fr",
    meta: {
      title: "Mohamed Abuzaid · Génie électrique et électronique",
      description:
        "Mohamed Abuzaid, étudiant en génie électrique et électronique à l'Université Selçuk. Projets en automatique, énergie solaire, automates programmables et développement web.",
    },
    nav: { projects: "Projets", experience: "Expérience", about: "À propos", contact: "Contact" },
    hero: {
      role: "Étudiant en génie électrique et électronique, Université Selçuk",
      intro:
        "Je suis en dernière année à Konya. La plupart de mes travaux se situent là où les mathématiques de l'ingénieur deviennent du code qui fonctionne : systèmes de commande, simulation et applications web. J'écris surtout en Python, C et C#, et j'ai développé un système de réservation full-stack avec Next.js et Express.js pendant mon stage chez Entegre Yazılım.",
      cv: "Télécharger le CV",
      email: "M'écrire",
      location: "Konya, Turquie",
    },
    sections: {
      projects: "Projets",
      experience: "Expérience",
      education: "Formation",
      certificates: "Certificats",
      skills: "Compétences",
      languages: "Langues",
      contact: "Contact",
    },
    btms: {
      label: "Projet de cours · Automne 2026",
      title: "Régulation PID de la température d'une cellule lithium-ion",
      summary: [
        "Une cellule lithium-ion chauffe vite sous fort courant, et au-delà d'environ 45 °C elle vieillit plus vite et devient dangereuse. J'ai modélisé une cellule 18650 sur une plaque de refroidissement liquide comme un système thermique à paramètres localisés, avec une résistance interne qui varie avec la température.",
        "J'ai ensuite conçu un régulateur PID avec anti-windup qui fixe le niveau de la pompe/du ventilateur, et je l'ai comparé à une commande tout-ou-rien et à l'absence de refroidissement, dans quatre scénarios : décharge à 3C, ambiance à 35 °C, profil de conduite pulsé et charge rapide à 2C.",
      ],
      resultsTitle: "Résultat en décharge 3C, ambiance 25 °C, consigne 30 °C",
      resultsNote: "Le temps de stabilisation est le temps nécessaire pour que la température reste dans la bande cible.",
      table: {
        head: ["Régulateur", "Temp. max.", "Stabilisation", "Erreur statique"],
        rows: [
          ["Sans refroidissement", "49,1 °C", "jamais stable", "18,5 K"],
          ["Tout-ou-rien", "30,5 °C", "1131 s", "0,26 K"],
          ["PID", "30,4 °C", "131 s", "0"],
        ],
      },
      points: [
        "Simulation avec un solveur Runge–Kutta d'ordre 4, écrite en Python (NumPy, Matplotlib)",
        "Interface graphique Tkinter avec un curseur par paramètre, trois onglets (réponse temporelle, analyse linéaire, balayage de paramètres) et export PNG/CSV",
        "Linéarisation autour du point de fonctionnement : G(s) = −25,7 / (231,4 s + 1), vérifiée avec les diagrammes de Bode et des pôles",
        "Tests de validation : équilibre, conservation de l'énergie et accord avec la solution analytique",
        "Même modèle refait dans MATLAB, avec un rapport écrit basé sur 20 articles scientifiques",
      ],
      figures: [
        { src: figures.block, caption: "Schéma-bloc en boucle fermée" },
        { src: figures.comparison, caption: "PID, tout-ou-rien et sans refroidissement" },
        { src: figures.gui, caption: "L'interface Python" },
      ],
      openFull: "Ouvrir en taille réelle",
    },
    solar: {
      label: "Projet de cours · Énergies renouvelables · Automne 2026",
      title: "Centrale solaire au sol de 981 kWc pour Wad Madani, Soudan",
      summary:
        "J'ai conçu une centrale solaire raccordée au réseau sur un terrain de 1,2 hectare près de Wad Madani, à partir de 20 ans de données météo locales (2001–2020). J'ai placé 1 800 modules dans PV*SOL premium, dimensionné les onduleurs et les chaînes, lancé une simulation sur une année complète, puis dessiné le plan de masse, une coupe type de rangée et le schéma unifilaire dans AutoCAD.",
      stats: [
        { value: "981 kWc", label: "puissance DC" },
        { value: "1\u202f959 MWh", label: "énergie par an" },
        { value: "1\u202f997", label: "kWh par kWc" },
        { value: "85,6 %", label: "ratio de performance" },
      ],
      points: [
        "1 800 modules de 545 W sur 360 tables fixes, inclinées à 25° plein sud, avec un pas de 2,78 m entre rangées",
        "8 onduleurs Huawei SUN2000-100KTL (800 kW AC, ratio DC/AC 1,23), 10 chaînes chacun, surtout de 23 modules",
        "Espacement des rangées vérifié : même à midi le 21 décembre, l'ombre d'une rangée s'arrête avant la suivante",
        "La production est la plus faible en juillet–août, pendant la saison des pluies, et la plus forte en mars",
      ],
      monthlyTitle: "Énergie simulée par mois (MWh)",
      months: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
      figures: [
        { src: solarFigures.layout3d, caption: "Implantation PV*SOL, 360 tables" },
        { src: solarFigures.pv01, caption: "PV-01 Plan de masse (AutoCAD)" },
        { src: solarFigures.pv02, caption: "PV-02 Coupe type de rangée (AutoCAD)" },
        { src: solarFigures.pv03, caption: "PV-03 Schéma unifilaire (AutoCAD)" },
      ],
      download: "Télécharger les plans (PDF)",
    },
    plc: {
      label: "Projet de cours · Automatisation industrielle · Printemps 2026",
      title: "Commande par automate d'une ligne de dosage chimique et de conditionnement",
      summary: [
        "Une cuve reçoit deux liquides l'un après l'autre, les mélange et les chauffe, puis remplit des boîtes sur un convoyeur. J'ai écrit toute la séquence en langage à contacts (ladder) pour un Siemens S7-1200 dans TIA Portal et vérifié chaque réseau en visualisation en ligne.",
        "La partie difficile était la logique de sécurité : un arrêt normal met la ligne en pause et reprend à la même étape, mais un arrêt d'urgence ou une surpression coupe tout, fait clignoter l'alarme et la sirène selon des cycles séparés, et renvoie le procédé à la première étape.",
      ],
      stats: [
        { value: "12", label: "réseaux ladder" },
        { value: "17", label: "entrées/sorties" },
        { value: "9", label: "temporisations TON" },
        { value: "10", label: "scénarios automate résolus" },
      ],
      points: [
        "Logique séquentielle avec bits mémoire (M10.0–M10.3) : l'automate sait toujours dans quelle phase il se trouve",
        "Verrouillage : le chauffage ne fonctionne que si le mélangeur tourne, et se coupe immédiatement s'il s'arrête",
        "Le convoyeur avance 5 s et s'arrête 2 s grâce à deux temporisations TON en cascade ; un compteur CTU arrête la ligne à 12 boîtes et se remet à zéro quand la cuve est vide",
        "Voyant d'alarme (1 s allumé / 1 s éteint) et sirène (3 s / 2 s) pilotés par des paires de temporisations indépendantes",
        "Même méthode appliquée à neuf autres installations : traitement des eaux usées, pasteurisation et embouteillage du lait, ensachage de ciment, revêtement de métaux et traitement thermique de l'acier",
      ],
      diagramTitle: "Cycle du procédé (animé)",
      steps: [
        { name: "Remplissage A", detail: "V1 ouverte jusqu'à S2 · attente 3 s" },
        { name: "Remplissage B", detail: "V2 ouverte jusqu'à S1" },
        { name: "Mélange et chauffe", detail: "M1 en marche · G après 4 s · arrêt à T, M1 +3 s" },
        { name: "Vidange", detail: "V3 ouverte · M2 5 s marche / 2 s arrêt · 12 boîtes" },
      ],
      safety: "P = 1 ou arrêt d'urgence → toutes les sorties coupées · alarme 1 s/1 s · sirène 3 s/2 s · reprise à l'étape 1",
      figures: [
        { src: "images/plc/heater-interlock.png", caption: "Réseau 6 : chauffage temporisé de 4 s avec verrouillage du mélangeur" },
        { src: "images/plc/conveyor-cycle.png", caption: "Réseau 9 : cycle du convoyeur, 5 s marche / 2 s arrêt" },
        { src: "images/plc/box-counter.png", caption: "Réseau 10 : compteur de boîtes CTU, arrêt à 12" },
        { src: "images/plc/alarm-flasher.png", caption: "Réseau 11 : clignotement de l'alarme en visualisation en ligne" },
      ],
    },
    appointment: {
      label: "Projet de stage · Entegre Yazılım · juin – août 2025",
      title: "Système de prise de rendez-vous en ligne (RandevuPro)",
      summary: [
        "Une plateforme de réservation pour les entreprises de services : le client choisit un créneau libre, paie un acompte en ligne et reçoit une facture PDF par e-mail, tandis que l'entreprise gère les réservations, le personnel et les revenus depuis un panneau d'administration.",
        "Je l'ai développée au cours de deux stages chez Entegre Yazılım, soit 40 jours ouvrés. Pendant le premier, j'ai mis en place l'interface Next.js + TailwindCSS et une API REST en Express.js. Pendant le second, j'ai migré les données vers PostgreSQL et ajouté l'authentification, les paiements, les notifications, la synchronisation d'agenda et les rapports.",
      ],
      stats: [
        { value: "40", label: "jours ouvrés" },
        { value: "5", label: "tables de base de données" },
        { value: "3", label: "rôles utilisateur" },
        { value: "3", label: "langues d'interface" },
      ],
      phases: [
        { period: "Phase 1 · 30 juin – 28 juil. 2025", title: "Interface et API de base", text: "Mise en place du projet avec TypeScript, TailwindCSS et ESLint ; page d'accueil, barre de navigation et formulaire de réservation ; endpoints Express.js pour créer, lister, modifier et supprimer des rendez-vous ; relation utilisateur–rendez-vous, validation des formulaires et tests Postman." },
        { period: "Phase 2 · 29 juil. – 25 août 2025", title: "Paiements, sécurité et outils d'administration", text: "Schéma PostgreSQL avec migrations Knex et index ; inscription/connexion avec bcrypt et JWT ; acomptes Stripe confirmés par webhook ; factures PDF, e-mail et SMS ; Google Agenda ; graphiques d'administration et rôles de sous-administrateur ; interface en turc, anglais et arabe." },
      ],
      flowTitle: "Ce qui se passe lors d'une réservation (animé)",
      flow: [
        { name: "Choix du créneau", detail: "react-big-calendar" },
        { name: "Contrôle des conflits", detail: "transaction SQL" },
        { name: "Acompte", detail: "Stripe PaymentIntent" },
        { name: "Confirmation", detail: "webhook signé" },
        { name: "Facture", detail: "PDFKit + e-mail" },
        { name: "Notification", detail: "SMS · Google Agenda" },
      ],
      points: [
        "Les doubles réservations sont bloquées : le contrôle de chevauchement et l'insertion se font dans une même transaction, donc deux requêtes simultanées ne peuvent pas prendre le même créneau",
        "Les mots de passe ne sont stockés que sous forme de hachés bcrypt (12 tours de sel) ; un middleware JWT protège chaque endpoint privé, avec les rôles client, administrateur et sous-administrateur",
        "Stripe PaymentIntent pour l'acompte ou le paiement complet ; le webhook vérifie la signature Stripe, marque le paiement comme réglé et déclenche la facture",
        "Factures générées avec PDFKit et envoyées en pièce jointe (Nodemailer) ; courtes alertes SMS via Twilio",
        "Rendez-vous ajoutés à l'agenda Google du client via OAuth 2.0",
        "Tableau de bord avec graphiques du chiffre d'affaires mensuel et des statuts de réservation (Recharts) ; mise en page responsive et traductions i18next",
      ],
      figures: [
        { src: "images/appointment/home.png", caption: "Page d'accueil de RandevuPro" },
        { src: "images/appointment/features.png", caption: "Aperçu des fonctions : réservations, abonnements, acomptes, rapports" },
      ],
    },
    experience: [
      {
        role: "Stagiaire ingénieur logiciel",
        org: "Entegre Yazılım",
        period: "juin – août 2025",
        text: "J'ai développé le système de rendez-vous en ligne présenté dans les projets ci-dessous, en travaillant à la fois sur le frontend et le backend.",
      },
      {
        role: "Secrétaire général",
        org: "Union des étudiants africains de Konya (AFROKONYA)",
        period: "déc. 2024 – aujourd'hui",
        text: "Je gère le travail quotidien et les événements de l'union, et je représente les étudiants africains lors des événements de l'université et de la ville.",
      },
      {
        role: "Secrétaire culturel et social",
        org: "Union des étudiants soudanais de Konya",
        period: "août 2023 – août 2024",
        text: "J'ai organisé des événements culturels et sociaux et maintenu le lien entre les membres et l'union.",
      },
    ],
    education: {
      school: "Université Selçuk",
      degree: "Licence en génie électrique et électronique · dernière année",
      period: "2022 – aujourd'hui",
    },
    certificates: [
      { name: "Introduction au deep learning", issuer: "BTK Akademi", date: "mars 2026" },
      { name: "Anglais", issuer: "BTK Akademi", date: "avr. 2026" },
      { name: "Formation d'expert en commerce extérieur", issuer: "TADD", date: "févr. – mars 2025" },
    ],
    skills: [
      { group: "Programmation", items: "Python, C, C#, TypeScript" },
      { group: "Web", items: "Next.js, Express.js, PostgreSQL, HTML/CSS" },
      { group: "Ingénierie", items: "MATLAB, AutoCAD, PV*SOL, régulation PID et automatique" },
      { group: "Outils", items: "Git, GitHub, montage vidéo" },
    ],
    languages: [
      { name: "Arabe", level: "Langue maternelle" },
      { name: "Turc", level: "C1" },
      { name: "Anglais", level: "C1" },
    ],
    contact: {
      text: "Je recherche un stage en développement logiciel pour le semestre de printemps 2027. Le plus rapide pour me joindre est l'e-mail.",
      email: "E-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      status: "Disponible pour un stage au printemps 2027",
      formLabel: "Message",
      formTitle: "Envoyez-moi un message",
      name: "Nom",
      namePh: "Votre nom",
      yourEmail: "E-mail",
      emailPh: "vous@entreprise.com",
      subject: "Objet",
      subjectPh: "Proposition de stage",
      message: "Message",
      messagePh: "Bonjour Mohamed, j'aimerais vous parler de…",
      send: "Envoyer le message",
      sendNote: "Ouvre votre messagerie avec le message prêt à être envoyé.",
      sent: "Votre messagerie devrait s'ouvrir. Sinon, écrivez-moi directement à l'adresse ci-contre.",
      channelsLabel: "Canaux",
      channelsTitle: "Retrouvez-moi ici",
      linkedinSub: "Réseau professionnel",
      location: "Localisation",
      locationSub: "Konya, Turquie · GMT+3",
      cv: "CV",
      cvSub: "Télécharger le PDF · 1 page",
      copy: "Copier",
      copied: "Copié",
    },
    ui: {
      viewProject: "Voir le projet",
      allProjects: "Tous les projets",
      backToProjects: "Tous les projets",
      nextProject: "Projet suivant",
      menu: "Menu",
      close: "Fermer",
      moreAbout: "En savoir plus",
      workIntro: "Quatre projets issus de mes cours et de mon stage, chacun avec les chiffres et les plans qui l'accompagnent.",
      toTop: "Retour en haut",
      home: "Accueil",
      letsTalk: "Me contacter",
    },
    footer: "Mohamed Abuzaid · Konya, 2026",
  },
};
