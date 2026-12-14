import SectionHeadingProps from "../_types/sectionHeading";


const expData = {
    heading: [{
        word: "Experience",
        tone: "primary"
    },
    ] as SectionHeadingProps[],

    work: {
        organisations: [
            {
                logo: {
                    name: "MVM – My Virtual Mate Logo",
                    src: "/companies/MVM_Logo.svg"
                },
                name: "MVM – My Virtual Mate",
                designation: {
                    text: "Junior Full Stack Developer",
                    colour: "text-[#E5B84B]"
                },
                current: true,
                location: "Melbourne, Australia • Remote ",
                duration: "Nov 2026 - Present",
                description: ["Developed a multi-provider AI integration system for a global talent management platform, supporting multiple provider accounts, automatic failover, and dynamically fetched model pricing for resume parsing, applicant analysis, and candidate- job matching.",
                    "Built a centralized candidate management system featuring screened talent pools, cross-entity duplicate detection, RBAC, legacy Excel migration, and lifecycle tracking of interview outcomes, compensation expectations, and future hiring suitability.",
                    "Contributed to a comprehensive workforce operations platform covering staff and contractor onboarding, compliance verification, client management, automated shift scheduling and allocation, dynamic pricing, timesheets, and incident management.",
                    "Developed SEO-optimized, high-performance SSR pages for B2B client-facing websites, focusing on search visibility, content strategy, conversion - focused CTAs, FAQs, and user - centric experiences."
                ],
                type: "work"
            },
            {
                logo: {
                    name: "IIT Madras Logo",
                    src: "/companies/IIT_Madras_Logo.svg"
                },
                name: "Sudha Gopalakrishnan Brain Centre (SGBC), IIT Madras",
                designation: {
                    text: "Full Stack Development Intern",
                    colour: "text-[#E8909D]"
                },
                current: false,
                location: "Chennai, India • Onsite ",
                duration: "Nov 2026 - Dec 2026",
                description: ["Contributed to Apollo2 – HumanBrain, a brain research platform for capturing, organizing, and managing longitudinal human brain imaging datasets.",
                    "Developed interactive brain visualization, annotation, and editing workflows, enabling researchers to annotate specific brain regions and analyze imaging data through CSV exports.",
                    "Built collaborative workflows connecting lab researchers, brain annotators, neuroscientists, and engineering teams throughout the brain imaging and research pipeline.",
                ],
                type: "work"
            },
            {
                logo: {
                    name: "Vehiculr Logo",
                    src: "/companies/Vehiculr_Logo.svg"
                },
                name: "VEHICULR",
                designation: {
                    text: "SDE(FullStack) Intern",
                    colour: "text-blue-400"
                },
                current: false,
                location: "Bangalore, India • Remote ",
                duration: "Jan 2026 - Dec 2026",
                description: ["Built a vehicle listing platform serving owners and businesses across India, featuring search, filters, and service booking flows.",
                    "Developed an admin panel with RBAC across 4 user roles for managing listings, users, and service workflows.",
                    "Designed 25+ REST APIs with MongoDB and mobile-first React.js frontends; query optimization made dashboards load 70% faster.",
                ],
                type: "work"
            },
            {
                logo: {
                    name: "Lemon Studios Logo",
                    src: "/companies/Lemon_Studios_Logo.svg"
                },
                name: "LEMON STUDIOS",
                designation: {
                    text: "FullStack Intern",
                    colour: "text-yellow-200"
                },
                current: false,
                location: "Kolkata, India • Remote ",
                duration: "Feb 2026 - Aug 2026",
                description: ["Built and shipped 6 client products (web apps, a mobile app, brand websites) end to end, from database schema and REST APIs to AWS deployment.",
                    "Integrated 2 payment gateways (Razorpay, Stripe), 2 AI providers (OpenAI, Gemini), and secure video sessions across Next.js, React, and React Native apps.",
                    "Converted Figma designs into responsive Next.js and Tailwind CSS interfaces; designed PostgreSQL schemas with Prisma and Supabase backends for web and mobile apps.",
                ],
                type: "work"
            },
            {
                logo: {
                    name: "HelioWeb Logo",
                    src: "/companies/Helio_Web_Logo.svg"
                },
                name: "HELIO WEB",
                designation: {
                    text: "Web Developer Intern",
                    colour: "text-red-400"
                },
                current: false,
                location: "Texas, US • Remote ",
                duration: "May 2025 - Jul 2025",
                description: ["Built student registration, parent dashboard, and admin views for Raising Right, a pre-school student management portal, using React, Node.js, Express.js, and MongoDB.",
                    "Developed a multi-step form with partial student entry and a parent-side flow to complete details; created a responsive React and Tailwind CSS UI for 3 product pages.",
                    "Developed secure REST APIs on MongoDB with JWT auth and S3 media uploads, cutting data retrieval time by 25% through query optimization.",
                ],
                type: "work"
            }
        ]
    },

    education: {
        organisations: [
            {
                logo: {
                    name: "BITS Pilani Logo",
                    src: "/companies/BITS_Pilani_Logo.svg"
                },
                name: "Birla Institute of Technology and Science, Pilani",
                degree: "BSc. Computer Science",
                location: "Hyderabad, India",
                duration: "Aug 2024 - Jul 2027",
                classes: ["Data Structures & Algorithms", "Operating Systems", "Computer Networks", "Database Management Systems", "Object-Oriented Programming"],
                type: "education"
            }
        ]
    }
}

export default expData;