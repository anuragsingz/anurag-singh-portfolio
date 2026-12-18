/**
 * ============================================================================
 *  ANURAG SINGH — PORTFOLIO DATA CONFIGURATION
 * ============================================================================
 *  Edit this single file to update ANY content on the website:
 *   - Personal info, headline, intro, photo & resume paths
 *   - Social links (LinkedIn, GitHub, email, phone)
 *   - Hero stats & About Me narrative
 *   - Skills & categories
 *   - Projects (add, edit, remove, or add a liveDemo URL anytime)
 *   - Education & Certifications timeline
 *   - Achievements & coding profile highlights
 *   - Contact form endpoint (optional Formspree / Web3Forms URL)
 *
 *  Tip: Every change you save here appears immediately on refresh.
 *       See README.md for step-by-step editing & deployment instructions.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL & HERO INFORMATION
  // --------------------------------------------------------------------------
  personal: {
    firstName: "Anurag",
    lastName: "Singh",
    fullName: "Anurag Singh",
    brandMark: "AS",
    roleTagline: "Computer Science (AI & ML) Student",
    headlinePrefix: "Building reliable",
    headlineHighlight: "backend, cloud & AI",
    headlineSuffix: "systems.",
    statusBadge: "Open to Software Engineer / Backend Developer Roles",
    intro:
      "Detail-oriented Computer Science Engineering (AI & ML) student with a strong foundation in Data Structures & Algorithms using C++, 100+ DSA questions solved on LeetCode, and 500+ problems solved across coding platforms. SAP-certified in ABAP Cloud (C_ABAPD), with hands-on experience building end-to-end ML and serverless cloud AI projects.",
    location: "Bhopal, Madhya Pradesh, India",
    email: "a4anuragjii@gmail.com",
    phone: "+91 8434556472",
    availabilityNote: "Seeking entry-level Software Engineer / Backend Developer roles",
    heroPhoto: "assets/anurag-headshot.jpg",
    heroPhotoAlt: "Formal portrait photograph of Anurag Singh",
    aboutPhoto: "assets/anurag-casual.jpg",
    aboutPhotoAlt: "Evening portrait of Anurag Singh overlooking the lights of Bhopal",
    aboutPhotoCaption: "Bhopal, Madhya Pradesh, India",
    resumePath: "assets/Anurag_Singh_Resume.pdf",
    resumeDownloadName: "Anurag_Singh_Resume.pdf",
    // Floating accent badges around the hero portrait
    portraitBadges: [
      { label: "SAP Certified", value: "C_ABAPD", icon: "shield", position: "top-right" },
      { label: "DSA Practice", value: "500+ Solved", icon: "code", position: "bottom-left" },
      { label: "B.Tech AI & ML", value: "2023–2027", icon: "graduation", position: "bottom-right" }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. SOCIAL & CODING PROFILE LINKS
  // --------------------------------------------------------------------------
  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/anurag-singh-199777351",
      icon: "linkedin",
      handle: "anurag-singh-199777351"
    },
    {
      label: "GitHub",
      url: "https://github.com/anuragsingz",
      icon: "github",
      handle: "@anuragsingz"
    },
    {
      label: "Email",
      url: "mailto:a4anuragjii@gmail.com",
      icon: "mail",
      handle: "a4anuragjii@gmail.com"
    },
    {
      label: "Phone",
      url: "tel:+918434556472",
      icon: "phone",
      handle: "+91 8434556472"
    }
  ],

  // --------------------------------------------------------------------------
  // 3. KEY METRICS (displayed under Hero & Achievements)
  // --------------------------------------------------------------------------
  stats: [
    { value: 500, suffix: "+", label: "DSA Problems Solved", detail: "Across coding platforms" },
    { value: 100, suffix: "+", label: "LeetCode DSA Questions", detail: "Data Structures & Algorithms" },
    { value: 7.56, suffix: "", decimals: 2, label: "B.Tech CGPA", detail: "Out of 10 · CSE (AI & ML)" },
    { value: 1, prefix: "SAP ", displayValue: "C_ABAPD", suffix: "", label: "ABAP Cloud Certified", detail: "Hands-on exam on SAP BTP" }
  ],

  // --------------------------------------------------------------------------
  // 4. ABOUT ME SECTION
  // --------------------------------------------------------------------------
  about: {
    eyebrow: "About Me",
    title: "Strong algorithmic roots, cloud-ready curiosity.",
    paragraphs: [
      "I am Anurag Singh, a Computer Science Engineering (AI & ML) undergraduate at Technocrats Institute of Technology, Bhopal (2023–2027), focused on building efficient, scalable, and dependable software systems.",
      "My core strength lies in disciplined problem-solving: I have solved 100+ DSA questions on LeetCode and 500+ Data Structures & Algorithms problems in C++ across coding platforms including LeetCode, GeeksforGeeks, and CodeChef.",
      "Beyond algorithms, I hold hands-on SAP certification as a Backend Developer in ABAP Cloud (C_ABAPD). I enjoy turning concepts into working software—from an end-to-end machine learning valuation pipeline to a serverless cloud chatbot automated via webhooks—while steadily expanding my web and backend development fundamentals."
    ],
    highlights: [
      { label: "Target Role", value: "Software Engineer / Backend Developer", icon: "briefcase" },
      { label: "Core Language", value: "C++ (DSA & OOP) · Python · ABAP", icon: "terminal" },
      { label: "Cloud & AI Stack", value: "SAP BTP · IBM Cloud · Scikit-learn", icon: "cloud" },
      { label: "Based In", value: "Bhopal, Madhya Pradesh, India", icon: "mapPin" }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. SKILLS & EXPERTISE
  //    Add a new category or item here and it renders automatically!
  // --------------------------------------------------------------------------
  skillCategories: [
    {
      id: "languages",
      title: "Languages & Core Concepts",
      shortLabel: "Languages & Core",
      icon: "code",
      description: "Strong computer science foundations powering clean, structured code.",
      skills: [
        { name: "C++", tag: "Primary · DSA" },
        { name: "Python", tag: "ML & Automation" },
        { name: "ABAP Cloud", tag: "SAP Certified" },
        { name: "Data Structures & Algorithms", tag: "500+ Problems" },
        { name: "Object-Oriented Programming", tag: "OOP Design" },
        { name: "File Handling", tag: "Core Concept" }
      ]
    },
    {
      id: "ai-cloud",
      title: "AI / ML & Cloud",
      shortLabel: "AI/ML & Cloud",
      icon: "cpu",
      description: "Hands-on enterprise AI, generative tooling, and serverless cloud workflows.",
      skills: [
        { name: "Machine Learning", tag: "End-to-End Pipelines" },
        { name: "Pandas", tag: "Data Processing" },
        { name: "Scikit-learn", tag: "Model Training" },
        { name: "SAP Generative AI Hub & AI Launchpad", tag: "Enterprise AI" },
        { name: "Prompt Engineering", tag: "GenAI" },
        { name: "SAP Joule Studio", tag: "SAP AI" },
        { name: "SAP BTP", tag: "Cloud Platform" },
        { name: "IBM Watson Assistant", tag: "Conversational AI" },
        { name: "IBM Cloud Functions", tag: "Serverless" }
      ]
    },
    {
      id: "web",
      title: "Web Development",
      shortLabel: "Web Dev",
      icon: "globe",
      description: "Building clean interfaces while actively expanding backend fundamentals.",
      skills: [
        { name: "HTML", tag: "Semantic Markup" },
        { name: "CSS", tag: "Responsive Layouts" },
        { name: "JavaScript", tag: "Interactivity" },
        { name: "Backend Fundamentals", tag: "In Progress" }
      ]
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      shortLabel: "Tools & Platforms",
      icon: "wrench",
      description: "Daily engineering workflow tools and competitive programming arenas.",
      skills: [
        { name: "Git", tag: "Version Control" },
        { name: "VS Code", tag: "Editor" },
        { name: "Eclipse / ADT", tag: "SAP BTP Tooling" },
        { name: "LeetCode", tag: "100+ DSA Questions" },
        { name: "CodeChef", tag: "DSA Practice" },
        { name: "GeeksforGeeks", tag: "DSA Practice" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. PROJECTS SHOWCASE
  //    To add a new project: copy one object below and paste it at the top!
  //    Leave liveDemo: "" if no live URL exists yet — the button hides cleanly.
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "diamond-price-prediction",
      title: "Diamond Price Prediction",
      category: "Machine Learning",
      featured: true,
      image: "assets/project-diamond-ml.jpg",
      imageAlt: "Faceted translucent crystal diamond with subtle electric blue regression lines representing machine learning price valuation",
      summary:
        "End-to-end machine learning pipeline that forecasts diamond prices from key physical attributes—helping buyers and sellers make data-driven valuations.",
      technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas"],
      githubUrl: "https://github.com/anuragsingz/Diamond-Price-Prediction-main",
      liveDemoUrl: "",
      highlights: [
        "Built an end-to-end machine learning pipeline to forecast diamond prices from attributes such as carat, cut, colour, and clarity.",
        "Covered data preprocessing, model training, and evaluation to deliver accurate price predictions for data-driven valuation.",
        "Structured for reproducibility using Python and Scikit-learn workflows."
      ],
      outcome: "Delivers objective, attribute-based diamond price estimates for buyers and sellers."
    },
    {
      id: "ai-room-booking-chatbot",
      title: "AI Room Booking Chatbot",
      category: "Cloud & Conversational AI",
      featured: true,
      image: "assets/project-chatbot-ai.jpg",
      imageAlt: "Glowing conversational AI glass orb connected by blue and purple webhook arcs to serverless cloud nodes",
      summary:
        "Conversational AI chatbot built on IBM Watson Assistant and connected via webhook to a serverless Python cloud function that emails booking requests automatically.",
      technologies: ["IBM Watson Assistant", "IBM Cloud Functions", "Python", "Webhooks"],
      githubUrl: "https://github.com/anuragsingz/AI-Room-Booking-Chatbot-IBM-WATSON-",
      liveDemoUrl: "",
      highlights: [
        "Developed a conversational AI chatbot on IBM Watson Assistant that handles room booking requests through a custom dialog skill.",
        "Built a Python serverless action on IBM Cloud Functions, exposed as a web action and connected via webhook.",
        "Automated booking confirmation emails through secure Gmail app-password authentication."
      ],
      outcome: "Streamlines end-to-end room booking requests from chat conversation to automated email dispatch."
    }
  ],

  // --------------------------------------------------------------------------
  // 7. EDUCATION & CERTIFICATION TIMELINE
  //    You can also add internships or work experience here later with
  //    type: "experience" (the filter button appears automatically!).
  // --------------------------------------------------------------------------
  timeline: [
    {
      id: "sap-abap-cert",
      type: "certification",
      period: "Hands-on Exam · SAP BTP",
      title: "SAP Certified – Backend Developer – ABAP Cloud (Beta Version)",
      organization: "SAP · Exam Code: C_ABAPD",
      scoreBadge: "Certified",
      description:
        "Passed a hands-on, system-based certification exam on SAP Business Technology Platform (BTP) using Eclipse and ABAP Development Tools (ADT). Validates ABAP programming, data modelling, object-oriented design, and building applications with the ABAP RESTful Application Programming Model (RAP)."
    },
    {
      id: "btech",
      type: "education",
      period: "2023 – 2027",
      title: "B.Tech, Computer Science Engineering (AI & ML)",
      organization: "Technocrats Institute of Technology, Bhopal",
      scoreBadge: "CGPA: 7.56 / 10",
      description:
        "Pursuing undergraduate degree specializing in Artificial Intelligence & Machine Learning while actively developing strong problem-solving skills in C++ DSA, backend development, and cloud platforms."
    },
    {
      id: "class-12",
      type: "education",
      period: "Senior Secondary",
      title: "Class XII (Senior Secondary)",
      organization: "GBSSS, New Delhi",
      scoreBadge: "Score: 69.4%",
      description: "Completed senior secondary education with a foundation in science and mathematics."
    },
    {
      id: "class-10",
      type: "education",
      period: "Secondary",
      title: "Class X (Secondary)",
      organization: "Daksh Public School, Aurangabad, Bihar",
      scoreBadge: "Score: 70.1%",
      description: "Completed secondary school education with consistent academic performance."
    }
  ],

  // --------------------------------------------------------------------------
  // 8. ACHIEVEMENTS & CERTIFICATIONS
  // --------------------------------------------------------------------------
  certifications: [
    {
      title: "SAP Certified – Backend Developer – ABAP Cloud (Beta Version)",
      code: "C_ABAPD",
      issuer: "SAP",
      environment: "Hands-on, system-based exam on SAP BTP (Eclipse & ABAP Development Tools)",
      description:
        "Validates ABAP programming, data modelling, object-oriented design, and building applications with the ABAP RESTful Application Programming Model (RAP).",
      topics: ["ABAP Cloud", "SAP BTP", "Data Modelling", "Object-Oriented Design", "RAP", "Eclipse / ADT"]
    }
  ],

  // --------------------------------------------------------------------------
  // 8. ACHIEVEMENTS & CERTIFICATIONS
  // --------------------------------------------------------------------------
  achievements: [
    {
      id: "leetcode-100",
      metric: "100+",
      title: "DSA Questions Solved on LeetCode",
      platforms: ["LeetCode", "C++"],
      icon: "code",
      description:
        "Solved 100+ Data Structures & Algorithms questions on LeetCode, building strong problem-solving intuition and clean implementation habits in C++."
    },
    {
      id: "dsa-500",
      metric: "500+",
      title: "Data Structures & Algorithms Problems Solved",
      platforms: ["LeetCode", "GeeksforGeeks", "CodeChef"],
      icon: "trophy",
      description:
        "Consistently solved 500+ algorithmic problems across LeetCode, GeeksforGeeks, and CodeChef, strengthening problem-solving depth and coding discipline in C++."
    }
  ],

  // --------------------------------------------------------------------------
  // 9. CONTACT SECTION & FORM CONFIGURATION
  // --------------------------------------------------------------------------
  contact: {
    eyebrow: "Get In Touch",
    heading: "Let's Work Together",
    subheading:
      "I am actively seeking entry-level Software Engineer and Backend Developer opportunities. Whether you have a role, internship, project collaboration, or just want to connect, feel free to reach out.",
    // Optional: Paste a Formspree or Web3Forms endpoint URL here for silent
    // background form delivery, e.g. "https://formspree.io/f/yourFormId".
    // When left empty, submitting opens the visitor's email client pre-filled
    // with their message addressed to personal.email.
    formEndpoint: "",
    responseNote: "Typically responds within 24 hours via email or LinkedIn."
  }
};
