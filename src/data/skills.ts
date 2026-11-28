export interface Skill { name: string; icon?: string; }
export interface SkillCategory { id: string; title: string; icon: string; color: string; skills: Skill[]; }

export const skillCategories: SkillCategory[] = [
    { id: 'programming', title: 'Programming', icon: 'code-2', color: '#8b9cff', skills: [{ name: 'Java' }, { name: 'Python' }] },
    { id: 'frontend', title: 'Frontend Development', icon: 'layout', color: '#38c9b8', skills: [{ name: 'HTML' }, { name: 'CSS' }, { name: 'JavaScript' }, { name: 'React.js' }] },
    { id: 'backend', title: 'Backend Development', icon: 'server', color: '#72c99b', skills: [{ name: 'Core Java' }, { name: 'OOP Concepts' }, { name: 'Spring Boot' }] },
    { id: 'database', title: 'Database', icon: 'database', color: '#f2c66d', skills: [{ name: 'MySQL' }, { name: 'SQL' }] },
    { id: 'design', title: 'UI/UX & Design', icon: 'palette', color: '#d49bff', skills: [{ name: 'UI/UX Design' }, { name: 'Figma' }, { name: 'Canva' }] },
    { id: 'tools', title: 'Tools & Productivity', icon: 'wrench', color: '#e58bb7', skills: [{ name: 'Git' }, { name: 'GitHub' }, { name: 'VS Code' }, { name: 'MS Word' }, { name: 'MS Excel' }, { name: 'MS PowerPoint' }] },
];
