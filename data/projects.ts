export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  tags: string[];
  color: string;
  link: string;
  github: string;
  features: string[];
  year: string;
};

export const projects: Project[] = [
  {
    slug: "job-finder",
    title: "Job-Finder",
    subtitle: "DNTU JOBS",
    category: "Full Stack",
    description:
      "A comprehensive job portal built for Dong Nai Technology University. Features job listings, applications, employer dashboard, and real-time notifications.",
    longDescription:
      "Job-Finder is a full-featured job portal designed specifically for Dong Nai Technology University (DNTU). The platform connects students and alumni with employers, providing a seamless experience for job searching, application management, and recruitment. Built with C# MVC and .NET framework, the system handles complex business logic including role-based access control, real-time notifications, and advanced search filtering. The database is powered by SQL Server with optimized queries for fast performance even with large datasets.",
    image: "/images/JobFinder/JobFinder3.png",
    gallery: [
      "/images/JobFinder/jobfinder1.png",
      "/images/JobFinder/Jobfinder2.png",
      "/images/JobFinder/JobFinder3.png",
      "/images/JobFinder/JobFinder4.png",
      "/images/JobFinder/JobFinder5.png",
      "/images/JobFinder/JobFinder6.png",
      "/images/JobFinder/JobFinder7.png",
      "/images/JobFinder/JobFinder8.png",
      "/images/JobFinder/JobFinder9.png",
      "/images/JobFinder/JobFinder10.png",
      "/images/JobFinder/JobFinder11.png",
      "/images/JobFinder/JobFinder12.png",
    ],
    tags: ["C# MVC", ".NET", "SQL Server", "Bootstrap"],
    color: "#10b981",
    link: "#",
    github: "https://github.com/thaypanyasak",
    features: [
      "Job listing & advanced search with filters",
      "User registration & profile management",
      "Employer dashboard with applicant tracking",
      "Real-time notifications system",
      "Resume upload & management",
      "Admin panel for content moderation",
      "Responsive design with Bootstrap",
      "Role-based access control (Student, Employer, Admin)",
    ],
    year: "2024",
  },
  {
    slug: "thayshop",
    title: "ThayShop",
    subtitle: "React Native App",
    category: "Mobile App",
    description:
      "E-commerce mobile application built with React Native. Features product catalog, cart management, and smooth animations.",
    longDescription:
      "ThayShop is a modern e-commerce mobile application built from the ground up using React Native. The app provides a smooth, native-like shopping experience on both iOS and Android platforms. It features a beautiful product catalog with categories, a seamless cart management system powered by Redux for state management, and integration with a Node.js backend API. The MongoDB database stores product information, user data, and order history. Special attention was given to smooth animations and transitions throughout the app.",
    image: "/images/ReactNativeProject.png",
    gallery: ["/images/ReactNativeProject.png"],
    tags: ["React Native", "Redux", "Node.js", "MongoDB"],
    color: "#06b6d4",
    link: "#",
    github: "https://github.com/thaypanyasak",
    features: [
      "Cross-platform (iOS & Android)",
      "Product catalog with category filtering",
      "Shopping cart with Redux state management",
      "User authentication & profile",
      "Order history & tracking",
      "Smooth animations & transitions",
      "Push notifications",
      "RESTful API integration with Node.js backend",
    ],
    year: "2024",
  },
  {
    slug: "qrthayz",
    title: "QRThayz",
    subtitle: "Next.js QR Generator",
    category: "Web App",
    description:
      "QR code generator application built with Next.js. Generate, customize, and download QR codes with various styles and colors.",
    longDescription:
      "QRThayz is a sleek and powerful QR code generator built with Next.js and TypeScript. The application allows users to generate QR codes from any text or URL, customize them with various colors, styles, and patterns, and download them in multiple formats. The UI is built with Tailwind CSS for a modern, responsive design. The app features real-time preview as users customize their QR codes, making the process intuitive and fun.",
    image: "/images/NextJSProject.png",
    gallery: ["/images/NextJSProject.png"],
    tags: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    color: "#8b5cf6",
    link: "#",
    github: "https://github.com/thaypanyasak",
    features: [
      "Generate QR codes from text or URLs",
      "Customize colors, patterns & styles",
      "Real-time preview while editing",
      "Download in PNG, SVG & PDF formats",
      "Responsive design with Tailwind CSS",
      "Dark mode support",
      "History of generated QR codes",
      "Share QR codes directly",
    ],
    year: "2024",
  },
  {
    slug: "thayzshop",
    title: "ThayzShop",
    subtitle: "E-commerce Platform",
    category: "Full Stack",
    description:
      "Full-featured e-commerce platform with product management, shopping cart, payment integration, and admin dashboard.",
    longDescription:
      "ThayzShop is a comprehensive e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js). The platform provides a complete online shopping experience with features including product browsing with advanced filtering, a shopping cart system, secure checkout with payment gateway integration, and an admin dashboard for managing products, orders, and users. The React frontend delivers a fast, single-page application experience with smooth transitions.",
    image: "/images/Ecommerce.png",
    gallery: ["/images/Ecommerce.png"],
    tags: ["React", "Node.js", "Express", "MongoDB"],
    color: "#f59e0b",
    link: "#",
    github: "https://github.com/thaypanyasak",
    features: [
      "Product catalog with search & filters",
      "Shopping cart & wishlist",
      "Secure checkout with payment integration",
      "User authentication with JWT",
      "Admin dashboard for product & order management",
      "Order tracking & history",
      "Product reviews & ratings",
      "Responsive design for all devices",
    ],
    year: "2023",
  },
];
