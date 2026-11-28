export interface Experience {
    id: number; organization: string; role: string; duration: string; description: string; skills: string[]; certificate: string; type: 'internship' | 'training' | 'education';
}

export const experiences: Experience[] = [
    { id: 1, organization: 'Narasaraopeta Engineering College', role: 'B.Tech — Computer Science and Engineering', duration: 'Currently in 3rd Year', description: 'Pursuing an undergraduate degree in Computer Science and Engineering. Previous-year CGPA: 8.55/10.', skills: ['Computer Science', 'Software Development', 'Problem Solving'], certificate: '', type: 'education' },
    { id: 2, organization: 'Prodigy InfoTech', role: 'Full Stack Web Development Intern', duration: 'Duration not provided', description: 'Worked on full stack web development projects, building responsive and dynamic web applications using modern technologies. Gained hands-on experience in front-end and back-end development.', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'], certificate: '', type: 'internship' },
    { id: 3, organization: 'Infosys Springboard', role: 'Internship 6.0 — FarmChainX', duration: 'February 5 - April 5, 2026', description: 'Completed Internship 6.0 by participating in the FarmChainX project, an AI-driven agricultural traceability network. Completed the mandatory assignment and gained exposure to software engineering and full-stack development practices.', skills: ['Java', 'Spring Boot', 'AI Concepts', 'Traceability', 'Software Engineering'], certificate: '/certificates/Infosys_Springboard_Internship_6.0.pdf', type: 'internship' },
    { id: 4, organization: 'NPTEL - IIT', role: 'Technical Learner', duration: 'Duration not provided', description: 'Completed NPTEL certification courses covering advanced computer science topics. Gained deep understanding of core CS concepts through IIT-led instruction.', skills: ['Data Structures', 'Algorithms', 'Computer Science'], certificate: '', type: 'training' },
];
