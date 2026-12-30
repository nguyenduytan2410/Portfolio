export type Language = "en" | "vi";

export type ProjectCategory = "web" | "android" | "research";

export interface ProjectImage {
  src: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  client: string;
  period: string;
  teamSize?: string;
  description: string;
  highlights: string[];
  tags: string[];
  image?: string;
  images?: ProjectImage[];
  liveUrl?: string;
  githubUrl?: string;
  isPrivateResearch?: boolean;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  subtitle: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  major: string;
  period: string;
  yearRange: string;
  gpa?: string;
  details: string[];
}

export interface Certification {
  year: string;
  title: string;
  issuer: string;
}

export interface PortfolioUI {
  navbar: {
    links: {
      about: string;
      skills: string;
      projects: string;
      experience: string;
      contact: string;
    };
    downloadCv: string;
    cvFrontend: string;
    cvAndroid: string;
    cvFrontendShort: string;
    cvAndroidShort: string;
    contact: string;
    toggleMenuLabel: string;
  };
  hero: {
    openToWork: string;
    openToWorkTitle: string;
    exploreProjects: string;
    cvFrontend: string;
    cvAndroid: string;
    contact: string;
  };
  about: {
    badge: string;
    heading: string;
    subtitle: string;
    introLabel: string;
    introTitle: string;
    webPill: string;
    androidPill: string;
    currentLabel: string;
    currentPeriod: string;
    currentRoles: { role: string; stack: string }[];
    locationLabel: string;
    educationLabel: string;
    majorLabel: string;
    periodLabel: string;
    gpaLabel: string;
    focusTitle: string;
    focusSubtitle: string;
  };
  skills: {
    badge: string;
    heading: string;
    subtitle: string;
  };
  projects: {
    badge: string;
    heading: string;
    subtitle: string;
    categories: {
      all: string;
      web: string;
      android: string;
      research: string;
    };
    liveDemo: string;
    viewGithub: string;
    privateResearchBadge: string;
    viewGallery: string;
    prevImage: string;
    nextImage: string;
    closePreview: string;
  };
  experience: {
    badge: string;
    heading: string;
    subtitle: string;
    workTitle: string;
    educationTitle: string;
    certificationsTitle: string;
  };
  contact: {
    badge: string;
    heading: string;
    subtitle: string;
    directInfoTitle: string;
    directInfoSubtitle: string;
    emailLabel: string;
    copy: string;
    copied: string;
    phoneLabel: string;
    locationLabel: string;
    formTitle: string;
    successTitle: string;
    successMessagePrefix: string;
    successMessageSuffix: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendButton: string;
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export interface PortfolioContent {
  personal: {
    name: string;
    title: string;
    tagline: string;
    about: string;
    location: string;
    workLocation: string;
    shortLocation: string;
    email: string;
    phone: string;
    github: string;
    githubUsername: string;
    linkedin: string;
    cvUrl: string;
    cvFrontendUrl: string;
    cvAndroidUrl: string;
    availableForHire: boolean;
    avatar: string;
    currentCompany: string;
  };
  ui: PortfolioUI;
  stats: { label: string; value: string }[];
  skillCategories: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
}

const sharedPersonal = {
  email: "duytannguyen183@gmail.com",
  phone: "0789833428",
  github: "https://github.com/nguyenduytan2410",
  githubUsername: "nguyenduytan2410",
  linkedin: "https://www.linkedin.com/in/nguyenduytan2410",
  cvUrl: "/CV_NGUYEN_DUY_TAN_Front_End_Developer_EN.pdf",
  cvFrontendUrl: "/CV_NGUYEN_DUY_TAN_Front_End_Developer_EN.pdf",
  cvAndroidUrl: "/CV_Nguyen_Duy_Tan_Android_Developer.pdf",
  availableForHire: true,
  avatar: "https://avatars.githubusercontent.com/u/101681193?v=4",
  currentCompany: "Viettas Saigon JSC",
};

export const portfolioContent: Record<Language, PortfolioContent> = {
  en: {
    personal: {
      ...sharedPersonal,
      name: "Nguyen Duy Tan",
      title: "Frontend (React/TypeScript) & Android (Java) Developer",
      tagline:
        "Building high-performance enterprise web applications with React & TypeScript and smooth native Android apps in Java focused on user experience.",
      about:
        "Over 2 years of experience developing enterprise web systems with React & TypeScript and native Android mobile applications in Java. Specialized in SPA architecture, modern state management (Zustand, Redux, React Query), Android MVVM/Repository architecture, offline-first storage (Room DB), and RESTful API integration.",
      location: "Binh Tien Ward, District 6, Ho Chi Minh City",
      workLocation: "Binh Loi Trung Ward, Binh Thanh, Ho Chi Minh City",
      shortLocation: "Ho Chi Minh City",
    },
    ui: {
      navbar: {
        links: {
          about: "Overview",
          skills: "Skills",
          projects: "Projects",
          experience: "Experience",
          contact: "Contact",
        },
        downloadCv: "Download CV",
        cvFrontend: "Frontend CV (PDF)",
        cvAndroid: "Android CV (PDF)",
        cvFrontendShort: "Frontend CV",
        cvAndroidShort: "Android CV",
        contact: "Contact",
        toggleMenuLabel: "Toggle Menu",
      },
      hero: {
        openToWork: "Open to work",
        openToWorkTitle: "Open to new opportunities",
        exploreProjects: "Explore Projects",
        cvFrontend: "Frontend CV",
        cvAndroid: "Android CV",
        contact: "Contact",
      },
      about: {
        badge: "Bento Overview",
        heading: "Overview & Core Strengths",
        subtitle:
          "Specialized in enterprise Frontend web interfaces (React & TypeScript) and native Android mobile applications (Java).",
        introLabel: "About Me",
        introTitle: "Building enterprise-grade Web & Mobile products",
        webPill: "SPA & Enterprise Web",
        androidPill: "Android Native (Java • MVVM)",
        currentLabel: "Current Role",
        currentPeriod: "11/2023 – Present",
        currentRoles: [
          { role: "Frontend Developer", stack: "React / TypeScript" },
          { role: "Android Developer", stack: "Java" },
        ],
        locationLabel: "Work Location",
        educationLabel: "Education",
        majorLabel: "Major",
        periodLabel: "Period",
        gpaLabel: "GPA",
        focusTitle: "Engineering Focus & System Architecture",
        focusSubtitle:
          "Render performance optimization, Clean Code, offline-first Android (Room DB) & large-scale RESTful API integration.",
      },
      skills: {
        badge: "Tech Stack",
        heading: "Skills & Technologies",
        subtitle:
          "The core technology ecosystem I use daily to build production Web and Android applications.",
      },
      projects: {
        badge: "Featured Work",
        heading: "Production Projects & Research",
        subtitle:
          "Enterprise web platforms, production Android apps, postgraduate robotics research (SLAM), and AI projects.",
        categories: {
          all: "All",
          web: "Enterprise Web",
          android: "Android Mobile",
          research: "Research & AI",
        },
        liveDemo: "Live Demo",
        viewGithub: "View on GitHub",
        privateResearchBadge: "Private Repo • Unpublished Research",
        viewGallery: "View gallery",
        prevImage: "Previous image",
        nextImage: "Next image",
        closePreview: "Close preview",
      },
      experience: {
        badge: "Career & Education",
        heading: "Experience & Education",
        subtitle:
          "Hands-on enterprise software engineering experience paired with a strong academic foundation.",
        workTitle: "Work Experience",
        educationTitle: "Education",
        certificationsTitle: "Certifications",
      },
      contact: {
        badge: "Get in touch",
        heading: "Connect & Collaborate",
        subtitle:
          "Open to discussing Frontend (React/TS), Android (Java) opportunities, or freelance collaborations.",
        directInfoTitle: "Direct Contact Information",
        directInfoSubtitle:
          "Feel free to copy my email, give me a call, or reach out via LinkedIn and GitHub.",
        emailLabel: "Email",
        copy: "Copy",
        copied: "Copied",
        phoneLabel: "Phone",
        locationLabel: "Address",
        formTitle: "Send a Quick Message",
        successTitle: "Message Received!",
        successMessagePrefix: "Thank you for reaching out to",
        successMessageSuffix: "I will get back to you as soon as possible.",
        sendAnother: "Send another message",
        nameLabel: "Full Name",
        namePlaceholder: "John Doe",
        emailInputLabel: "Your Email",
        emailPlaceholder: "you@company.com",
        messageLabel: "Message",
        messagePlaceholder: "Let's discuss a project or opportunity...",
        sending: "Sending...",
        sendButton: "Send Message",
      },
      footer: {
        copyright: "All rights reserved. Built with Next.js & Tailwind CSS.",
        backToTop: "Back to top",
      },
    },
    stats: [
      { label: "Enterprise Experience", value: "2+ Years" },
      { label: "Enterprise & Research Projects", value: "9+" },
      { label: "React/TS & Android (Java)", value: "Web & Mobile" },
      { label: "English Proficiency (Level 3/6)", value: "VSTEP B1" },
    ],
    skillCategories: [
      {
        category: "Frontend Web (React / TypeScript)",
        subtitle: "SPA, State Management & UI Libraries",
        skills: [
          "React.js",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5 / CSS3",
          "Tailwind CSS",
          "Ant Design",
          "Material UI",
          "Bootstrap 5",
          "Zustand",
          "Redux",
          "React Query",
          "Vite",
          "RESTful API",
        ],
      },
      {
        category: "Android Mobile (Java)",
        subtitle: "Native Android (Java), MVVM & Offline-first",
        skills: [
          "Java (Android)",
          "Android SDK",
          "Android Studio",
          "MVVM & Repository Pattern",
          "LiveData",
          "Room Database (SQLite)",
          "Retrofit 2 / OkHttp",
          "CameraX & Barcode Scanning SDK",
          "ML Kit OCR",
          "MPAndroidChart",
          "WorkManager",
          "Firebase Cloud Messaging (FCM)",
        ],
      },
      {
        category: "Database & Additional Knowledge",
        subtitle: "Databases, AI & Self-studied Technologies",
        skills: [
          "SQLite (Room)",
          "SQL Server",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Kotlin (Self-studied / Basic)",
          "Python (Deep Learning)",
          "Embedded IoT (Arduino)",
        ],
      },
      {
        category: "Tools & Workflow",
        subtitle: "Version Control, Design & AI Workflow",
        skills: [
          "Git",
          "GitHub",
          "GitLab",
          "Figma",
          "Visily",
          "Gemini / ChatGPT / Claude",
        ],
      },
    ],
    projects: [
      {
        id: "hrpm",
        title: "HRPM – Human Resource Management Website",
        category: "web",
        client: "Viettas Saigon JSC",
        period: "05/2024 – Present",
        teamSize: "4 members",
        description:
          "Enterprise human resource management system supporting real-time attendance tracking from timekeeping devices, leave management, shift scheduling, and report exporting.",
        highlights: [
          "Built UI using ReactJS and integrated C# APIs to display HR data and reports",
          "Implemented real-time attendance tracking, leave management, and shift assignment by department & employee",
          "Developed advanced filtering, searching, classification, and Excel/PDF report exporting",
        ],
        tags: ["ReactJS", "Ant Design", "TailwindCSS", "Zustand", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "isale",
        title: "iSale – Sales & Revenue Management Website",
        category: "web",
        client: "Partner companies of Viettas Saigon JSC",
        period: "12/2023 – Present",
        teamSize: "3 members",
        description:
          "Web-based sales and revenue management platform that tracks products, sales counters, and business performance in real time through interactive analytics.",
        highlights: [
          "Built responsive UI using TypeScript (ReactJS), Ant Design, and TailwindCSS",
          "Integrated C# APIs to track product lists, counter revenue, and interactive statistical charts",
          "Implemented multi-criteria search/filtering and Excel & PDF report exporting",
        ],
        tags: ["TypeScript", "ReactJS", "Ant Design", "TailwindCSS", "Zustand", "Redux", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "food-ordering",
        title: "Food Ordering Website (Tan Hue Vien)",
        category: "web",
        client: "Tan Hue Vien Company",
        period: "12/2024 – 05/2025",
        teamSize: "3 members",
        description:
          "Fast-food ordering and cashier web system supporting invoice management, revenue tracking, and automated shift-closing workflows.",
        highlights: [
          "Built UI with TypeScript (ReactJS) and integrated C# APIs to process orders, payments, and invoices",
          "Supported cash, bank transfer, and QR code payment scanning",
          "Implemented fast invoice exporting, revenue tracking, and end-of-shift reconciliation",
        ],
        tags: ["TypeScript", "ReactJS", "Ant Design", "TailwindCSS", "Zustand", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "isalesta",
        title: "VTS_ThongKe_iSale (iSALESTA) – Android Sales Statistics",
        category: "android",
        client: "Partner companies of Viettas Saigon JSC",
        period: "07/2024 – Present",
        teamSize: "2 members",
        description:
          "Real-time Android sales statistics and revenue tracking application within the iSale ecosystem for smartphones and tablets.",
        highlights: [
          "Developed responsive Android UIs for both smartphones and tablets in Java",
          "Integrated RESTful C#/.NET APIs to fetch and display real-time revenue and product analytics",
          "Implemented interactive statistical charts and KPI dashboards using MPAndroidChart",
        ],
        tags: ["Java", "Android Studio", "MVVM", "Retrofit 2", "OkHttp", "MPAndroidChart", "RESTful API", "JSON"],
        featured: true,
      },
      {
        id: "vts-staff",
        title: "VTS-Staff-Android – Enterprise Staff Management",
        category: "android",
        client: "Viettas Saigon JSC",
        period: "08/2026 – Present",
        teamSize: "2 members",
        description:
          "Enterprise Android application for employee attendance tracking, shift monitoring, document scanning (OCR), and internal HR requests.",
        highlights: [
          "Developed core Android screens and business logic in Java following MVVM & LiveData architecture",
          "Integrated ML Kit OCR for image-to-text recognition and RESTful APIs for attendance, shifts, and approvals",
          "Configured WorkManager and Firebase Cloud Messaging (FCM) for background sync and schedule alerts",
        ],
        tags: ["Java", "Android Studio", "MVVM", "LiveData", "Retrofit 2", "WorkManager", "FCM", "ML Kit OCR", "RESTful API"],
        featured: true,
      },
      {
        id: "thv-ksnb",
        title: "THV_KSNB_Android – Internal Auditing & Quality Control",
        category: "android",
        client: "Tan Hue Vien Company",
        period: "01/2026 – Present",
        teamSize: "3 members",
        description:
          "Internal auditing and quality control Android application supporting on-site inspection operations at Tan Hue Vien.",
        highlights: [
          "Built offline-first local caching with Room Database for uninterrupted on-site auditing under unstable networks",
          "Implemented reliable API synchronization with central enterprise servers via Retrofit 2 / OkHttp",
          "Developed structured quality control forms, validation logic, and status tracking in Java",
        ],
        tags: ["Java", "Android Studio", "MVVM", "Room Database", "Retrofit 2", "OkHttp", "RESTful API"],
        featured: true,
      },
      {
        id: "vts-barcode-myt",
        title: "VTS_Barcode_MYT – Inventory Barcode Scanning & Analytics",
        category: "android",
        client: "Partner enterprise of Viettas Saigon JSC (MYT)",
        period: "05/2025 – Present",
        teamSize: "3 members",
        description:
          "High-speed barcode/QR scanning mobile app for warehouse inventory auditing, batch goods tracking, and real-time business KPI analytics.",
        highlights: [
          "Integrated CameraX and Barcode Scanning SDK for accurate, low-latency barcode/QR scanning",
          "Connected scanned data to RESTful APIs for live item lookup, inventory verification, and batch tracking",
          "Built mobile analytics dashboards and interactive visual reports in Java using MPAndroidChart",
        ],
        tags: ["Java", "Android Studio", "MVVM", "CameraX", "Barcode Scanning SDK", "MPAndroidChart", "Retrofit 2", "RESTful API"],
        featured: true,
      },
      {
        id: "mecanum-slam-research",
        title: "Autonomous Mecanum Rover – 2D LiDAR SLAM & Path Planning",
        category: "research",
        client: "Postgraduate Research (UIT – VNU-HCM)",
        period: "2025 – Present",
        description:
          "Postgraduate research project combining online 2D LiDAR SLAM, path planning simulation, and real-world Sim-to-Real deployment on a 4-wheel omnidirectional Mecanum rover (unpublished paper — source code kept private).",
        highlights: [
          "Simulation: Built an online 2D Occupancy Grid SLAM and autonomous navigation pipeline integrating Two-Way Hybrid A*, Deep Reinforcement Learning (DQN), and physics kinematics simulation",
          "Real-world Hardware (Sim-to-Real): Deployed real-time control on a 4-wheel Mecanum rover using ESP32-S3, ESP-NOW wireless bridge, RPLiDAR, MPU6050 IMU, and closed-loop PID motor control",
          "Implemented real-time indoor map building, obstacle avoidance, and kinematic velocity smoothing for physical deployment",
        ],
        tags: [
          "Python",
          "PyTorch (DRL)",
          "2D LiDAR SLAM",
          "Hybrid A*",
          "MATLAB / Simulink",
          "ESP32-S3",
          "ESP-NOW",
          "Arduino C++",
          "MPU6050 IMU",
          "PID Control",
        ],
        images: [
          {
            src: "/projects/mecanum_robot_3d_layout.png",
            caption: "Mecanum 4-Wheel Rover – 3D Hardware Layout",
          },
        ],
        isPrivateResearch: true,
        featured: true,
      },
      {
        id: "stt-whisper",
        title: "STT_WhisperASR – Speech to Text",
        category: "research",
        client: "Open Source / Personal",
        period: "2025",
        description:
          "Audio transcription application that converts audio files into accurate text using the Whisper ASR model.",
        highlights: [
          "Built an audio preprocessing and speech-to-text transcription pipeline in Python",
          "Published as open-source on GitHub under the MIT License",
        ],
        tags: ["Python", "Whisper ASR", "Deep Learning"],
        githubUrl: "https://github.com/nguyenduytan2410/STT_WhisperASR",
        featured: false,
      },
    ],
    experiences: [
      {
        id: "viettas",
        role: "Frontend (React/TS) & Android (Java) Developer",
        company: "Viettas Saigon JSC",
        period: "11/2023 – Present",
        description:
          "Develop, maintain, and optimize enterprise web platforms (React/TypeScript) and native Android applications (Java) for internal operations and partner enterprises.",
        highlights: [
          "Engineered and maintained enterprise web applications using ReactJS, TypeScript, Ant Design, TailwindCSS, Zustand, and React Query (HRPM, iSale, Tan Hue Vien Food Ordering).",
          "Built production native Android applications in Java using MVVM & Repository Pattern for attendance (VTS-Staff), internal auditing (THV_KSNB), warehouse barcode scanning (VTS_Barcode_MYT), and sales analytics (iSalesta).",
          "Implemented offline-first storage with Room Database, C#/.NET RESTful API sync via Retrofit 2/OkHttp, and integrated CameraX, Barcode SDK, ML Kit OCR, MPAndroidChart, WorkManager, and FCM.",
        ],
        technologies: [
          "ReactJS",
          "TypeScript",
          "Ant Design",
          "TailwindCSS",
          "Zustand",
          "React Query",
          "Android (Java)",
          "MVVM",
          "Room DB",
          "Retrofit 2",
        ],
      },
      {
        id: "hpt",
        role: "Intern Frontend Developer",
        company: "HPT Corporation",
        period: "05/2023 – 10/2023",
        description:
          "Frontend internship focused on UI prototyping and internal security testing tools.",
        highlights: [
          "Designed website interfaces using Visily.",
          "Participated in building a vulnerability management and reporting website for the Testing department.",
        ],
        technologies: ["HTML/CSS", "JavaScript", "ReactJS", "Visily"],
      },
    ],
    education: [
      {
        id: "uit",
        school: "University of Information Technology – VNU-HCM (UIT)",
        degree: "Postgraduate Studies",
        major: "Information Technology",
        period: "12/2024 – Present",
        yearRange: "2024 – Present (Expected 2027)",
        details: ["Pursuing Postgraduate Studies in Information Technology (Expected 2027)."],
      },
      {
        id: "hutech",
        school: "Ho Chi Minh City University of Technology (HUTECH)",
        degree: "Bachelor of Information Technology",
        major: "Software Engineering",
        period: "2019 – 2023",
        yearRange: "2019 – 2023",
        gpa: "3.05 / 4.0",
        details: ["Graduation classification: Good"],
      },
    ],
    certifications: [
      {
        year: "2024",
        title: "VSTEP B1 – English Proficiency (Level 3/6)",
        issuer: "University of Social Sciences and Humanities – VNU-HCM",
      },
      {
        year: "2024",
        title: "Front-end Foundation",
        issuer: "VTI Academy",
      },
      {
        year: "2023",
        title: "Communication and Teamwork Skills",
        issuer: "HUTECH University",
      },
    ],
  },
  vi: {
    personal: {
      ...sharedPersonal,
      name: "Nguyễn Duy Tân",
      title: "Frontend (React/TypeScript) & Android (Java) Developer",
      tagline:
        "Xây dựng hệ thống Web doanh nghiệp hiệu năng cao với React & TypeScript và phát triển ứng dụng Android Native (Java) mượt mà, tối ưu trải nghiệm người dùng.",
      about:
        "Hơn 2 năm kinh nghiệm phát triển các hệ thống Web doanh nghiệp (Enterprise) bằng React & TypeScript và ứng dụng di động Android Native bằng Java. Chuyên sâu về kiến trúc SPA, quản lý state (Zustand, Redux, React Query), mô hình MVVM/Repository trên Android, lưu trữ offline-first (Room DB) và tích hợp RESTful API.",
      location: "Quận 6 (Bình Tiên), TP. Hồ Chí Minh",
      workLocation: "Phường Bình Lợi Trung, Bình Thạnh, TP.HCM",
      shortLocation: "TP. Hồ Chí Minh",
    },
    ui: {
      navbar: {
        links: {
          about: "Tổng quan",
          skills: "Kỹ năng",
          projects: "Dự án",
          experience: "Kinh nghiệm",
          contact: "Liên hệ",
        },
        downloadCv: "Tải CV",
        cvFrontend: "CV Frontend (PDF)",
        cvAndroid: "CV Android (PDF)",
        cvFrontendShort: "CV Frontend",
        cvAndroidShort: "CV Android",
        contact: "Liên hệ",
        toggleMenuLabel: "Mở menu điều hướng",
      },
      hero: {
        openToWork: "Sẵn sàng nhận việc",
        openToWorkTitle: "Sẵn sàng cho các cơ hội mới",
        exploreProjects: "Khám phá dự án",
        cvFrontend: "CV Frontend",
        cvAndroid: "CV Android",
        contact: "Liên hệ",
      },
      about: {
        badge: "Bento Overview",
        heading: "Tổng quan & Thế mạnh",
        subtitle:
          "Chuyên sâu về phát triển giao diện Web doanh nghiệp (React & TypeScript) và ứng dụng di động Android Native (Java).",
        introLabel: "Giới thiệu",
        introTitle: "Xây dựng sản phẩm Web & Mobile chuẩn doanh nghiệp",
        webPill: "SPA & Enterprise Web",
        androidPill: "Android Native (Java • MVVM)",
        currentLabel: "Hiện tại",
        currentPeriod: "11/2023 – Hiện tại",
        currentRoles: [
          { role: "Frontend Developer", stack: "React / TypeScript" },
          { role: "Android Developer", stack: "Java" },
        ],
        locationLabel: "Nơi làm việc",
        educationLabel: "Học vấn",
        majorLabel: "Chuyên ngành",
        periodLabel: "Thời gian",
        gpaLabel: "GPA",
        focusTitle: "Trọng tâm kỹ thuật & Kiến trúc hệ thống",
        focusSubtitle:
          "Tối ưu hiệu năng render, Clean Code, Offline-first Android (Room DB) & tích hợp RESTful API quy mô lớn.",
      },
      skills: {
        badge: "Tech Stack",
        heading: "Kỹ năng & Công nghệ",
        subtitle:
          "Hệ sinh thái công nghệ tôi sử dụng hàng ngày để xây dựng các sản phẩm Web và Mobile thực tế.",
      },
      projects: {
        badge: "Featured Work",
        heading: "Dự án thực tế & Nghiên cứu",
        subtitle:
          "Các hệ thống quản trị doanh nghiệp (Enterprise), ứng dụng Android thực tế, nghiên cứu robot tự hành (SLAM) và AI.",
        categories: {
          all: "Tất cả",
          web: "Enterprise Web",
          android: "Android Mobile",
          research: "Nghiên cứu & AI",
        },
        liveDemo: "Live Demo",
        viewGithub: "Xem trên GitHub",
        privateResearchBadge: "Mã nguồn riêng tư • Nghiên cứu chưa công bố",
        viewGallery: "Xem hình ảnh",
        prevImage: "Ảnh trước",
        nextImage: "Ảnh tiếp theo",
        closePreview: "Đóng xem trước",
      },
      experience: {
        badge: "Career & Education",
        heading: "Kinh nghiệm & Học vấn",
        subtitle:
          "Quá trình làm việc thực tế tại doanh nghiệp kết hợp nền tảng học thuật vững chắc.",
        workTitle: "Kinh nghiệm làm việc",
        educationTitle: "Học vấn",
        certificationsTitle: "Chứng chỉ",
      },
      contact: {
        badge: "Get in touch",
        heading: "Kết nối & Hợp tác",
        subtitle:
          "Sẵn sàng trao đổi về cơ hội Frontend (React/TS), Android (Java) hoặc các dự án Freelance.",
        directInfoTitle: "Thông tin liên hệ trực tiếp",
        directInfoSubtitle:
          "Bạn có thể sao chép nhanh địa chỉ email, gọi điện hoặc nhắn tin qua LinkedIn / GitHub.",
        emailLabel: "Email",
        copy: "Chép",
        copied: "Đã chép",
        phoneLabel: "Điện thoại",
        locationLabel: "Địa chỉ",
        formTitle: "Gửi lời nhắn nhanh",
        successTitle: "Đã ghi nhận lời nhắn!",
        successMessagePrefix: "Cảm ơn bạn đã liên hệ với",
        successMessageSuffix: "Tôi sẽ phản hồi lại sớm nhất có thể.",
        sendAnother: "Gửi tin nhắn khác",
        nameLabel: "Họ và tên",
        namePlaceholder: "Nguyễn Văn A",
        emailInputLabel: "Email liên hệ",
        emailPlaceholder: "you@company.com",
        messageLabel: "Nội dung",
        messagePlaceholder: "Trao đổi về dự án hoặc cơ hội hợp tác...",
        sending: "Đang gửi...",
        sendButton: "Gửi tin nhắn",
      },
      footer: {
        copyright: "Bản quyền thuộc về tác giả. Xây dựng bằng Next.js & Tailwind CSS.",
        backToTop: "Về đầu trang",
      },
    },
    stats: [
      { label: "Kinh nghiệm thực chiến", value: "2+ Năm" },
      { label: "Dự án Thực tế & Nghiên cứu", value: "9+" },
      { label: "React/TS & Android (Java)", value: "Web & Mobile" },
      { label: "Chứng chỉ Tiếng Anh (Bậc 3/6)", value: "VSTEP B1" },
    ],
    skillCategories: [
      {
        category: "Frontend Web (React / TypeScript)",
        subtitle: "SPA, State Management & UI Libraries",
        skills: [
          "React.js",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5 / CSS3",
          "Tailwind CSS",
          "Ant Design",
          "Material UI",
          "Bootstrap 5",
          "Zustand",
          "Redux",
          "React Query",
          "Vite",
          "RESTful API",
        ],
      },
      {
        category: "Android Mobile (Java)",
        subtitle: "Native Android (Java), MVVM & Offline-first",
        skills: [
          "Java (Android)",
          "Android SDK",
          "Android Studio",
          "MVVM & Repository Pattern",
          "LiveData",
          "Room Database (SQLite)",
          "Retrofit 2 / OkHttp",
          "CameraX & Barcode Scanning SDK",
          "ML Kit OCR",
          "MPAndroidChart",
          "WorkManager",
          "Firebase Cloud Messaging (FCM)",
        ],
      },
      {
        category: "Database & Kiến thức mở rộng",
        subtitle: "Cơ sở dữ liệu, AI & Công nghệ tự tìm hiểu",
        skills: [
          "SQLite (Room)",
          "SQL Server",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
          "Kotlin (Tự học / Cơ bản)",
          "Python (Deep Learning)",
          "Embedded IoT (Arduino)",
        ],
      },
      {
        category: "Công cụ & Quy trình",
        subtitle: "Version Control, Design & AI Workflow",
        skills: [
          "Git",
          "GitHub",
          "GitLab",
          "Figma",
          "Visily",
          "Gemini / ChatGPT / Claude",
        ],
      },
    ],
    projects: [
      {
        id: "hrpm",
        title: "HRPM – Human Resource Management Website",
        category: "web",
        client: "Viettas Saigon JSC",
        period: "05/2024 – Hiện tại",
        teamSize: "4 thành viên",
        description:
          "Hệ thống quản lý nhân sự doanh nghiệp hỗ trợ theo dõi chấm công thời gian thực từ máy chấm công, quản lý nghỉ phép, phân ca làm việc và xuất báo cáo.",
        highlights: [
          "Xây dựng UI bằng ReactJS và tích hợp C# APIs hiển thị dữ liệu nhân sự và báo cáo",
          "Theo dõi chấm công thời gian thực, quản lý nghỉ phép và phân ca theo phòng ban & nhân viên",
          "Lọc, tìm kiếm, phân loại dữ liệu và xuất báo cáo sang định dạng Excel & PDF",
        ],
        tags: ["ReactJS", "Ant Design", "TailwindCSS", "Zustand", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "isale",
        title: "iSale – Sales & Revenue Management Website",
        category: "web",
        client: "Đối tác Viettas Saigon JSC",
        period: "12/2023 – Hiện tại",
        teamSize: "3 thành viên",
        description:
          "Nền tảng Web quản lý bán hàng và doanh thu theo thời gian thực, giúp theo dõi sản phẩm, quầy bán hàng và hiệu suất kinh doanh qua biểu đồ trực quan.",
        highlights: [
          "Phát triển giao diện bằng TypeScript (ReactJS) kết hợp Ant Design & TailwindCSS",
          "Tích hợp C# APIs phân tích doanh thu theo sản phẩm, quầy thu ngân với biểu đồ thống kê",
          "Tìm kiếm, lọc, phân tích dữ liệu nâng cao và xuất báo cáo Excel / PDF",
        ],
        tags: ["TypeScript", "ReactJS", "Ant Design", "TailwindCSS", "Zustand", "Redux", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "food-ordering",
        title: "Food Ordering Website (Tân Huê Viên)",
        category: "web",
        client: "Công ty Tân Huê Viên",
        period: "12/2024 – 05/2025",
        teamSize: "3 thành viên",
        description:
          "Hệ thống đặt món nhanh, quản lý hóa đơn, theo dõi doanh thu và quy trình chốt ca tự động cho chuỗi cửa hàng.",
        highlights: [
          "Xây dựng UI với TypeScript (ReactJS) và tích hợp C# APIs xử lý đơn hàng, thanh toán và hóa đơn",
          "Hỗ trợ thanh toán tiền mặt, chuyển khoản ngân hàng và quét mã QR Code",
          "Xuất hóa đơn nhanh, theo dõi doanh thu và đối soát chốt ca",
        ],
        tags: ["TypeScript", "ReactJS", "Ant Design", "TailwindCSS", "Zustand", "React Query", "C# / .NET", "SQL Server"],
        featured: true,
      },
      {
        id: "isalesta",
        title: "VTS_ThongKe_iSale (iSALESTA) – Android Sales Statistics",
        category: "android",
        client: "Đối tác Viettas Saigon JSC",
        period: "07/2024 – Hiện tại",
        teamSize: "2 thành viên",
        description:
          "Ứng dụng Android thống kê bán hàng và theo dõi doanh thu thời gian thực trong hệ sinh thái iSale cho điện thoại và máy tính bảng.",
        highlights: [
          "Phát triển giao diện Android responsive bằng Java tối ưu cho cả điện thoại và máy tính bảng",
          "Tích hợp RESTful C#/.NET APIs đồng bộ và hiển thị doanh thu, hiệu suất sản phẩm theo thời gian thực",
          "Trực quan hóa biểu đồ thống kê và KPI doanh thu bằng MPAndroidChart",
        ],
        tags: ["Java", "Android Studio", "MVVM", "Retrofit 2", "OkHttp", "MPAndroidChart", "RESTful API", "JSON"],
        featured: true,
      },
      {
        id: "vts-staff",
        title: "VTS-Staff-Android – Enterprise Staff Management",
        category: "android",
        client: "Viettas Saigon JSC",
        period: "08/2026 – Hiện tại",
        teamSize: "2 thành viên",
        description:
          "Ứng dụng Android doanh nghiệp hỗ trợ chấm công nhân viên, theo dõi ca làm việc, quét tài liệu OCR và quản lý đơn từ nội bộ.",
        highlights: [
          "Xây dựng màn hình và nghiệp vụ Android bằng Java theo kiến trúc MVVM & LiveData",
          "Tích hợp nhận diện văn bản từ hình ảnh với ML Kit OCR và RESTful API cho chấm công, ca làm việc, duyệt đơn",
          "Cấu hình WorkManager và Firebase Cloud Messaging (FCM) cho đồng bộ nền và thông báo lịch làm việc",
        ],
        tags: ["Java", "Android Studio", "MVVM", "LiveData", "Retrofit 2", "WorkManager", "FCM", "ML Kit OCR", "RESTful API"],
        featured: true,
      },
      {
        id: "thv-ksnb",
        title: "THV_KSNB_Android – Internal Auditing & Quality Control",
        category: "android",
        client: "Công ty Tân Huê Viên",
        period: "01/2026 – Hiện tại",
        teamSize: "3 thành viên",
        description:
          "Ứng dụng Android kiểm soát nội bộ và đánh giá chất lượng phục vụ công tác kiểm tra hiện trường tại Tân Huê Viên.",
        highlights: [
          "Xây dựng lưu trữ offline-first với Room Database cho kiểm tra hiện trường khi mạng không ổn định",
          "Đồng bộ dữ liệu kiểm tra từ máy lên máy chủ trung tâm qua Retrofit 2 / OkHttp",
          "Phát triển biểu mẫu kiểm soát chất lượng, kiểm tra hợp lệ dữ liệu và theo dõi trạng thái bằng Java",
        ],
        tags: ["Java", "Android Studio", "MVVM", "Room Database", "Retrofit 2", "OkHttp", "RESTful API"],
        featured: true,
      },
      {
        id: "vts-barcode-myt",
        title: "VTS_Barcode_MYT – Inventory Barcode Scanning & Analytics",
        category: "android",
        client: "Đối tác Viettas Saigon JSC (MYT)",
        period: "05/2025 – Hiện tại",
        teamSize: "3 thành viên",
        description:
          "Ứng dụng quét mã vạch/QR tốc độ cao phục vụ kiểm kê kho hàng, theo dõi lô hàng và báo cáo KPI kinh doanh theo thời gian thực.",
        highlights: [
          "Tích hợp CameraX & Barcode Scanning SDK quét mã vạch/QR độ trễ thấp cho nhập kho và kiểm kê",
          "Kết nối RESTful API tra cứu tồn kho, xác minh sản phẩm và theo dõi lô hàng theo thời gian thực",
          "Phát triển màn hình báo cáo doanh thu & biểu đồ tương tác bằng Java và MPAndroidChart",
        ],
        tags: ["Java", "Android Studio", "MVVM", "CameraX", "Barcode Scanning SDK", "MPAndroidChart", "Retrofit 2", "RESTful API"],
        featured: true,
      },
      {
        id: "mecanum-slam-research",
        title: "Xe Tự Hành Mecanum – 2D LiDAR SLAM & Dẫn Đường (Sim-to-Real)",
        category: "research",
        client: "Nghiên cứu Sau đại học (UIT – ĐHQG TP.HCM)",
        period: "2025 – Hiện tại",
        description:
          "Dự án nghiên cứu sau đại học kết hợp mô phỏng 2D LiDAR SLAM, hoạch định quỹ đạo và triển khai Sim-to-Real trên mô hình xe Mecanum 4 bánh đa hướng thực tế (đang thực hiện bài báo nghiên cứu — mã nguồn đặt chế độ Private).",
        highlights: [
          "Mô phỏng thuật toán: Xây dựng pipeline 2D Occupancy Grid SLAM trực tuyến kết hợp Two-Way Hybrid A*, Học tăng cường sâu (DQN) và mô phỏng động học",
          "Triển khai thực tế (Sim-to-Real): Điều khiển xe Mecanum 4 bánh thời gian thực bằng ESP32-S3, cầu nối không dây ESP-NOW, cảm biến RPLiDAR, IMU MPU6050 và điều khiển PID vòng kín",
          "Tích hợp tự dựng bản đồ không gian thực, né tránh vật cản và làm mượt vận tốc chuyển động đa hướng",
        ],
        tags: [
          "Python",
          "PyTorch (DRL)",
          "2D LiDAR SLAM",
          "Hybrid A*",
          "MATLAB / Simulink",
          "ESP32-S3",
          "ESP-NOW",
          "Arduino C++",
          "MPU6050 IMU",
          "PID Control",
        ],
        images: [
          {
            src: "/projects/mecanum_robot_3d_layout.png",
            caption: "Mô hình 3D phần cứng xe Mecanum 4 bánh",
          },
        ],
        isPrivateResearch: true,
        featured: true,
      },
      {
        id: "stt-whisper",
        title: "STT_WhisperASR – Speech to Text",
        category: "research",
        client: "Open Source / Cá nhân",
        period: "2025",
        description:
          "Ứng dụng chuyển đổi tệp âm thanh thành văn bản chính xác cao dựa trên mô hình nhận dạng giọng nói Whisper ASR.",
        highlights: [
          "Xây dựng pipeline xử lý âm thanh và trích xuất văn bản bằng Python",
          "Mã nguồn mở trên GitHub với giấy phép MIT",
        ],
        tags: ["Python", "Whisper ASR", "Deep Learning"],
        githubUrl: "https://github.com/nguyenduytan2410/STT_WhisperASR",
        featured: false,
      },
    ],
    experiences: [
      {
        id: "viettas",
        role: "Frontend (React/TS) & Android (Java) Developer",
        company: "Viettas Saigon JSC",
        period: "11/2023 – Hiện tại",
        description:
          "Phát triển, bảo trì và tối ưu các hệ thống Web doanh nghiệp (React/TypeScript) và ứng dụng di động Android Native (Java) cho nội bộ và đối tác.",
        highlights: [
          "Phát triển và tối ưu các nền tảng Web doanh nghiệp bằng ReactJS, TypeScript, Ant Design, TailwindCSS, Zustand và React Query (HRPM, iSale, Đặt món QR Tân Huê Viên).",
          "Xây dựng ứng dụng Android Native bằng Java theo kiến trúc MVVM & Repository Pattern cho chấm công (VTS-Staff), kiểm soát nội bộ (THV_KSNB), quét mã vạch kho (VTS_Barcode_MYT) và thống kê bán hàng (iSalesta).",
          "Triển khai lưu trữ offline-first với Room Database, đồng bộ RESTful C#/.NET APIs qua Retrofit 2/OkHttp, tích hợp CameraX, Barcode SDK, ML Kit OCR, MPAndroidChart, WorkManager và FCM.",
        ],
        technologies: [
          "ReactJS",
          "TypeScript",
          "Ant Design",
          "TailwindCSS",
          "Zustand",
          "React Query",
          "Android (Java)",
          "MVVM",
          "Room DB",
          "Retrofit 2",
        ],
      },
      {
        id: "hpt",
        role: "Intern Frontend Developer",
        company: "HPT Corporation",
        period: "05/2023 – 10/2023",
        description:
          "Thực tập phát triển giao diện web và công cụ hỗ trợ quy trình kiểm thử bảo mật.",
        highlights: [
          "Thiết kế giao diện website trực quan bằng công cụ Visily.",
          "Tham gia xây dựng website quản lý và báo cáo lỗ hổng bảo mật cho bộ phận Testing.",
        ],
        technologies: ["HTML/CSS", "JavaScript", "ReactJS", "Visily"],
      },
    ],
    education: [
      {
        id: "uit",
        school: "Trường Đại học Công nghệ Thông tin – ĐHQG TP.HCM (UIT)",
        degree: "Sau đại học",
        major: "Công nghệ Thông tin",
        period: "12/2024 – Hiện tại",
        yearRange: "2024 – Hiện tại (Dự kiến 2027)",
        details: ["Đang theo học chương trình Sau đại học chuyên ngành CNTT (Dự kiến tốt nghiệp 2027)."],
      },
      {
        id: "hutech",
        school: "Trường Đại học Công nghệ TP.HCM (HUTECH)",
        degree: "Cử nhân Công nghệ Thông tin",
        major: "Kỹ thuật Phần mềm (Software Engineering)",
        period: "2019 – 2023",
        yearRange: "2019 – 2023",
        gpa: "3.05 / 4.0",
        details: ["Tốt nghiệp loại Khá"],
      },
    ],
    certifications: [
      {
        year: "2024",
        title: "VSTEP B1 – Trình độ Tiếng Anh bậc 3/6",
        issuer: "ĐH Khoa học Xã hội & Nhân văn – ĐHQG TP.HCM",
      },
      {
        year: "2024",
        title: "Front-end Foundation",
        issuer: "VTI Academy",
      },
      {
        year: "2023",
        title: "Communication and Teamwork Skills",
        issuer: "HUTECH University",
      },
    ],
  },
};

export const portfolioData = portfolioContent.en;
