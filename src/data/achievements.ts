export interface Achievement {
    id: number; title: string; organization: string; year: string; description: string; category: string; certificate: string; icon: string;
}

export const achievements: Achievement[] = [
    { id: 1, title: 'Smart India Hackathon — Selected', organization: 'College-level selection', year: 'SIH', description: 'Selected at the college level for the Smart India Hackathon, recognising problem-solving and collaborative innovation.', category: 'Hackathon', certificate: '', icon: 'trophy' },
    { id: 2, title: 'Top 2 — College Management Hackathon', organization: 'College Hackathon', year: 'TOP 2', description: 'Secured a Top 2 position with Portech, an individual frontend project built using HTML, CSS, and JavaScript.', category: 'Hackathon', certificate: '', icon: 'award' },
];
