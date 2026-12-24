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
    fullName: "Jay Mike Palang",
    marqueeName: "JAY MIKE PALANG",
    roleLabel: "ASPIRING FULL-STACK DEVELOPER",
    yearBadge: "2026",
    availability: "Open to OJT & Junior Developer Roles",
    location: "Cebu, Philippines",
    headline: "Building secure, maintainable web applications that solve real community problems.",
    shortIntro:
      "I am a 4th-year Information Technology student focused on full-stack web development with Django, PostgreSQL, and Tailwind CSS — turning messy manual workflows into clean, reliable software.",
    aboutParagraphs: [
      "My journey as a developer is best seen through how my work has evolved from my 2nd year in college to today. Early on, I built working systems using procedural PHP and raw queries without frameworks or formal architecture.",
      "Today, I focus on clean software engineering fundamentals: modular Django MVT architecture, relational PostgreSQL modeling, role-based access control, CSRF/XSS security, automated testing, and responsive Tailwind CSS interfaces.",
      "I enjoy building practical tools with real human impact — like modernizing barangay communications so critical announcements reach every purok and helping residents request certificates or report incidents online."
    ],
    highlights: [
      { label: "Primary Stack", value: "Django · PostgreSQL · Tailwind CSS" },
      { label: "Focus Areas", value: "Backend Architecture, Security & Clean UI" },
      { label: "Current Status", value: "4th-Year BSIT Student · Cebu, PH" },
      { label: "Availability", value: "Open for Internships & Junior Roles" }
    ],
    /**
     * PORTRAIT IMAGE:
     * Replace with your own transparent-background PNG cutout (e.g., via remove.bg)
     * saved to assets/img/portrait.png, then update the path below.
     */
    portraitImage: "assets/img/portrait-placeholder.svg",
    portraitIsPlaceholder: true,

    /**
     * RESUME PDF:
     * Drop your resume PDF in assets/Jay_Mike_Palang_Resume.pdf and set the path below.
     * Leave as "" to display a clean "Resume Coming Soon" notice when clicked.
     */
    resumeUrl: "",

    /**
     * CONTACT & SOCIALS:
     * Update email, LinkedIn, and your free Web3Forms access key (https://web3forms.com/).
     */
    email: "your.email@example.com",
    githubUrl: "https://github.com/mikeee-21",
    linkedinUrl: "",
    web3formsAccessKey: ""
  },

  projects: [
    {
      id: "buaya-infosystem",
      title: "Buaya InfoSystem",
      subtitle: "Barangay Buaya Information & Citizen Services Platform",
      featured: true,
      status: "In Active Refinement",
      year: "2026",
      category: "Full-Stack Web Application",
      accent: "emerald",
      screenshot: "", // Optional: e.g. "assets/img/projects/buaya-home.png"
      summary:
        "A complete architectural rebuild of my 2nd-year PHP college project into a secure, modular Django + PostgreSQL + Tailwind CSS platform for Barangay Buaya, Lapu-Lapu City.",
      problem:
        "Barangay Buaya struggled to deliver important announcements to residents across distant, hard-to-reach puroks, while certificate requests, household records, and incident tracking relied heavily on manual paperwork and walk-in follow-ups.",
      solution:
        "Built a centralized web platform with 11 modular Django apps uniting purok-wide digital announcements, online certificate requests with QR authenticity verification, resident & household registries, citizen incident reporting with live status tracking, and Katarungang Pambarangay blotter screening.",
      highlights: [
        "Migrated 100+ legacy procedural PHP scripts into 11 clean Django apps with a dedicated service layer and environment-split settings.",
        "Implemented granular Role-Based Access Control (RBAC), login lockout protection, Pillow-verified UUID uploads, and centralized activity auditing.",
        "Built live tracking codes (BB-XXXX / INC-XXXX), scannable QR certificate verification, printable CR80 resident ID cards, and automated clearance screening against open blotter cases.",
        "Backed by 33 automated Django unit & workflow tests and an idempotent demo seeder."
      ],
      techStack: [
        "Python",
        "Django 6",
        "PostgreSQL 18",
        "Tailwind CSS v4",
        "HTMX",
        "Alpine.js",
        "Chart.js"
      ],
      githubUrl: "https://github.com/mikeee-21/Buaya_InfoSystem",
      liveUrl: "" // Paste your Render URL here once deployed!
    },
    {
      id: "bbir",
      title: "Barangay Blotter & Incident Reporting (BBIR)",
      subtitle: "Citizen Incident Intake & Blotter Escalation Prototype",
      featured: false,
      status: "Academic Team Project",
      year: "2025",
      category: "Civic Web App",
      accent: "slate",
      screenshot: "",
      summary:
        "A collaborative academic Django + PostgreSQL system enabling residents to file incident reports with evidence attachments, monitor barangay action remarks, and escalate verified cases to official blotter logs.",
      problem:
        "Residents lacked a transparent way to report local disturbances or hazards and check whether barangay officials had verified or acted on their concern.",
      solution:
        "Co-developed resident and admin dashboards supporting incident categorization, severity triage, photo/video evidence previews, walk-in staff filing, and one-click conversion into official blotter entries — later refactored into pure Django ORM and merged into Buaya InfoSystem.",
      highlights: [
        "Designed resident reporting workflow with future-date validation and live evidence preview.",
        "Built admin triage views with configurable incident categories, severity tiers, and remarks.",
        "Later modernized the schema from raw SQL stored functions into clean Django ORM models with full RBAC."
      ],
      techStack: ["Python", "Django", "PostgreSQL", "Tailwind CSS", "JavaScript"],
      githubUrl: "",
      liveUrl: ""
    },
    {
      id: "portfolio-site",
      title: "Personal Developer Portfolio",
      subtitle: "Editorial Static Portfolio on GitHub Pages",
      featured: false,
      status: "Live",
      year: "2026",
      category: "Frontend & UI Design",
      accent: "emerald",
      screenshot: "",
      summary:
        "A zero-backend, ultra-fast responsive developer portfolio built with semantic HTML5, Tailwind CSS v4, and modular vanilla JavaScript for instant loading across desktop and mobile.",
      problem:
        "Needed a clean, maintainable personal hub to present case studies, technical growth, and resume links without paying for backend hosting or dealing with free-tier cold-start delays.",
      solution:
        "Engineered a single-page editorial layout driven by a centralized js/data.js configuration file, interactive project case-study modals, and backend-free contact form handling deployed automatically via GitHub Pages.",
      highlights: [
        "Loads in under a second with zero backend cold starts on GitHub Pages.",
        "Data-driven rendering lets new projects, screenshots, and live links be added in under a minute.",
        "Mobile-first responsive layout tested across phone, tablet, and desktop breakpoints."
      ],
      techStack: ["HTML5", "Tailwind CSS v4", "JavaScript", "GitHub Pages"],
      githubUrl: "https://github.com/mikeee-21/mikeee-21.github.io",
      liveUrl: "https://mikeee-21.github.io/"
    }
  ],

  skills: [
    {
      group: "Backend & Databases",
      description: "Server-side architecture, data modeling, and security fundamentals.",
      items: [
        "Python",
        "Django (MVT)",
        "Django ORM",
        "PostgreSQL",
        "Relational SQL",
        "Role-Based Access Control",
        "Authentication & Security",
        "PHP (Legacy Migration)"
      ]
    },
    {
      group: "Frontend & Interface",
      description: "Clean, responsive interfaces built mobile-first.",
      items: [
        "HTML5",
        "Tailwind CSS v4",
        "CSS3",
        "JavaScript (ES6+)",
        "Alpine.js",
        "HTMX",
        "Responsive Web Design",
        "Chart.js"
      ]
    },
    {
      group: "Tools & Engineering Workflow",
      description: "Everyday tooling for maintainable, collaborative delivery.",
      items: [
        "Git & GitHub",
        "Branching & Pull Requests",
        "Automated Unit Testing",
        "VS Code",
        "pgAdmin 4",
        "Pillow & QR Generation",
        "WhiteNoise & Gunicorn",
        "GitHub Pages"
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology (BSIT)",
      institution: "Update with your University / College Name",
      period: "2022 – Present (4th Year)",
      details:
        "Focused on Web Development, Database Management Systems, Information Assurance & Security, and Software Engineering practices."
    }
  ],

  certifications: [
    {
      title: "Add Your Certification or Training Here",
      issuer: "Issuing Organization (e.g., Coursera, Cisco, FreeCodeCamp, School Seminar)",
      date: "2025",
      credentialUrl: ""
    },
    {
      title: "Second Certification / Academic Achievement",
      issuer: "Update or remove this placeholder inside js/data.js",
      date: "2026",
      credentialUrl: ""
    }
  ]
};
