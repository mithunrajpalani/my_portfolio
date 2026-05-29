export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  demo: string;
  github: string;
  accentTitle?: string;
  cardBg?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  issuerLogo: string;
  category: string;
  credentialId: string;
  description: string;
  image: string;
  verifyUrl: string;
}

export const portfolioConfig = {
  name: "Mithun Raj",
  initials: "MRP",
  roles: ["Full Stack Developer", "Creative Coder", "Data Scientist", "Data Analyst"],
  tagline: "Building digital experiences that merge art with technology.",
  city: "San Francisco",
  bio: "I am a passionate developer dedicated to creating immersive and performant web applications. With a focus on modern tech stacks and creative interfaces, I strive to push the boundaries of what's possible on the web.",
  accentColor: "#6c63ff",
  avatar: "/images/MRP.HEIC", // Relative to public folder
  skills: {
    programming: ["Python", "Java", "Flutter", "C", "React", "R"],
    mobile: ["HTML", "CSS", "Flutter", "Xcode", "Android Studio"],
    database: ["MySQL", "Supabase", "Mongo DB"],
    coreCS: ["Machine Learning", "Data Structures", "OOPS", "SDLC", "AI", "Visualization"],
    tools: ["VS Code", "Git", "Canva", "Vercel", "GCLOUD", "RStudio"],
    softSkills: ["Problem solving", "Communication", "Team work", "Critical thinking"],
  },
  projects: [
    {
      title: "ice Berg Website",
      category: "Website Design",
      description: "A high-performance trading application with real-time analytics and seamless Web3 integration for modern traders.",
      tags: ["Typescript", "HTML"],
      image: "/images/iceberg_website.png",
      demo: "https://iceberg-icecream.vercel.app/",
      github: "https://github.com/mithunrajpalani/iceberg-website.git",
      cardBg: "#0d0d10",
    },
    {
      title: "Billing Website",
      category: "Web Application",
      description: "A minimalist redesign focusing on typography and grid systems, pushing the boundaries of classic Swiss design.",
      tags: ["Python", "HTML", "CSS"],
      image: "/images/billing.png",
      demo: "https://example.com",
      github: "https://github.com/mithunrajpalani/billing_website.git",
      cardBg: "#141820",
    },
    {
      title: "Diceo",
      category: "Mobile App",
      description: "Complex data visualization and management dashboard with real-time telemetry and predictive insights.",
      tags: ["Dart", "C", "Flutter"],
      image: "/images/diceo.png",
      demo: "https://example.com",
      github: "https://github.com/mithunrajpalani/diceo.git",
      cardBg: "#111111",
    },
    {
      title: "Expense Tracker",
      category: "Mobile APp",
      description: "A comprehensive design system for a tech startup, ensuring visual consistency across all digital touchpoints.",
      tags: ["HTML", "C++", "Dart"],
      image: "/images/expense.png",
      demo: "https://example.com",
      github: "https://github.com/mithunrajpalani/expense-tracker.git",
      cardBg: "#0f1520",
    },
    {
      title: "E-commerce Platform",
      category: "Full Stack",
      description: "Scalable e-commerce solution with integrated payment systems and dynamic inventory management.",
      tags: ["Next.js", "Stripe", "PostgreSQL"],
      image: "/images/projects/ecommerce.jpg",
      demo: "https://example.com",
      github: "https://github.com/mithunrajpalani",
      cardBg: "#141210",
    }

  ] as Project[],
  certificates: [
    {
      title: "Microsoft Azure AI Fundamentals",
      issuer: "Microsoft",
      issuerLogo: "/images/Azure_Certificate.jpg",
      category: "AI",
      credentialId: "AWS-12345-XYZ",
      description: "Gained foundational knowledge in cloud computing, cloud services, and deployment concepts using Microsoft Azure. Developed an understanding of scalable cloud infrastructure, security, and resource management.",
      image: "/images/Azure_Certificate.jpg",
      verifyUrl: "https://aws.amazon.com/verification"
    },
    {
      title: "Python for Data Visualization",
      issuer: "VIT",
      issuerLogo: "/images/certs/google.png",
      category: "Data Visualization",
      credentialId: "GUX-98765-ABC",
      description: "Gained hands-on experience using Python libraries for data analysis and visualization. Learned to create clear, data-driven visual representations to uncover trends and insights.",
      image: "/images/VAC_Certificate.jpg",
      verifyUrl: "https://google.com/verification"
    },
    {
      title: "Cyber Security Certificate",
      issuer: "Deloitte",
      issuerLogo: "/images/certs/meta.png",
      category: "Cyber Security",
      credentialId: "META-45678-DEF",
      description: "Learned essential cybersecurity concepts including threat detection, network security, data protection, and risk management. Built awareness of security practices to safeguard digital systems and information.",
      image: "/images/Deloitte_Cyber.jpg",
      verifyUrl: "https://meta.com/verification"
    },
    {
      title: "Data Analytics Certificate",
      issuer: "Deloitte",
      issuerLogo: "/images/certs/google.png",
      category: "Data Analytics",
      credentialId: "TF-34567-GHI",
      description: "Developed practical skills in data analysis, business insights, and problem-solving using analytical approaches. Gained experience in interpreting datasets to support informed decision-making.",
      image: "/images/Deloitte_Analysis.jpg",
      verifyUrl: "https://tensorflow.org/verification"
    },
    {
      title: "Gemini Certified Student",
      issuer: "Google",
      issuerLogo: "/images/certs/udemy.png",
      category: "AI Skills",
      credentialId: "UC-12345-JKL",
      description: "Explored generative AI concepts, prompt engineering, and practical AI applications using Gemini technologies. Strengthened understanding of intelligent systems and AI-driven productivity tools.",
      image: "/images/Gemini_AI.jpg",
      verifyUrl: "https://udemy.com/verification"
    },
    {
      title: "Data Visualization Specialization",
      issuer: "TATA",
      issuerLogo: "/images/certs/calarts.png",
      category: "Data Visualization",
      credentialId: "CAL-56789-MNO",
      description: "Learned techniques to transform raw data into meaningful visual insights using charts, dashboards, and storytelling principles. Improved ability to communicate complex information effectively through visualization.",
      image: "/images/TATA_Certificate.jpg",
      verifyUrl: "https://coursera.org/verification"
    }
  ] as Certificate[],
  social: {
    github: "https://github.com/mithunrajpalani",
    linkedin: "https://www.linkedin.com/in/mithun-raj-p-369d7s12",
    email: "mithunrajpalani@gmail.com",
    mobile: "+91 9346091932", // Update with your actual mobile number
  },
};
