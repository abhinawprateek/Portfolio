import { Code2, Server, Database, Wrench, ShieldCheck, Cpu, Layout, Zap, Cloud, Laptop, Award } from 'lucide-react';

export const portfolioData = {
  hero: {
    name: "Abhinaw Singh",
    role: "Full Stack Software Engineer",
    shortIntro: "Engineered scalable, responsive web applications and robust backend systems using modern technologies. Focused on delivering high-performance, maintainable software solutions.",
    resumeUrl: "/resume.pdf", 
  },
  about: {
    background: "I am a dedicated Full Stack Software Engineer bridging the gap between elegant user interfaces and robust backend architectures. With a strong foundation in modern JavaScript frameworks and object-oriented programming, I specialize in translating complex business requirements into scalable technical solutions.",
    goals: "My objective is to architect impactful digital products that solve real-world problems. I continuously adapt to new technologies and architectural patterns to optimize system performance, security, and overall user experience.",
    passion: "Having cultivated an analytical problem-solving mindset through rigorous algorithmic challenges, I thrive in environments that demand critical thinking, clean code principles, and collaborative engineering excellence.",
    image: "/profile.jpg"
  },
  stats: [
    { label: "Full-Stack Applications Built", value: "5+" },
    { label: "Technologies Mastered", value: "12+" },
    { label: "Algorithmic Problems Solved", value: "300+" },
    { label: "Commits & Contributions", value: "500+" }
  ],
  capabilities: [
    {
      title: "Full-Stack Architecture",
      description: "Designing and implementing comprehensive end-to-end web applications with decoupled, stateful frontend clients and robust backend microservices.",
      icon: Database
    },
    {
      title: "UI/UX Engineering",
      description: "Crafting highly responsive, accessible, and intuitive user interfaces utilizing modern CSS frameworks, animations, and component-driven architecture.",
      icon: Layout
    },
    {
      title: "API Design & Integration",
      description: "Developing secure RESTful APIs and seamlessly integrating third-party systems, webhooks, and complex relational/NoSQL database schemas.",
      icon: Cpu
    },
    {
      title: "Security & Authentication",
      description: "Implementing robust JWT-based authentication, role-based access control, secure session management, and mitigating common web vulnerabilities.",
      icon: ShieldCheck
    }
  ],
  skills: [
    {
      category: "Frontend",
      icon: Code2,
      technologies: ["React.js", "Next.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5/CSS3"]
    },
    {
      category: "Backend",
      icon: Server,
      technologies: ["Node.js", "Express.js", "Java", "C++", "Python", "Socket.io"]
    },
    {
      category: "Databases",
      icon: Database,
      technologies: ["MongoDB", "MySQL", "MS SQL Server", "Mongoose", "Prisma"]
    },
    {
      category: "Tools & DevOps",
      icon: Wrench,
      technologies: ["Git", "GitHub", "AWS", "Kubernetes", "Postman", "Vite"]
    }
  ],
  projects: [
    {
      title: "Artfolio",
      shortDescription: "A comprehensive platform engineered for artists to securely showcase portfolios and manage projects dynamically.",
      problem: "Artists lacked a centralized, secure, and visually appealing medium to host their portfolios dynamically without deep technical knowledge.",
      solution: "Developed a scalable React and Node.js application utilizing MongoDB for flexible content management and JWT for stateful security.",
      highlights: ["Engineered scalable RESTful APIs", "Implemented secure HTTP-only cookies", "Optimized Cloudinary image delivery pipeline"],
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      githubUrl: "https://github.com/abhinawprateek/Artfolio",
      liveUrl: "#"
    },
    {
      title: "Online Mentor Platform",
      shortDescription: "A full-stack mentor–mentee ecosystem featuring real-time messaging, analytics, and session scheduling.",
      problem: "Mentorship processes were disorganized, lacking structured goal tracking and secure real-time communication channels.",
      solution: "Architected a custom PHP/MySQL backend system interfacing with a responsive Tailwind CSS frontend to facilitate structured mentorship.",
      highlights: ["Implemented bcrypt password hashing", "Engineered real-time chat with WebSockets", "Designed comprehensive analytics dashboards"],
      tech: ["PHP", "MySQL", "HTML", "Tailwind CSS", "WebSockets"],
      githubUrl: "https://github.com/abhinawprateek/Online-mentor-platform",
      liveUrl: "#"
    },
    {
      title: "NotesApp",
      shortDescription: "An advanced React note-taking application optimized for personal productivity and seamless state management.",
      problem: "Users required a fast, client-side persistent note manager capable of handling complex filtering and categorizations without latency.",
      solution: "Developed a highly responsive Single Page Application (SPA) leveraging advanced React Hooks and localStorage for instant data persistence.",
      highlights: ["Engineered custom filtering logic", "Implemented undo-delete caching mechanisms", "Designed interactive toast notification systems"],
      tech: ["React", "Tailwind CSS", "LocalStorage API"],
      githubUrl: "https://github.com/abhinawprateek/NotesApp",
      liveUrl: "#"
    },
    {
      title: "Personal Expense Tracker",
      shortDescription: "A secure desktop Java application designed for category-wise financial logging and analytical monthly summaries.",
      problem: "Individuals struggled to securely track daily expenses locally without relying on cloud-based subscription services.",
      solution: "Built an object-oriented Java Swing application tightly coupled with an optimized MySQL database for robust local tracking.",
      highlights: ["Optimized database schemas via prepared statements", "Implemented budget threshold alerts", "Engineered secure session authentication"],
      tech: ["Java", "MySQL", "Java Swing", "JDBC"],
      githubUrl: "https://github.com/abhinawprateek/Personal-Expense-Tracker",
      liveUrl: "#"
    },
    {
      title: "CrowdfundIt",
      shortDescription: "A decentralized-style crowdfunding frontend interface designed for driving user engagement in funding campaigns.",
      problem: "Campaigns needed an accessible, highly interactive interface to drive donor conversions.",
      solution: "Engineered a performant vanilla JavaScript and CSS frontend emphasizing seamless DOM-manipulation and responsive design.",
      highlights: ["Optimized DOM manipulation rendering", "Implemented responsive CSS Grid architectures", "Engineered interactive micro-animations"],
      tech: ["HTML5", "CSS3", "JavaScript (ES6+)"],
      githubUrl: "https://github.com/abhinawprateek/Crowdfundit",
      liveUrl: "#"
    }
  ],
  impacts: [
    {
      title: "Architecting Scalable Auth Systems",
      context: "Implemented robust JWT and session-based authentication architectures across multiple full-stack applications, ensuring zero unauthorized data access while maintaining seamless user experiences.",
      icon: Zap
    },
    {
      title: "Optimizing Database Performance",
      context: "Designed normalized relational schemas in MySQL and flexible document models in MongoDB. Utilized indexing and prepared statements to reduce query latency and prevent SQL injection vulnerabilities.",
      icon: Database
    },
    {
      title: "Engineering Real-time Data Flows",
      context: "Developed real-time communication channels utilizing WebSockets and engineered complex React state management solutions to ensure UI synchronization without unnecessary network overhead.",
      icon: Code2
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology in Comp. Science",
      institution: "Lovely Professional University, Phagwara, Punjab",
      duration: "Aug 2023 - Present",
      score: "CGPA: 7.44"
    },
    {
      degree: "Intermediate (PCM)",
      institution: "Sant Atulanand Residential Academy, Varanasi, UP",
      duration: "Apr 2021 - Mar 2022",
      score: "Percentage: 81%"
    },
    {
      degree: "Matriculation",
      institution: "Sant Atulanand Residential Academy, Varanasi, UP",
      duration: "Apr 2019 - Mar 2020",
      score: "Percentage: 91%"
    }
  ],
  certifications: [
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "Sep 2025",
      description: "Intensive study of cloud architectures, virtualization, and distributed systems scaling.",
      skills: ["Cloud Architecture", "AWS", "Virtualization"],
      link: "https://drive.google.com/file/d/11S_qrqZRHwq1c-2Vig52sg2Fqsd-3igJ/view",
      icon: Cloud
    },
    {
      title: "Java Maestro",
      issuer: "Lovely Professional University",
      date: "Jul 2025",
      description: "Hands-on training focusing on Java Swing, object-oriented concepts, and GUI building workflows.",
      skills: ["Java Swing", "OOP", "GUI Development"],
      link: "https://drive.google.com/file/d/1MWUu2Lx7QkGeRNP7sGauHsLUiTpeVL2r/view",
      icon: Laptop
    },
    {
      title: "Machine Learning with Python",
      issuer: "Infosys",
      date: "Feb 2024",
      description: "Comprehensive exploration of scalable machine learning algorithms and data preprocessing.",
      skills: ["Python", "Machine Learning", "Data Analysis"],
      link: "https://www.linkedin.com/posts/abhinaw-singh-648518283_activity-7161392596081139712-eTCj/?utm_source=share&utm_medium=member_desktop",
      icon: Code2
    }
  ],
  contact: {
    email: "abhinavsingh78841@gmail.com",
    github: "https://github.com/abhinawprateek/",
    linkedin: "http://www.linkedin.com/in/abhinaw-singh"
  }
};
