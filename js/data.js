/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION
 * ============================================================================
 * Update this single file to customize your bio, portrait photo, projects,
 * live demo links, skills, education, certifications, and contact info.
 */

window.PORTFOLIO_DATA = {
  profile: {
    monogram: "JM",
    navAvatar: "assets/img/avatar.png",
    fullName: "Jay Mike Palang",
    marqueeName: "JAY MIKE PALANG",
    roleLabel: "ASPIRING FULL-STACK DEVELOPER",
    yearBadge: "2026",
    availability: "Open for OJT / Internship",
    location: "Talisay City, Cebu",
    headline: "Learn deeply. Build cleanly. Grow with every project.",
    shortIntro:
      "4th-year BS Information Technology student at Cebu Technological University with hands-on experience in web and mobile development, relational databases, and technical troubleshooting — currently seeking an OJT opportunity to learn, contribute, and grow.",
    aboutHeading: "An IT student who learns by building — and grows with every project.",
    aboutParagraphs: [
      "Hi, I'm Jay Mike Palang from Talisay City, Cebu — a fourth-year BS Information Technology student at Cebu Technological University – Main Campus. I enjoy creating practical web and mobile applications and finding ways to turn ideas into useful and meaningful solutions. I'm also curious about how technology works and how it can make everyday tasks easier.",
      "Most of my growth has come from hands-on academic and personal projects. Throughout college, I've gradually improved my approach to development, learning to build more organized applications, solve problems, and work with others to bring ideas to life. These experiences have helped me grow not only in technical knowledge but also in understanding the importance of patience, collaboration, and continuous improvement.",
      "I don't claim to know everything yet, and that's what keeps me motivated. I'm always open to learning new things, exploring different technologies, and improving my skills. I believe that every project and experience is an opportunity to grow, and I look forward to becoming a better developer while contributing positively to the people I work with."
    ],
    highlights: [
      { label: "Education", value: "4th-Year BSIT · CTU – Main Campus" },
      { label: "Location", value: "Talisay City, Cebu, Philippines" },
      { label: "Certification", value: "TESDA Computer Systems Servicing NC II" },
      { label: "What I Build", value: "Web & Mobile Applications · IT Troubleshooting" }
    ],
    /**
     * PORTRAIT IMAGE:
     * Replace with your own transparent-background PNG cutout (e.g., via remove.bg)
     * saved to assets/img/portrait.png, then update the path below.
     */
    portraitImage: "assets/img/hero-sculpture.png",
    portraitIsPlaceholder: false,

    /**
     * RESUME PDF:
     * Drop your resume PDF in assets/Jay_Mike_Palang_Resume.pdf and set the path below.
     * Leave as "" to display a clean "Resume Coming Soon" notice when clicked.
     */
    resumeUrl: "assets/Jay_Mike_Palang_Resume.pdf",

    /**
     * CONTACT & SOCIALS:
     * Update email, LinkedIn, and your free Web3Forms access key (https://web3forms.com/).
     */
    contactHeading: "Let's connect.",
    contactIntro:
      "As I prepare for my On-the-Job Training (OJT), I'm looking for an opportunity to apply what I've learned, gain practical experience, and continue growing alongside experienced professionals. I'm always open to learning, taking on new challenges, and contributing to meaningful projects. Feel free to reach out if you'd like to connect or discuss an opportunity.",
    email: "sagaralmike@gmail.com",
    githubUrl: "https://github.com/mikeee-21",
    linkedinUrl: "",
    web3formsAccessKey: "24b3584b-b3cb-4023-add8-f715a9bd47a9"
  },

  projects: [
    {
      id: "thinkubator",
      number: "01",
      title: "Thinkubator",
      subtitle: "AI-Assisted Gamified Grade 6 Mathematics Web & Mobile Platform",
      role: "Capstone Developer · Team Project",
      status: "Capstone Project",
      year: "2026",
      category: "Web · Mobile · AI · Unity 6",
      accent: "slate",
      previewTags: ["Multi-Tenant Web Portal", "React Native (Expo)", "Gemini RAG", "Unity 6 Quest Map"],
      screenshot: "assets/img/projects/thinkubator-landing.jpg",
      gallery: [
        { src: "assets/img/projects/thinkubator-landing.jpg", caption: "Thinkubator Public Portal & Interactive Quest Preview" },
        { src: "assets/img/projects/thinkubator-dashboard.png", caption: "Educator Portal — Performance Reports & Competency Radar" }
      ],
      summary:
        "AI-assisted gamified Grade 6 Mathematics platform aligned with DepEd MATATAG Term 1 — uniting multi-tenant educator web portals, an Expo student app, a Gemini RAG generator, and a 3D Unity 6 Talisay City Quest Map.",
      cardHighlights: [
        "Built Django + DRF REST APIs and PostgreSQL database workflows connecting web portals, mobile screens, and Unity.",
        "Engineered a ChromaDB + Google Gemini RAG pipeline to generate curriculum-aligned, localized math activities.",
        "Integrated an embedded Unity 6 localized Talisay City Quest Map inside the React Native (Expo) student app."
      ],
      problem:
        "Grade 6 learners often struggle with abstract fraction and decimal operations without visual scaffolding or localized context, while educators lack structured tools to generate DepEd-aligned activities and track student mastery.",
      solution:
        "Developed a connected multi-platform learning ecosystem featuring Super Admin, School Admin, and Educator web portals, a 3-Stage Visual Training Grounds mobile app in React Native (Expo), a ChromaDB + Google Gemini RAG engine, and an embedded Unity 6 Talisay City 3D Quest Map backed by PostgreSQL.",
      highlightsLabel: "My Key Contributions",
      highlights: [
        "Built backend logic, Django REST Framework endpoints, and relational PostgreSQL database operations supporting multi-tenant school portals and student gameplay.",
        "Implemented the RAG (ChromaDB + LlamaIndex + Google Gemini) pipeline for generating contextualized, DepEd MATATAG-aligned Grade 6 fraction and decimal activities.",
        "Developed and integrated the Unity 6 localized Talisay City Quest Map as an embedded Android library inside the React Native (Expo) mobile client.",
        "Contributed to interactive visual math learning activities on web and mobile and collaborated with teammates on system testing and troubleshooting."
      ],
      techStack: [
        "Python",
        "Django",
        "Django REST Framework",
        "PostgreSQL",
        "React Native (Expo)",
        "Tailwind CSS",
        "TypeScript",
        "Gemini RAG",
        "Unity 6"
      ],
      isPrivateRepo: true,
      githubUrl: "",
      liveUrl: "",
      showLiveSoon: false
    },
    {
      id: "buaya-infosystem",
      number: "02",
      title: "Buaya InfoSystem",
      subtitle: "Centralized Barangay Announcements, Certificates & Incident Reporting System",
      role: "Solo Developer · PHP → Django Rebuild",
      status: "In Active Refinement",
      year: "2026",
      category: "Full-Stack Civic Web App",
      accent: "emerald",
      previewTags: ["11 Modular Django Apps", "RBAC & Audit Logs", "QR Certificate Verify", "Incident Tracker"],
      screenshot: "assets/img/projects/buaya-landing.jpg",
      video: "assets/video/buaya-highlight.mp4",
      gallery: [
        { src: "assets/img/projects/buaya-landing.jpg", caption: "Buaya InfoSystem — Centralized Public Citizen Portal" }
      ],
      summary:
        "Modernized rebuild of my 2nd-year college PHP project for Barangay Buaya, Lapu-Lapu City — delivering purok-wide announcements, online certificate tracking with QR verification, and citizen incident reporting.",
      cardHighlights: [
        "Rebuilt 100+ legacy procedural PHP scripts into 11 modular Django apps with PostgreSQL and Tailwind CSS v4.",
        "Added live tracking codes (BB- / INC-), scannable QR certificate verification, households, and printable ID cards.",
        "Built citizen incident reporting with photo uploads, one-click Blotter escalation, and 33 automated tests."
      ],
      problem:
        "Important barangay announcements often failed to reach residents in distant, hard-to-visit puroks, while certificate requests, resident records, and incident follow-ups relied heavily on manual paperwork and walk-in queues.",
      solution:
        "Rebuilt the legacy PHP application from the ground up into a secure, modular Django + PostgreSQL + Tailwind CSS v4 platform unifying purok-wide digital announcements, online certificate workflows with QR verification, household grouping, and citizen incident reporting linked to official Katarungang Pambarangay blotter screening.",
      highlightsLabel: "Key Technical Highlights",
      highlights: [
        "Architected 11 cohesive Django domain apps with a dedicated service layer, environment-split settings, and clean Tailwind CSS v4 templates.",
        "Implemented granular Role-Based Access Control (RBAC), login lockout protection, Pillow-verified UUID image uploads, and centralized activity auditing.",
        "Built resident self-service features including tracking codes (BB-XXXX / INC-XXXX), scannable QR authenticity verification, printable CR80 resident ID cards, and automatic clearance screening against open blotter cases.",
        "Verified core authentication, RBAC, document, household, and incident workflows with 33 automated Django unit tests."
      ],
      techStack: [
        "Python",
        "Django",
        "PostgreSQL",
        "Tailwind CSS",
        "HTML5",
        "JavaScript",
        "HTMX",
        "Alpine.js"
      ],
      isPrivateRepo: false,
      githubUrl: "https://github.com/mikeee-21/Buaya_InfoSystem",
      liveUrl: "", // Paste your Render URL here once deployed!
      showLiveSoon: true
    },
    {
      id: "humanon",
      number: "03",
      title: "Humanon",
      subtitle: "Cross-Platform Task, Schedule & Focus Planner for Students & Professionals (Web & Mobile)",
      role: "Full-Stack Developer · Web & Mobile",
      status: "Live · Web & Mobile",
      year: "2026",
      category: "Web · Mobile · REST API",
      accent: "slate",
      previewTags: ["Student + Work Modes", "Django + DRF API", "Expo React Native", "Native Reminders"],
      screenshot: "assets/img/projects/humanon-landing.jpg",
      gallery: [
        { src: "assets/img/projects/humanon-landing.jpg", caption: "Humanon — Public Landing Page & Product Overview" },
        { src: "assets/img/projects/humanon-dashboard.png", caption: "Adaptive Workspace — Dashboard, Routines & Deadlines" },
        { src: "assets/img/projects/humanon-focus.png", caption: "Cross-Device Focus Timer Synced to PostgreSQL" }
      ],
      summary:
        "Full-stack cross-platform productivity platform supporting both Student / Academic and Personal / Work modes — uniting flexible tasks, conflict-checked schedules, custom native device reminders, a cross-device Focus Timer, and SQL analytics across Web and Android.",
      cardHighlights: [
        "Built adaptive Student / Academic and Personal / Work workspace modes backed by a Django + DRF (/api/v1/) API and Neon PostgreSQL.",
        "Added custom per-task reminders with native mobile (expo-notifications) and desktop browser alerts plus optional undated tasks.",
        "Shipped a standalone Expo React Native + TypeScript Android APK (v1.1.0) with SimpleJWT auth and full Web-to-Mobile sync."
      ],
      problem:
        "Students and working professionals often juggle deadlines, recurring tasks, weekly schedules, and focus sessions across disconnected apps — while platforms rarely adapt cleanly between academic workflows and everyday personal or work organization.",
      solution:
        "Built a unified Web and Expo React Native mobile workspace powered by a single Django + PostgreSQL (Neon) backend and versioned REST API (/api/v1/) — featuring adaptive Student & Personal/Work modes, conflict-checked weekly schedules, optional-deadline tasks with custom native device/desktop reminders, a cross-device resumable Focus Timer, and an owner-only Admin Console.",
      highlightsLabel: "Key Technical Highlights",
      highlights: [
        "Engineered Hybrid Workspace Modes (Student / Academic & Personal / Work) with adaptive terminology, guided onboarding, optional due dates, and Year-Round or semester-scoped conflict-checked schedules.",
        "Designed a versioned Django REST Framework API (/api/v1/) with SimpleJWT rotating refresh tokens, blacklisting, and Swagger/OpenAPI docs deployed live on Render + Neon PostgreSQL.",
        "Built an Expo React Native + TypeScript + NativeWind standalone Android APK (v1.1.0) using TanStack Query, SecureStore, and local native reminder scheduling via expo-notifications alongside Web desktop alerts.",
        "Implemented recurring tasks with soft-delete restore, a PostgreSQL-persisted cross-device Focus Timer, SQL-aggregated productivity analytics, and an owner-protected Admin Console with mode filtering and audit logs."
      ],
      techStack: [
        "Python",
        "Django",
        "Django REST Framework",
        "PostgreSQL",
        "React Native (Expo)",
        "TypeScript",
        "Tailwind CSS",
        "NativeWind",
        "SimpleJWT",
        "TanStack Query"
      ],
      isPrivateRepo: false,
      githubUrl: "https://github.com/mikeee-21/Humanon",
      liveUrl: "https://humanon.onrender.com",
      apkUrl: "https://github.com/mikeee-21/Humanon/releases/latest",
      showLiveSoon: false
    }
  ],

  skills: [
    {
      group: "Backend & Databases",
      description: "Building structured Django applications, REST APIs, relational PostgreSQL schemas, and clean database queries.",
      items: [
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "Django (MVT)", icon: "devicon-django-plain colored" },
        { name: "Django REST Framework", icon: "devicon-djangorest-plain colored" },
        { name: "Django ORM", icon: "devicon-django-plain colored" },
        { name: "REST APIs", svg: "api" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
        { name: "Relational SQL", svg: "database" }
      ]
    },
    {
      group: "Frontend & Mobile",
      description: "Crafting responsive web layouts and cross-platform mobile interfaces with clean UI components.",
      items: [
        { name: "HTML5", icon: "devicon-html5-plain colored" },
        { name: "CSS3", icon: "devicon-css3-plain colored" },
        { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
        { name: "JavaScript", icon: "devicon-javascript-plain colored" },
        { name: "React Native (Expo)", icon: "devicon-react-original colored" }
      ]
    },
    {
      group: "Tools & Technical Servicing",
      description: "Version control, collaborative branching, UI prototyping, database tools, and computer systems servicing.",
      items: [
        { name: "Git & GitHub", icons: ["devicon-git-plain colored", "devicon-github-original text-slate-800"] },
        { name: "Branching & Pull Requests", svg: "branch" },
        { name: "Figma & Canva", icons: ["devicon-figma-plain colored", "devicon-canva-original colored"] },
        { name: "VS Code", icon: "devicon-vscode-plain colored" },
        { name: "pgAdmin 4", svg: "pgadmin" },
        { name: "Hardware & OS Servicing", svg: "hardware" }
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology (BSIT)",
      institution: "Cebu Technological University – Main Campus",
      location: "Cebu City, Philippines",
      period: "Sep 2023 – Present (4th Year)",
      logo: "assets/img/ctu-logo.jpg",
      details:
        "Broad IT curriculum covering programming, systems, and web technologies, with relevant coursework in Information Management, Database Management Systems, Web Development, and Information Assurance & Security."
    }
  ],

  academicFocus: [
    {
      title: "Information Management (IM)",
      note: "Database fundamentals including table relationships, primary and foreign keys, data normalization, organization, and SQL queries."
    },
    {
      title: "Database Management Systems (DBMS)",
      note: "Database design, secure query handling, protecting data from unauthorized access, and preventing vulnerabilities such as SQL injection."
    },
    {
      title: "Web & Application Development",
      note: "Applying programming and web fundamentals to build responsive, database-backed applications."
    },
    {
      title: "Information Assurance & Security",
      note: "Foundational principles of protecting information and systems against common security threats and unauthorized access."
    }
  ],

  /**
   * CERTIFICATIONS:
   * Leave empty ([]) while you don't have certificates yet — the section will
   * cleanly show your Core Academic Focus instead. Add objects here anytime later!
   * Example: { title: "Python Basics", issuer: "Coursera", date: "2026", credentialUrl: "" }
   */
  certifications: [
    {
      title: "Computer Systems Servicing NC II",
      issuer: "Technical Education and Skills Development Authority (TESDA)",
      date: "National Certificate II",
      details: "Computer hardware installation, operating system setup, configuration, and technical troubleshooting.",
      credentialUrl: ""
    }
  ],

  githubUsername: "mikeee-21",

  soundtrack: {
    artist: "LANY",
    tracks: [
      { title: "XXL", spotifyId: "3l1grOhgJQG4E1E2MjfHWG" },
      { title: "Out Of My League", spotifyId: "3JSATYGj6yxP1Vc1b49SSK" },
      { title: "dna", spotifyId: "2McTSCNNzxgDtAqiuibhPI" },
      { title: "Stuck", spotifyId: "0GfWxo8gFJKgQ96tBrq3qo" },
      { title: "Thru These Tears", spotifyId: "7GbAp0HKPQW7WnFJAzMoRk" }
    ]
  }
};
