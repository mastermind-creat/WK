export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    icon: string;
}

export interface ExperienceItem {
    title: string;
    company: string;
    period: string;
    description: string;
    icon: string;
}

export interface LeadershipItem {
    title: string;
    period: string;
    description: string;
    icon: string;
}

export interface AwardItem {
    title: string;
    subtitle: string;
    year: string;
    icon: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    content: string;
    image: string;
}

export interface ReferenceItem {
    name: string;
    title: string;
    organization: string;
    email: string;
    phone: string;
}

export interface HardSkillGroup {
    label: string;
    value: string;
}

export interface ServiceDetailFeature {
    name: string;
    price: string;
}

export interface Service {
    title: string;
    description: string;
    icon: string;
    price: string;
    category: 'engineering' | 'local';
    features: string[];
    detailedFeatures: ServiceDetailFeature[];
    whatsappMsg: string;
}

export interface Project {
    slug: string;
    title: string;
    description: string;
    image: string;
    tags: string[];
    liveUrl: string;
    githubUrl: string;
    category: 'web' | 'software';
    year: string;
    role: string;
    status: 'Live' | 'Prototype' | 'Private / Academic';
    challenge: string;
    solution: string;
    outcomes: string[];
}

export interface GalleryItem {
    title: string;
    category: string;
    description: string;
    image: string;
    icon: string;
}

export interface PricingTier {
    plan: string;
    price: string;
    basePriceKes: number;
    description: string;
    features: string[];
    popular: boolean;
}

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: 'webdev' | 'design' | 'tutorial';
    date: string;
    image: string;
    content: string;
}

export const profile = {
    name: "Wambia Kennedy",
    role: "Software Developer & Freelancer | Laravel, React, Android, AI | Graphic Designer | ICT Trainer",
    summary: "Full-stack and mobile developer building fast web apps, Android/Progressive Web Apps, AI-powered solutions, and brand identities for businesses, NGOs, colleges, and startups.",
    about: "I'm a Full-Stack and Mobile Developer and Graphic Designer based in Kisumu, Kenya with 4+ years of software engineering experience and 5+ years in visual design. My primary backend stack is PHP/Laravel, alongside Node.js (Express), Python (FastAPI), and Go, paired with React, Next.js, and Tailwind CSS on the frontend. I build Android apps and Progressive Web Apps (including ChezaDM), AI-powered features (conversational assistants, semantic search, and workflow automation), M-Pesa Daraja integrations, AutoCAD designs, data analysis, and 2D/3D data annotation. Currently an ICT Trainer and Departmental Attachment Contact Person (DACP) at Seme Technical and Vocational College, I bring clear communication, mentorship, and teamwork to every project.",
    funFact: "I once redesigned my own portfolio so carefully that I almost forgot to push the client project sitting next to it.",
    email: "kennyleyy0@gmail.com",
    phone: "+254 743 394 373",
    location: "Kisumu, Kenya",
    githubUsername: "mastermind-creat",
    avatar: "/images/profile.webp",
    resumeUrl: "/resume.pdf",
    skills: ["PHP/Laravel", "React/Next.js", "Android / PWA", "AI & Automation", "FastAPI / Go", "PostgreSQL / MySQL", "M-Pesa Daraja API", "UI/UX Design"],
    languages: ["English", "Kiswahili"],
    interests: ["AI and automation", "Web and mobile development", "UI/UX", "Digital creativity", "Travel"],
    coreSkills: [
        "Full-stack web development",
        "Mobile and Progressive Web Apps",
        "Responsive UI/UX",
        "Graphic design",
        "Database design and management",
        "Computer-aided design (CAD)",
        "Data analysis",
        "2D and 3D data annotation (LiDARLite)",
        "REST API design and integration",
        "Authentication and role management",
        "AI-powered features",
        "Computer network setup"
    ],
    hardSkills: [
        { label: "Frontend", value: "HTML5, CSS3, JavaScript (ES6+), React, Next.js, Tailwind, Bootstrap, Figma" },
        { label: "Backend", value: "PHP/Laravel (primary), Node.js/Express, Python/FastAPI, Go" },
        { label: "AI", value: "Conversational AI and NLP, semantic search, AI image generation, workflow automation" },
        { label: "Databases", value: "MySQL, PostgreSQL, SQLite, Supabase" },
        { label: "Mobile", value: "Android development, Trusted Web Activity (Bubblewrap), PWAs, GitHub Actions builds" },
        { label: "Tools & Deployment", value: "Git, GitHub, Linux, Vite, Vercel, Render, Docker" },
        { label: "Integrations", value: "M-Pesa Daraja API, WebSockets, LiveKit, REST APIs" },
        { label: "Design & CAD", value: "AutoCAD, Adobe Photoshop, Canva, Figma" },
        { label: "Data", value: "Data analysis, Microsoft Excel, 2D and 3D data annotation (LiDARLite)" }
    ] as HardSkillGroup[],
    references: [
        {
            name: "Gideon O. Ayieko",
            title: "Head of Department",
            organization: "Seme TVC",
            email: "gaonduru@gmail.com",
            phone: "+254 708 060810"
        },
        {
            name: "Kevin Kinyanjui",
            title: "CEO & Supervisor",
            organization: "Elimutech.com",
            email: "elimutech1@gmail.com",
            phone: "+254 758 258170"
        },
        {
            name: "Samuel Onyach",
            title: "Trainer",
            organization: "Google",
            email: "franonya@gmail.com",
            phone: "+254 725 700160"
        }
    ] as ReferenceItem[],
    socials: {
        github: "https://github.com/mastermind-creat",
        linkedin: "https://www.linkedin.com/in/mastermind-5799bb398",
        twitter: "https://x.com/MastermindCreat",
        instagram: "https://www.instagram.com/mastermindcreat/",
        youtube: "https://www.youtube.com/@kennyleyy3918",
        facebook: "https://web.facebook.com/profile.php?id=100073953339674",
        website: "https://wk-three.vercel.app/",
    },
    education: [
        {
            degree: "eGP KENYA Training",
            institution: "Government of Kenya (GoK)",
            period: "2026",
            icon: "certificate"
        },
        {
            degree: ".NET Core (C#) Training",
            institution: "Microsoft",
            period: "2025 – Present (Ongoing)",
            icon: "code"
        },
        {
            degree: "Diploma in Information Communication Technology",
            institution: "Seme Technical and Vocational College",
            period: "2022 – 2025",
            icon: "laptop-code"
        },
        {
            degree: "Android Development Certification",
            institution: "Programming Hub",
            period: "Certification",
            icon: "certificate"
        },
        {
            degree: "Web Development (Frontend) Certification",
            institution: "Programming Hub",
            period: "Certification",
            icon: "certificate"
        },
        {
            degree: "Advanced HTML Certification",
            institution: "Programming Hub",
            period: "2022",
            icon: "certificate"
        },
        {
            degree: "Kenya Certificate of Secondary Education (KCSE, C+)",
            institution: "Friends School Mbale",
            period: "2017 – 2020",
            icon: "school"
        },
        {
            degree: "Kenya Certificate of Primary Education (KCPE, 362 marks)",
            institution: "Our Lady of Grace",
            period: "2009 – 2016",
            icon: "school"
        }
    ] as EducationItem[],
    experience: [
        {
            title: "Trainer, ICT (ToT) & Departmental Attachment Contact Person (DACP)",
            company: "Seme Technical and Vocational College",
            period: "January 2026 – Present",
            description: "Teach Computer Programming, Software Development, Database Development & Management, and Computer Network Setup. Serve as Departmental Attachment Contact Person (DACP). Built an e-portfolio of evidence system for the Computing and Informatics Department to fit CDACC requirements (Laravel, React, MySQL).",
            icon: "chalkboard-teacher"
        },
        {
            title: "Software Developer (LMS)",
            company: "ElimuTech",
            period: "December 2025 – Present",
            description: "Update and maintain the ElimuTech Learning Management System. Led React frontend work converting Laravel Blade views into React components, integrated APIs with backend developers, and managed version control and deployments with Git and GitHub.",
            icon: "laptop-code"
        },
        {
            title: "Freelance Web Developer & Systems Designer",
            company: "Self-employed",
            period: "2022 – Present",
            description: "Build web and mobile systems for NGOs, colleges, businesses, and startups using React, Tailwind, PHP, Laravel, and MySQL. Provide UI/UX design, branding, SEO, and automation tools; mentor students in full-stack development; handle data annotation, AI training, posters, logos, and graphics.",
            icon: "briefcase"
        },
        {
            title: "Web Development Trainer",
            company: "Ajira Digital Club / Full Stack Foundry",
            period: "2025",
            description: "Taught HTML, CSS, JavaScript, PHP, Git, and GitHub through practical sessions building a full-stack system from scratch. Tracked student progress and certification eligibility using online tools.",
            icon: "chalkboard-teacher"
        },
        {
            title: "ICT Attachment",
            company: "Mariakani Sub-County Hospital",
            period: "September – December 2024",
            description: "Managed digital patient documentation and provided on-site support for hospital management software. Troubleshot network faults by crimping and replacing faulty cables, investigated server outages, restored service, handled printer repairs, OS deployment, and data entry.",
            icon: "tool"
        },
        {
            title: "Tech Mentor",
            company: "Self-employed",
            period: "2021 – Present",
            description: "Guiding aspiring developers through practical coding sessions and workshops focused on real-world web projects.",
            icon: "chalkboard-teacher"
        },
        {
            title: "Graphic Designer",
            company: "Self-employed",
            period: "2019 – Present",
            description: "Creating visual identities, logos, posters, banners, and marketing assets for individuals, events, and small businesses.",
            icon: "paint-brush"
        }
    ] as ExperienceItem[],
    leadership: [
        {
            title: "Ajira Digital Club Chairman",
            period: "2025 – Present",
            description: "Leading workshops, networking events, and digital skills training while connecting students with industry mentors.",
            icon: "users-cog"
        },
        {
            title: "ICT Department Representative",
            period: "2024 – Present",
            description: "Representing the ICT department in institutional decisions, bridging communication between administration and students.",
            icon: "network-wired"
        },
        {
            title: "Class Representative",
            period: "2022 – 2024",
            description: "Coordinated academic schedules, class communications, and faculty liaison to support student needs.",
            icon: "chalkboard-teacher"
        }
    ] as LeadershipItem[],
    awards: [
        {
            title: "2nd Place – TVET Fair Regionals",
            subtitle: "Sokomtaa Digital Marketplace System",
            year: "2026",
            icon: "trophy"
        },
        {
            title: "1st Place – TVET Fair Regionals",
            subtitle: "Ajira Digital Club Management System (Qualified for Nationals)",
            year: "2025",
            icon: "trophy"
        },
        {
            title: "Certificate of Competition – Software Solutions for Business",
            subtitle: "Kenya National WorldSkills Competition",
            year: "2024",
            icon: "award"
        },
        {
            title: "3rd Place – TVET Fair Regionals",
            subtitle: "Qualified for Nationals",
            year: "2024",
            icon: "trophy"
        },
        {
            title: "Advanced HTML Certification",
            subtitle: "Programming Hub",
            year: "2022",
            icon: "certificate"
        }
    ] as AwardItem[],
    testimonials: [
        {
            name: "Joseph O. Ngode",
            role: "Welding Fabrication Engineer",
            content: "I am so grateful to Kennedy for the wonderful website he built for my business — clean work, great communication, and delivered on time.",
            image: "/images/clients/joseph.webp"
        }
    ] as TestimonialItem[]
};

export const skills = [
    {
        category: "Backend Development",
        icon: "server",
        items: [
            { name: "PHP & Laravel", level: 95, color: "from-purple-500 to-pink-500" },
            { name: "Node.js & Express", level: 88, color: "from-green-600 to-green-400" },
            { name: "Python (FastAPI / Django)", level: 85, color: "from-orange-500 to-yellow-500" },
            { name: "Go & RESTful APIs", level: 82, color: "from-indigo-600 to-purple-500" }
        ]
    },
    {
        category: "Frontend & Mobile",
        icon: "code",
        items: [
            { name: "React & Next.js", level: 94, color: "from-purple-500 to-blue-500" },
            { name: "TypeScript & JavaScript (ES6+)", level: 88, color: "from-blue-600 to-blue-400" },
            { name: "Tailwind CSS & Bootstrap", level: 94, color: "from-cyan-500 to-blue-500" },
            { name: "Android (TWA / Bubblewrap) & PWAs", level: 84, color: "from-green-500 to-emerald-400" }
        ]
    },
    {
        category: "Database, AI & Cloud",
        icon: "database",
        items: [
            { name: "MySQL, PostgreSQL, SQLite & Supabase", level: 92, color: "from-blue-500 to-cyan-500" },
            { name: "M-Pesa Daraja, WebSockets & LiveKit", level: 88, color: "from-green-500 to-emerald-600" },
            { name: "Conversational AI, NLP & Automation", level: 86, color: "from-orange-600 to-orange-400" },
            { name: "Vercel, Render, Docker & GitHub Actions", level: 84, color: "from-blue-600 to-indigo-600" }
        ]
    },
    {
        category: "Design, CAD & Data",
        icon: "palette",
        items: [
            { name: "Figma, Canva & UI/UX", level: 90, color: "from-purple-500 to-pink-500" },
            { name: "Photoshop & AutoCAD", level: 86, color: "from-blue-500 to-rose-500" },
            { name: "2D/3D Annotation (LiDARLite) & Excel", level: 85, color: "from-gray-600 to-gray-400" },
            { name: "Git, GitHub & Linux", level: 92, color: "from-blue-500 to-cyan-400" }
        ]
    }
];

export const techStack = [
    { name: "React", icon: "react", color: "text-blue-400" },
    { name: "Vue.js", icon: "vuejs", color: "text-green-500" },
    { name: "Node.js", icon: "node-js", color: "text-green-600" },
    { name: "Laravel", icon: "laravel", color: "text-red-600" },
    { name: "Tailwind", icon: "tailwindcss", color: "text-teal-400" },
    { name: "PHP", icon: "php", color: "text-blue-300" },
    { name: "Docker", icon: "docker", color: "text-blue-600" },
    { name: "Git", icon: "git-alt", color: "text-red-500" }
];

export const services: Service[] = [
    {
        title: "Web Development",
        description: "Responsive, SEO-ready websites that present your brand clearly and convert visitors into inquiries.",
        icon: "globe",
        price: "Ksh 15,000+",
        category: "engineering",
        features: ["UI/UX Design", "Landing Pages", "E-Commerce"],
        detailedFeatures: [
            { name: "Personal Portfolio / CV Site", price: "Ksh 15,000" },
            { name: "Business Landing Page", price: "Ksh 15,000" },
            { name: "Blog / News Website", price: "Ksh 30,000+" },
            { name: "E-Commerce Website", price: "Ksh 60,000+" }
        ],
        whatsappMsg: "Hi Wambia! I need a professional website built."
    },
    {
        title: "Software Development",
        description: "Custom web applications, dashboards, and database-driven systems built around your exact workflow.",
        icon: "project-diagram",
        price: "Ksh 5,000+",
        category: "engineering",
        features: ["Full-Stack Apps", "APIs & M-Pesa", "Database Design"],
        detailedFeatures: [
            { name: "Full-Stack Web Applications", price: "Quote" },
            { name: "Academic / Capstone Projects", price: "Ksh 5,000+" },
            { name: "Python Scripting & Automation", price: "Ksh 2,000+" },
            { name: "Database Design & Setup", price: "Ksh 3,000+" }
        ],
        whatsappMsg: "Hi Wambia! I'd like to discuss a software development project."
    },
    {
        title: "Graphic Design & Branding",
        description: "Distinct logos, social campaigns, event posters, and brand identity systems that stand out.",
        icon: "paint-brush",
        price: "Ksh 300+",
        category: "engineering",
        features: ["Logo Design", "Brand Identity", "Marketing Assets"],
        detailedFeatures: [
            { name: "Brand Identity Package", price: "Ksh 5,000+" },
            { name: "Professional Logo Design", price: "Ksh 1,500+" },
            { name: "Event Posters & Flyers", price: "Ksh 500+" },
            { name: "Birthday / Wedding Cards", price: "Ksh 300" }
        ],
        whatsappMsg: "Hi Wambia! I need some graphic design work done."
    },
    {
        title: "Deployment & Hosting",
        description: "End-to-end cloud deployments, domain/DNS setup, CI/CD pipelines, and performance troubleshooting.",
        icon: "server",
        price: "Ksh 2,000+",
        category: "engineering",
        features: ["Cloud Deployment", "Domain Setup", "Bug Fixes"],
        detailedFeatures: [
            { name: "Cloud / VPS Deployment", price: "Ksh 2,000" },
            { name: "Hosting & Domain Setup", price: "Ksh 1,000" },
            { name: "CI/CD Pipeline Setup", price: "Ksh 3,000" },
            { name: "Code Debugging & Fixes", price: "Ksh 500/hr" }
        ],
        whatsappMsg: "Hi Wambia! I need help deploying or hosting my application."
    },
    {
        title: "Training & Mentorship",
        description: "Practical instruction in web development, modern frameworks, and everyday computer skills.",
        icon: "graduation-cap",
        price: "Ksh 1,500+",
        category: "engineering",
        features: ["Coding Bootcamps", "1-on-1 Coaching", "Computer Packages"],
        detailedFeatures: [
            { name: "Microsoft Office Suite", price: "Ksh 1,500" },
            { name: "Web Dev Fundamentals", price: "Ksh 3,000" },
            { name: "Project-Based Coding", price: "Ksh 5,000" },
            { name: "Advanced Frameworks", price: "Quote" }
        ],
        whatsappMsg: "Hi Wambia! I'm interested in coding training or mentorship."
    },
    {
        title: "Virtual Assistance",
        description: "Reliable remote admin, social media coordination, and onsite event tech support.",
        icon: "user-tie",
        price: "Ksh 1,000+",
        category: "local",
        features: ["Admin Support", "Email Management", "Social Media"],
        detailedFeatures: [
            { name: "Remote Administrative Support", price: "Ksh 1,000/day" },
            { name: "Social Media Management", price: "Ksh 5,000/month" },
            { name: "Email & Calendar Management", price: "Ksh 500/day" },
            { name: "Onsite Event Coverage", price: "Quote" }
        ],
        whatsappMsg: "Hi Wambia! I'm looking for virtual assistance services."
    },
    {
        title: "Computer Maintenance",
        description: "Hardware cleaning, OS installation, driver configuration, and performance tuning for PCs and laptops.",
        icon: "laptop-code",
        price: "Ksh 500+",
        category: "local",
        features: ["OS Installation", "Software Setup", "Optimization"],
        detailedFeatures: [
            { name: "OS Installation (Windows/Linux)", price: "Ksh 1,000" },
            { name: "Software Installation & Config", price: "Ksh 500" },
            { name: "System Optimization & Cleanup", price: "Ksh 400" },
            { name: "Hardware Dusting & Cleaning", price: "Ksh 300" }
        ],
        whatsappMsg: "Hi Wambia! My computer needs maintenance."
    },
    {
        title: "KRA & iTax Services",
        description: "Fast tax PIN registration, returns filing, and compliance certificate assistance in Kenya.",
        icon: "file-invoice-dollar",
        price: "Ksh 200+",
        category: "local",
        features: ["KRA PIN Registration", "Returns Filing", "TCC"],
        detailedFeatures: [
            { name: "KRA PIN Registration", price: "Ksh 200" },
            { name: "Filing Returns", price: "Ksh 150" },
            { name: "Tax Compliance Certificates", price: "Ksh 500" },
            { name: "iTax Assistance", price: "Ksh 100" }
        ],
        whatsappMsg: "Hi Wambia! I need help with KRA / iTax Services."
    },
    {
        title: "HELB Assistance",
        description: "Guided support through first-time, subsequent, and appeal HELB applications.",
        icon: "graduation-cap",
        price: "Ksh 150+",
        category: "local",
        features: ["First-time Applications", "Subsequent Applications", "Appeals"],
        detailedFeatures: [
            { name: "First-time Applications", price: "Ksh 300" },
            { name: "Subsequent Applications", price: "Ksh 150" },
            { name: "HELB Appeal Assistance", price: "Ksh 200" },
            { name: "Documentation Support", price: "Included" }
        ],
        whatsappMsg: "Hi Wambia! I need assistance with my HELB application."
    }
];

export const projects: Project[] = [
    {
        slug: "sokomtaa",
        title: "Sokomtaa",
        description: "A digital neighborhood marketplace connecting residents with local market traders — browse fresh produce, reserve with M-Pesa, and collect at the stall using a code.",
        image: "/images/projects/sokomtaa.webp",
        tags: ["Next.js", "Laravel", "FastAPI", "Go", "PostgreSQL", "M-Pesa"],
        liveUrl: "https://sokomtaa.co.ke",
        githubUrl: "https://github.com/mastermind-creat/sokomtaa",
        category: "web",
        year: "2026",
        role: "Full-Stack Developer & Product Designer",
        status: "Live",
        challenge: "Local neighborhood vendors lacked an affordable online storefront where nearby shoppers could check availability, reserve produce, and pay without friction.",
        solution: "Built a decoupled Next.js frontend backed by Laravel, FastAPI, Go, and PostgreSQL with M-Pesa Daraja API checkout and stall pickup codes. Actively developing a conversational AI shopping assistant and semantic product search.",
        outcomes: [
            "Awarded 2nd Place at the 2026 TVET Fair Regionals",
            "End-to-end M-Pesa reservation, payment, and stall collection-code workflow",
            "Fast mobile-first interface tailored for local shoppers"
        ]
    },
    {
        slug: "masomo-bora-lms",
        title: "Masomo Bora LMS",
        description: "A modern Learning Management System designed to streamline online education with structured courses, progress tracking, and intuitive dashboards.",
        image: "/images/projects/elimutech.webp",
        tags: ["React", "Tailwind CSS", "Laravel"],
        liveUrl: "https://lms-z445.vercel.app/",
        githubUrl: "https://github.com/mastermind-creat/Lms",
        category: "web",
        year: "2025",
        role: "Frontend & Full-Stack Developer",
        status: "Live",
        challenge: "Learners and trainers needed a lightweight, uncluttered alternative to heavy legacy LMS portals that work poorly on low-bandwidth mobile connections.",
        solution: "Designed a clean React interface connected to Laravel APIs with modular course flows, responsive lesson views, and clear instructor management screens.",
        outcomes: [
            "Deployed live preview on Vercel",
            "Streamlined student onboarding and lesson navigation",
            "Reusable UI component architecture for future modules"
        ]
    },
    {
        slug: "techsafi",
        title: "TechSafi",
        description: "A technology-driven platform built to showcase and manage digital services, focusing on performance, responsiveness, and crisp UI design.",
        image: "/images/projects/techsafi.webp",
        tags: ["React", "Tailwind CSS", "PHP/Laravel"],
        liveUrl: "https://tech-safi-k21q.vercel.app/",
        githubUrl: "https://github.com/mastermind-creat/tech.safi",
        category: "web",
        year: "2025",
        role: "Lead Developer & UI Designer",
        status: "Live",
        challenge: "Presenting multiple technical services clearly without overwhelming prospective clients.",
        solution: "Created a structured service showcase with responsive layouts, clear call-to-actions, and a modular React frontend paired with Laravel services.",
        outcomes: [
            "Live production site on Vercel",
            "Consistent design system across desktop and mobile",
            "Improved inquiry flow for service requests"
        ]
    },
    {
        slug: "launchverse",
        title: "LaunchVerse",
        description: "A startup-oriented platform supporting product launches and digital onboarding workflows, built for speed and clean extensibility.",
        image: "/images/projects/launchverse.webp",
        tags: ["React", "Tailwind CSS", "PHP/Laravel"],
        liveUrl: "https://launch-verse.vercel.app/#/login",
        githubUrl: "https://github.com/mastermind-creat/LaunchVerse",
        category: "web",
        year: "2025",
        role: "Full-Stack Developer",
        status: "Prototype",
        challenge: "Early-stage teams needed a single place to manage onboarding steps and launch checklists without complex enterprise overhead.",
        solution: "Engineered a guided authentication and onboarding flow in React with Tailwind CSS and Laravel API integration.",
        outcomes: [
            "Fast single-page application deployed on Vercel",
            "Clean modular architecture ready for feature growth"
        ]
    },
    {
        slug: "kodiero-business-center",
        title: "Kodiero Business Center",
        description: "A corporate multi-page website built for a registered business enterprise, prioritizing clarity, speed, and mobile responsiveness.",
        image: "/images/projects/kodiero.webp",
        tags: ["React", "Tailwind CSS"],
        liveUrl: "https://kodiero-investments.vercel.app/",
        githubUrl: "https://github.com/techsafi/Kodiero_Investments",
        category: "web",
        year: "2025",
        role: "Frontend Developer & Designer",
        status: "Live",
        challenge: "A growing local enterprise needed a credible web presence to present its offerings professionally to partners and clients.",
        solution: "Delivered a polished multi-page React site with clear service hierarchy, fast static delivery, and responsive navigation.",
        outcomes: [
            "Live client website deployed on Vercel",
            "Mobile-friendly corporate presentation"
        ]
    },
    {
        slug: "welding-fabrication-portal",
        title: "Welding Fabrication Portal",
        description: "A showcase and inquiry website for a welding fabrication engineer, featuring service galleries and direct consultation booking.",
        image: "/images/projects/welding.webp",
        tags: ["React", "Tailwind CSS", "Framer Motion"],
        liveUrl: "https://welding-flax.vercel.app/",
        githubUrl: "https://github.com/mastermind-creat/Welding",
        category: "web",
        year: "2025",
        role: "Web Developer & Designer",
        status: "Live",
        challenge: "Showcasing hands-on fabrication work visually while making it effortless for local clients to request quotes.",
        solution: "Built an animated gallery-first website with Framer Motion transitions and one-tap inquiry links tailored for mobile visitors.",
        outcomes: [
            "Delivered live client site with positive client endorsement",
            "Streamlined quote requests via mobile"
        ]
    },
    {
        slug: "ajira-job-portal",
        title: "Ajira Digital Job Portal",
        description: "A digital employment and club management platform connecting specialized talent and students with opportunities across Kenya.",
        image: "/images/projects/ajira.webp",
        tags: ["Next.js", "TypeScript", "PostgreSQL"],
        liveUrl: "https://seme-tvc-ajira.vercel.app/",
        githubUrl: "https://github.com/mastermind-creat/Seme_TVC_Ajira",
        category: "web",
        year: "2025",
        role: "Lead Developer & Club Chairman",
        status: "Live",
        challenge: "Students in the Ajira Digital Club needed a centralized hub for announcements, training opportunities, and member management.",
        solution: "Built a Next.js + TypeScript web application backed by PostgreSQL to organize club activities and opportunity listings.",
        outcomes: [
            "Awarded 1st Place at the 2025 TVET Fair Regionals",
            "Qualified for National TVET Fair representation",
            "Deployed live on Vercel for club access"
        ]
    },
    {
        slug: "e-commerce-website",
        title: "Core PHP E-Commerce Store",
        description: "A full-featured e-commerce web application built with core PHP and Tailwind CSS, covering product catalogs, carts, and order handling.",
        image: "/images/projects/ecommerce.webp",
        tags: ["PHP", "Tailwind CSS", "MySQL"],
        liveUrl: "#",
        githubUrl: "https://github.com/mastermind-creat/E-Commerce",
        category: "web",
        year: "2024",
        role: "Backend & Frontend Developer",
        status: "Private / Academic",
        challenge: "Building complete storefront logic — sessions, cart persistence, and order workflows — from scratch without relying on heavy CMS plugins.",
        solution: "Implemented a clean core PHP + MySQL backend with Tailwind CSS templates covering catalog browsing, cart updates, and order management.",
        outcomes: [
            "Open-source reference repository on GitHub",
            "Solid foundation in relational schema and session security"
        ]
    },
    {
        slug: "portfolio-architecture-v1",
        title: "Portfolio Architecture v1",
        description: "An earlier interactive portfolio exploring glassmorphism, scroll choreography, and responsive UI patterns.",
        image: "/images/projects/portfolio1.webp",
        tags: ["React", "Framer Motion", "Tailwind"],
        liveUrl: "https://lates-portfolio-v1.vercel.app/portfolio.html",
        githubUrl: "https://github.com/mastermind-creat/mastermind-creat",
        category: "web",
        year: "2024",
        role: "Designer & Developer",
        status: "Live",
        challenge: "Experimenting with expressive UI motion while maintaining clean readability across devices.",
        solution: "Iterated on modular React sections and Framer Motion animations to establish the foundation for the current portfolio.",
        outcomes: [
            "Preserved live archive on Vercel",
            "Informed design and UX improvements in v2"
        ]
    },
    {
        slug: "industrial-sacco-system",
        title: "Industrial SACCO System",
        description: "A financial management system concept for credit cooperatives covering member accounts, transaction tracking, and dividend calculations.",
        image: "/images/projects/sacco.webp",
        tags: ["Java", "Spring Boot", "MySQL"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2024",
        role: "Software Developer",
        status: "Private / Academic",
        challenge: "Managing cooperative member savings, loans, and annual dividend splits accurately without error-prone spreadsheets.",
        solution: "Modeled relational member/transaction tables in MySQL with a structured Spring Boot service layer for deposits, loans, and reporting.",
        outcomes: [
            "Complete domain data model for cooperative operations",
            "Built for academic and architectural demonstration"
        ]
    },
    {
        slug: "online-library-ecosystem",
        title: "Online Library System",
        description: "A digital resource management platform for academic institutions supporting cataloging, borrowing queues, and member tracking.",
        image: "/images/projects/online_library.webp",
        tags: ["Python", "Django", "PostgreSQL"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2024",
        role: "Full-Stack Developer",
        status: "Private / Academic",
        challenge: "Tracking physical and digital book loans manually leads to misplaced inventory and overdue follow-up bottlenecks.",
        solution: "Designed a Django + PostgreSQL application featuring searchable catalogs, role-based librarian dashboards, and automated loan status records.",
        outcomes: [
            "Structured institutional catalog workflow",
            "Clean relational schema for loans, fines, and members"
        ]
    },
    {
        slug: "workstation-reservation",
        title: "Workstation Reservation System",
        description: "A resource allocation platform for booking shared lab workstations and managing real-time scheduling conflicts.",
        image: "/images/projects/wrs.webp",
        tags: ["C#", "ASP.NET Core", "SQL Server"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2025",
        role: "Backend Developer",
        status: "Private / Academic",
        challenge: "Shared computer labs suffer from double bookings and poor visibility into peak seat utilization.",
        solution: "Built an ASP.NET Core scheduling API backed by SQL Server to enforce time-slot availability and track reservations.",
        outcomes: [
            "Conflict-free reservation validation logic",
            "Built while deepening C# / .NET Core skills"
        ]
    },
    {
        slug: "springs-environmental-system",
        title: "Springs Environmental System",
        description: "A monitoring and reporting tool for tracking water quality readings and environmental conservation records.",
        image: "/images/projects/springs.webp",
        tags: ["Python", "Flask", "Chart.js"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2024",
        role: "Full-Stack Developer",
        status: "Private / Academic",
        challenge: "Consolidating field water-quality logs into readable trends for conservation review.",
        solution: "Created a lightweight Flask application paired with Chart.js visualizations to capture readings and inspect trends over time.",
        outcomes: [
            "Interactive trend charts for environmental metrics",
            "Simple data-entry interface for field logging"
        ]
    },
    {
        slug: "chezadm",
        title: "ChezaDM Chat Platform (Web & Mobile)",
        description: "A real-time chat platform with voice/video calls and push notifications, shipped as both a web app and an Android app via Trusted Web Activity (Bubblewrap).",
        image: "/images/graphics/systemdev.webp",
        tags: ["React", "Express", "WebSockets", "PostgreSQL", "Supabase", "LiveKit"],
        liveUrl: "https://chezadm.onrender.com",
        githubUrl: "#",
        category: "web",
        year: "2026",
        role: "Full-Stack & Android Developer",
        status: "Live",
        challenge: "Users needed real-time messaging, calls, and instant notifications accessible smoothly across both desktop browsers and Android devices.",
        solution: "Built with React, Express, WebSockets, PostgreSQL (Supabase), and LiveKit for real-time media, then packaged the ChezaDM Android app using Bubblewrap TWA with automated GitHub Actions builds.",
        outcomes: [
            "Live web deployment on Render with real-time WebSocket messaging",
            "Automated Android app release pipeline using GitHub Actions and TWA",
            "Integrated calls and push notifications via LiveKit"
        ]
    },
    {
        slug: "qrforge",
        title: "QRForge QR Generator & Scanner",
        description: "A mobile-first Progressive Web App for generating and scanning QR codes directly in the browser, built with React 19, Vite, Tailwind CSS, and jsQR.",
        image: "/images/graphics/projecttracko.webp",
        tags: ["React 19", "Vite", "Tailwind CSS", "jsQR", "PWA"],
        liveUrl: "https://qrcode-seven-eta.vercel.app",
        githubUrl: "https://github.com/mastermind-creat",
        category: "web",
        year: "2026",
        role: "Frontend & PWA Developer",
        status: "Live",
        challenge: "Quickly creating and scanning QR codes on mobile without installing bloated ad-supported apps.",
        solution: "Engineered a lightweight, installable Progressive Web App with instant client-side QR generation and live camera scanning via jsQR.",
        outcomes: [
            "Deployed live on Vercel with mobile-first PWA support",
            "Zero-backend instant scanning and generation"
        ]
    },
    {
        slug: "electronic-poll-station",
        title: "Electronic Poll Station & Voting System",
        description: "An offline touchscreen voting system for academic institutions featuring real-time turnout reports and a results dashboard powered by PHP and SQLite.",
        image: "/images/graphics/digitalskills.webp",
        tags: ["PHP", "SQLite", "Dashboard", "Offline"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2025",
        role: "Full-Stack Developer",
        status: "Private / Academic",
        challenge: "Conducting transparent, reliable student elections on campuses with unreliable internet access.",
        solution: "Created a self-contained offline touchscreen polling interface using PHP and SQLite with automated turnout tracking and live results dashboards.",
        outcomes: [
            "Works reliably completely offline on local institutional hardware",
            "Accurate turnout reporting and instant results tallying"
        ]
    },
    {
        slug: "ai-assistant-system",
        title: "AI Assistant System (Ongoing)",
        description: "An automation dashboard designed to streamline Gmail, social posting, planning, weather checks, and AI image generation from one workspace.",
        image: "/images/graphics/new.webp",
        tags: ["React", "Automation", "AI", "REST APIs"],
        liveUrl: "#",
        githubUrl: "#",
        category: "software",
        year: "2026",
        role: "Full-Stack & AI Developer",
        status: "Prototype",
        challenge: "Managing repetitive daily communications, content planning, weather checks, and asset generation across disconnected tools.",
        solution: "Building a unified React dashboard connected to backend APIs to automate Gmail, social media scheduling, task planning, weather lookups, and AI image generation.",
        outcomes: [
            "Modular React frontend connected to workflow automation APIs",
            "Actively expanding conversational and image-generation features"
        ]
    }
];

export const galleryItems: GalleryItem[] = [
    {
        title: "Logo Design",
        category: "logo",
        description: "Professional logo for brand identity",
        image: "/images/graphics/logo_png.webp",
        icon: "palette"
    },
    {
        title: "Branding Logo",
        category: "logo",
        description: "Alternative branding concept",
        image: "/images/graphics/logo_jpg.webp",
        icon: "palette"
    },
    {
        title: "Fullstack Foundry",
        category: "logo",
        description: "Identity design for a tech collective",
        image: "/images/graphics/fullstack_foundry.webp",
        icon: "palette"
    },
    {
        title: "Birthday Card",
        category: "card",
        description: "Celebratory card for special occasions",
        image: "/images/graphics/birthday.webp",
        icon: "cake"
    },
    {
        title: "Success Card",
        category: "card",
        description: "Motivational card for achievements",
        image: "/images/graphics/success.webp",
        icon: "trophy"
    },
    {
        title: "Digital Skills",
        category: "poster",
        description: "Training poster for digital skills development",
        image: "/images/graphics/digitalskills.webp",
        icon: "laptop-code"
    },
    {
        title: "African Cup",
        category: "poster",
        description: "Cultural cup design with African themes",
        image: "/images/graphics/african_cup.webp",
        icon: "trophy"
    },
    {
        title: "African Heritage",
        category: "poster",
        description: "Traditional themed cultural poster",
        image: "/images/graphics/african.webp",
        icon: "palette"
    },
    {
        title: "Ajira Digital",
        category: "poster",
        description: "Professional poster for digital opportunities",
        image: "/images/graphics/ajira.webp",
        icon: "briefcase"
    },
    {
        title: "STVC Ajira",
        category: "poster",
        description: "Academic digital skills banner",
        image: "/images/graphics/stvcajira.webp",
        icon: "briefcase"
    },
    {
        title: "Training Banner",
        category: "poster",
        description: "Professional technical training announcement",
        image: "/images/graphics/training.webp",
        icon: "laptop-code"
    },
    {
        title: "System Dev",
        category: "infographic",
        description: "Infrastructure development flow chart",
        image: "/images/graphics/systemdev.webp",
        icon: "laptop-code"
    },
    {
        title: "Project Tracko",
        category: "ui",
        description: "Modern task management interface concept",
        image: "/images/graphics/projecttracko.webp",
        icon: "laptop-code"
    },
    {
        title: "Worship Event",
        category: "poster",
        description: "Spiritual and community gathering flyer",
        image: "/images/graphics/worship.webp",
        icon: "palette"
    },
    {
        title: "Portrait Design",
        category: "art",
        description: "High-fidelity digital portrait composition",
        image: "/images/graphics/alicia.webp",
        icon: "palette"
    },
    {
        title: "Modern Layout",
        category: "design",
        description: "Contemporary digital publication design",
        image: "/images/graphics/new.webp",
        icon: "palette"
    },
    {
        title: "Plum Branding",
        category: "logo",
        description: "Experimental fruit-themed branding",
        image: "/images/graphics/plum.webp",
        icon: "palette"
    },
    {
        title: "Vector Abstract",
        category: "art",
        description: "Clean mathematical vector illustration",
        image: "/images/graphics/graphic1.webp",
        icon: "palette"
    },
    {
        title: "Floral Art",
        category: "art",
        description: "Nature-inspired pattern design",
        image: "/images/graphics/flower.webp",
        icon: "palette"
    },
    {
        title: "Elite Composition",
        category: "design",
        description: "Mixed media digital artwork",
        image: "/images/graphics/designer_1.webp",
        icon: "palette"
    },
    {
        title: "Social Branding",
        category: "branding",
        description: "LinkedIn-optimized professional identity",
        image: "/images/graphics/linkedin.webp",
        icon: "briefcase"
    }
];

export const pricing: PricingTier[] = [
    {
        plan: "Starter",
        price: "Ksh 15,000+",
        basePriceKes: 15000,
        description: "Essential foundation for a fast, professional online presence.",
        features: ["Up to 5 responsive pages", "Contact & WhatsApp integration", "Mobile-first layout", "Basic security & SSL setup"],
        popular: false
    },
    {
        plan: "Business",
        price: "Ksh 30,000+",
        basePriceKes: 30000,
        description: "Dynamic websites designed to grow traffic and inquiries.",
        features: ["Up to 10 pages", "CMS / admin panel integration", "On-page SEO setup", "Analytics integration"],
        popular: true
    },
    {
        plan: "Commerce",
        price: "Ksh 60,000+",
        basePriceKes: 60000,
        description: "Custom platforms with payments, automation, and branding.",
        features: ["Custom UI/UX & brand styling", "E-commerce & M-Pesa checkout", "Advanced SEO & performance", "Maintenance & support"],
        popular: false
    },
    {
        plan: "Enterprise",
        price: "Ksh 100,000+",
        basePriceKes: 100000,
        description: "Tailored software systems, portals, and digital transformation.",
        features: ["Custom full-stack software", "Role-based portals & dashboards", "API integrations & deployment", "Dedicated strategy & training"],
        popular: false
    }
];

export const blogPosts: BlogPost[] = [
    {
        slug: "modern-web-design-trends-2025",
        title: "Modern Web Design Trends 2025",
        excerpt: "Discover the latest trends in web design shaping responsive, high-converting digital products.",
        category: "webdev",
        date: "Dec 30, 2025",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800",
        content: `
            <p class="mb-6">The digital landscape is evolving at a breakneck pace. Modern web design focuses on faster, clearer, and more interactive experiences that serve real users on mobile and desktop alike. Here are the key patterns shaping great interfaces today.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">1. Bento Grids & Modular Layouts</h3>
            <p class="mb-6">Inspired by dashboard UIs, bento grids offer a structured yet flexible way to organize complex content. They provide a clear visual hierarchy and adapt naturally to mobile viewports.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">2. Theme-Adaptive Dark & Light Modes</h3>
            <p class="mb-6">High-contrast dark and light themes aren't just aesthetic perks; respecting system preferences improves readability in every environment while preserving brand accents.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">3. Purposeful Motion</h3>
            <p class="mb-6">Thoughtful micro-interactions guide attention and confirm actions without slowing down navigation — always honoring reduced-motion accessibility settings.</p>
        `
    },
    {
        slug: "mastering-color-theory",
        title: "Mastering Color Theory",
        excerpt: "Learn how to choose cohesive palettes that establish trust, readability, and strong visual hierarchy.",
        category: "design",
        date: "Dec 25, 2025",
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
        content: `
            <p class="mb-6">Color is more than decoration — it's a practical communication tool. Understanding contrast, hierarchy, and color psychology helps your designs feel intentional and readable.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">The 60-30-10 Rule</h3>
            <p class="mb-6">A reliable ratio for balanced palettes: 60% dominant surface color, 30% secondary support tone, and 10% accent color for primary actions and key highlights.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">Contrast & Psychology</h3>
            <p class="mb-6">Pair brand intent with WCAG contrast ratios. Blue conveys reliability, crimson brings energy and focus, and green reinforces confirmation and growth — always checking text readability on both light and dark surfaces.</p>
        `
    },
    {
        slug: "building-scalable-apis-with-nodejs",
        title: "Building Scalable APIs with Node.js",
        excerpt: "A practical guide to structuring Express applications for maintainability, performance, and clean growth.",
        category: "tutorial",
        date: "Dec 31, 2025",
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800",
        content: `
            <p class="mb-6">Scalability starts with clean boundaries. How you organize routes, business logic, and data access determines how fast you can ship new features without breaking existing ones.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">Layered Architecture</h3>
            <p class="mb-6">Avoid dumping everything inside route handlers. Separate concerns into <strong>Controllers</strong> (HTTP input/output), <strong>Services</strong> (business rules), and <strong>Repositories</strong> (database queries) so every layer stays easy to test and evolve.</p>

            <h3 class="text-2xl font-black uppercase mb-4 text-primary-600">Caching & Rate Limiting</h3>
            <p class="mb-6">The fastest query is the one you skip. Caching read-heavy endpoints, validating request payloads, and adding rate limits protects both your database and user experience under load.</p>
        `
    }
];
