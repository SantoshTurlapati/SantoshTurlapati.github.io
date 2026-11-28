export interface Project {
    id: number;
    number: string;
    title: string;
    subtitle: string;
    description: string;
    problem: string;
    solution: string;
    features: string[];
    technologies: string[];
    image: string;
    imageFit?: 'cover' | 'contain';
    github: string;
    liveDemo: string;
    color: string;
    status: 'Completed' | 'Basic Working' | 'In Progress';
    ownership: 'Individual' | 'Team';
}

export const projects: Project[] = [
    {
        id: 1, number: '01', title: 'AI Smart Parking System',
        subtitle: 'Role-based parking and slot management platform',
        description: 'A parking management application with separate Customer, Parking Owner, and Admin experiences. The current version focuses on the core parking workflow; AI capabilities are planned but are not implemented yet.',
        problem: 'Finding and managing parking spaces can be time-consuming, while manual slot and booking management makes it difficult for customers and parking operators to coordinate.',
        solution: 'Built the core web application with role-based access and parking workflows, with a roadmap to add intelligent parking capabilities in a future iteration.',
        features: ['Customer, Owner and Admin roles', 'Parking location management', 'Slot and booking workflow', 'Role-based dashboards'],
        technologies: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        image: '/projects/smart-parking.png', github: 'https://github.com/SantoshTurlapati/AI-Smart-Parking-System', liveDemo: '',
        color: '#8b9cff', status: 'Basic Working', ownership: 'Individual',
    },
    {
        id: 2, number: '02', title: 'CampusX360',
        subtitle: 'Multi-role college management platform',
        description: 'A real-world college management platform designed around six role-based portals for students, faculty, HODs, the Principal, CEO, and Admin. Both frontend and backend have been developed; the project is still in progress.',
        problem: 'College operations and academic information are often spread across separate systems, making it harder for stakeholders to access the information relevant to their roles.',
        solution: 'Developing a unified platform with role-specific access and academic workflows, including attendance, marks, and student performance tracking.',
        features: ['Six role-based portals', 'Attendance management', 'Marks and academic tracking', 'Student, faculty and administration workflows'],
        technologies: ['React', 'TypeScript', 'Java', 'Spring Boot'],
        image: '/projects/campusx360-hod.png', github: '', liveDemo: '', color: '#38c9b8', status: 'In Progress', ownership: 'Individual',
    },
    {
        id: 3, number: '03', title: 'Resources',
        subtitle: 'Learning resources accessible from anywhere',
        description: 'An individual project focused on making useful learning materials accessible to anyone, from anywhere. The planned resource areas include study notes, PDFs, programming resources, and interview preparation.',
        problem: 'Students often need to search across multiple places to find study materials and programming or interview-preparation resources.',
        solution: 'Building a central place to organise and access learning resources across different study and career-preparation topics.',
        features: ['Study materials and notes', 'PDFs and learning documents', 'Programming resources', 'Interview preparation'],
        technologies: ['Web Development'],
        image: '/projects/resources-preview.png', github: '', liveDemo: '', color: '#d49bff', status: 'In Progress', ownership: 'Individual',
    },
    {
        id: 4, number: '04', title: 'FarmChainX',
        subtitle: 'Agricultural product traceability concept',
        description: 'A team project exploring agricultural traceability, with product journeys that can be followed from farm through the supply chain. The project is under development and its main features are not yet complete.',
        problem: 'It can be difficult for customers and supply-chain participants to understand where agricultural products come from and how they move through distribution.',
        solution: 'Working on a role-based traceability experience with product records and QR-based product journey information.',
        features: ['Farmer, Distributor and Retailer roles', 'Product records', 'QR-based product verification concept', 'Supply-chain journey tracking'],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Chart.js'],
        image: '/projects/farmchainx.png', github: 'https://github.com/SantoshTurlapati/FarmaChainX', liveDemo: '',
        color: '#72c99b', status: 'In Progress', ownership: 'Team',
    },
    {
        id: 5, number: '05', title: 'FoodShare',
        subtitle: 'Food donation and redistribution platform',
        description: 'A team-built platform concept connecting food donors, NGOs, shelters, and volunteers to support food redistribution. The project is completed, although its deployment is not currently reliable.',
        problem: 'Surplus food and community food needs can go unconnected when donors and organisations lack a shared coordination channel.',
        solution: 'Created a platform concept to help donors and community organisations coordinate food donations and redistribution.',
        features: ['Donor and organisation workflows', 'Volunteer coordination concept', 'Food donation listings', 'Responsive web interface'],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'SQLite'],
        image: '/projects/foodshare.png', imageFit: 'contain', github: 'https://github.com/SantoshTurlapati/foodshare', liveDemo: '',
        color: '#f2a66f', status: 'Completed', ownership: 'Team',
    },
    {
        id: 6, number: '06', title: 'FoodHub',
        subtitle: 'Community food-sharing platform',
        description: 'A completed team project for a food-sharing community, designed around different participant roles and a modern web interface.',
        problem: 'Food-sharing initiatives need a structured way for different participants to coordinate and manage their activities.',
        solution: 'Built a role-oriented food-sharing platform with a modern frontend and a cloud-backed application workflow.',
        features: ['Multi-role user experience', 'Food-sharing workflows', 'Responsive interface', 'Community-focused platform'],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Convex'],
        image: '/projects/foodhub.png', github: 'https://github.com/SantoshTurlapati/food-hub', liveDemo: '',
        color: '#f2c66d', status: 'Completed', ownership: 'Team',
    },
    {
        id: 7, number: '07', title: 'Portech',
        subtitle: 'Frontend project generator and preview experience',
        description: 'An individual frontend project built with HTML, CSS, and JavaScript. It was recognised with a Top 2 position in a college management hackathon.',
        problem: 'Creating and previewing a simple project website can involve repetitive setup and formatting work.',
        solution: 'Created a browser-based interface for entering project details, previewing website layouts, and exporting project information.',
        features: ['Project input form', 'Website layout previews', 'PDF export', 'Responsive frontend interactions'],
        technologies: ['HTML', 'CSS', 'JavaScript'],
        image: '/projects/portech.png', github: 'https://github.com/SantoshTurlapati/Portech1', liveDemo: 'https://santoshturlapati.github.io/Portech1/',
        color: '#e58bb7', status: 'Completed', ownership: 'Individual',
    },
    {
        id: 8, number: '08', title: 'Treasure Hunt Game',
        subtitle: 'Java console-based game',
        description: 'A completed individual Java project built as a console-based treasure hunt game.',
        problem: 'A small programming project to practise Java fundamentals and interactive console logic.',
        solution: 'Implemented a text-based game experience using Java.',
        features: ['Console-based gameplay', 'Java programming practice'],
        technologies: ['Java'],
        image: '/projects/treasure-hunt.png', github: 'https://github.com/SantoshTurlapati/TreasureHuntGame', liveDemo: '',
        color: '#8eb8ee', status: 'Completed', ownership: 'Individual',
    },
];
