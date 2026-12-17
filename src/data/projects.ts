import type { LangCode } from "./translations";

export interface ProjectDetail {
  id: string;
  category: "software" | "hardware";
  featured?: boolean;
  accent: "indigo" | "cyan" | "purple" | "emerald";
  tags: string[];
  titleKey: string;
  descKey: string;
  catKey: string;
  highlights: Record<LangCode, string[]>;
}

export const projectsData: ProjectDetail[] = [
  {
    id: "appointment-system",
    category: "software",
    featured: true,
    accent: "indigo",
    tags: ["TypeScript", "Next.js", "Express.js", "PostgreSQL", "Stripe", "JWT"],
    titleKey: "proj4_title",
    descKey: "proj4_desc",
    catKey: "proj4_subtitle",
    highlights: {
      EN: [
        "Two-phase full-stack architecture with Next.js frontend and Express.js + PostgreSQL backend",
        "Secure JWT authentication with role-based access control for clients and administrators",
        "Stripe payment integration supporting partial down-payments and automated checkout flows",
        "Real-time two-way Google Calendar synchronization for slot availability",
        "Automated PDF invoice generation via PDFKit and multi-channel notifications (Twilio SMS & Nodemailer)",
      ],
      AR: [
        "بنية متكاملة على مرحلتين باستخدام Next.js للواجهة الأمامية و Express.js مع PostgreSQL للخادم",
        "مصادقة آمنة باستخدام JWT مع صلاحيات متعددة للمستخدمين والإدارة",
        "تكامل مع بوابة الدفع Stripe لدعم نظام الدفعة المقدمة وعمليات الدفع الآمنة",
        "مزامنة فورية مع تقويم جوجل لضبط المواعيد المتاحة تلقائياً",
        "إنشاء فواتير PDF تلقائياً عبر PDFKit وإرسال إشعارات SMS والبريد الإلكتروني عبر Twilio و Nodemailer",
      ],
      TR: [
        "Next.js ön yüzü ve Express.js + PostgreSQL arka ucu ile iki aşamalı full-stack mimari",
        "Müşteriler ve yöneticiler için rol tabanlı erişim kontrollü güvenli JWT kimlik doğrulama",
        "Kısmi ön ödeme ve otomatik ödeme akışlarını destekleyen Stripe entegrasyonu",
        "Uygun saat dilimleri için gerçek zamanlı Google Takvim senkronizasyonu",
        "PDFKit ile otomatik fatura oluşturma ve Twilio SMS / Nodemailer bildirimleri",
      ],
      FR: [
        "Architecture full-stack en deux phases avec Next.js et Express.js + PostgreSQL",
        "Authentification JWT sécurisée avec contrôle d'accès basé sur les rôles",
        "Intégration Stripe prenant en charge les acomptes et les paiements automatisés",
        "Synchronisation bidirectionnelle avec Google Calendar en temps réel",
        "Facturation PDF automatisée via PDFKit et notifications Twilio SMS / Nodemailer",
      ],
    },
  },
  {
    id: "smart-irrigation",
    category: "hardware",
    accent: "cyan",
    tags: ["Arduino", "IoT", "C++", "Sensors"],
    titleKey: "proj1_title",
    descKey: "proj1_desc",
    catKey: "proj1_cat",
    highlights: {
      EN: [
        "Continuous soil-moisture and ambient telemetry sampling via calibrated sensor arrays",
        "Threshold-driven relay actuation to prevent over-watering and reduce waste",
        "Modular C++ embedded firmware designed for low-power agricultural deployments",
      ],
      AR: [
        "قياس مستمر لرطوبة التربة والظروف المحيطة عبر مصفوفة مستشعرات معايرة",
        "تشغيل تلقائي للمضخات والصمامات بناءً على عتبات ذكية لتقليل هدر المياه",
        "برمجيات مدمجة بلغة C++ مصممة للعمل بكفاءة عالية واستهلاك منخفض للطاقة",
      ],
      TR: [
        "Kalibre edilmiş sensör dizileriyle sürekli toprak nemi ve ortam verisi ölçümü",
        "Aşırı sulamayı önlemek için eşik değerine dayalı akıllı röle kontrolü",
        "Düşük güç tüketimli tarımsal uygulamalar için modüler C++ gömülü yazılım",
      ],
      FR: [
        "Échantillonnage continu de l'humidité du sol via des capteurs calibrés",
        "Activation automatique par seuils pour éviter le gaspillage d'eau",
        "Micrologiciel C++ modulaire conçu pour les déploiements agricoles basse consommation",
      ],
    },
  },
  {
    id: "robotic-arm",
    category: "hardware",
    accent: "purple",
    tags: ["C++", "Robotics", "Kinematics", "PWM"],
    titleKey: "proj2_title",
    descKey: "proj2_desc",
    catKey: "proj2_cat",
    highlights: {
      EN: [
        "4 Degrees of Freedom (4-DOF) mechanical linkage with synchronized multi-axis servo control",
        "Inverse kinematics calculations for smooth end-effector positioning",
        "Interpolated PWM motion profiling to eliminate mechanical jitter",
      ],
      AR: [
        "هيكل ميكانيكي بـ 4 درجات حرية مع تحكم متزامن لعدة محركات سيرفو",
        "حسابات النمذجة الحركية العكسية لتحديد موقع الذراع بدقة عالية",
        "تنعيم إشارات PWM لمنع الاهتزازات الميكانيكية أثناء الحركة",
      ],
      TR: [
        "Senkronize çok eksenli servo kontrollü 4 Serbestlik Dereceli (4-DOF) mekanik yapı",
        "Hassas uç işlevci konumlandırması için ters kinematik hesaplamaları",
        "Mekanik titreşimi ortadan kaldıran yumuşatılmış PWM hareket profili",
      ],
      FR: [
        "Bras mécanique à 4 degrés de liberté avec contrôle servo multi-axes synchronisé",
        "Calculs de cinématique inverse pour un positionnement précis",
        "Profilage de mouvement PWM lissé pour éliminer les vibrations mécaniques",
      ],
    },
  },
  {
    id: "energy-tracker",
    category: "hardware",
    accent: "emerald",
    tags: ["Hardware", "Solar", "Control Loop", "Energy"],
    titleKey: "proj3_title",
    descKey: "proj3_desc",
    catKey: "proj3_cat",
    highlights: {
      EN: [
        "Dual-axis azimuth and elevation tracking aligned dynamically toward peak irradiance",
        "Differential LDR light-sensor bridge with hysteresis filtering to avoid cloudy oscillation",
        "Measured 25% improvement in daily energy yield compared to fixed-tilt panels",
      ],
      AR: [
        "تتبع ثنائي المحور (أفقي وعمودي) لتوجيه الألواح نحو أعلى شدة إشعاع شمسي",
        "دائرة مقارنة لمستشعرات الضوء LDR مع ترشيح ذكي لتجنب التذبذب",
        "زيادة مقاسة بنسبة 25% في كفاءة حصاد الطاقة مقارنة بالألواح الثابتة",
      ],
      TR: [
        "Maksimum güneş ışınımına göre dinamik olarak hizalanan çift eksenli takip",
        "Bulutlu havalarda salınımı önleyen histerezis filtreli diferansiyel LDR sensör köprüsü",
        "Sabit panellere kıyasla günlük enerji veriminde %25 artış",
      ],
      FR: [
        "Suivi solaire à double axe (azimut et élévation) vers l'irradiance maximale",
        "Pont de capteurs LDR différentiels avec filtrage à hystérésis",
        "Amélioration mesurée de 25% du rendement énergétique par rapport aux panneaux fixes",
      ],
    },
  },
];
