export interface GalleryEvent { id: number; title: string; year: string; location: string; description: string; category: EventCategory; images: string[]; aspectRatio: 'portrait' | 'landscape' | 'square'; }
export type EventCategory = 'all' | 'college' | 'hackathons' | 'workshops' | 'competitions' | 'technical' | 'internships' | 'team' | 'projects';
export const eventCategories: { label: string; value: EventCategory }[] = [{ label: 'All', value: 'all' }, { label: 'Hackathons', value: 'hackathons' }, { label: 'College Events', value: 'college' }, { label: 'Projects', value: 'projects' }];
export const galleryEvents: GalleryEvent[] = [
    {
        id: 1,
        title: 'Campus & College Moments',
        year: '2026',
        location: 'Narasaraopeta Engineering College',
        description: 'Campus views, college activities, and memorable moments with friends.',
        category: 'college',
        images: [
            '/gallery/campus-night.png',
            '/gallery/engineering-building.png',
            '/gallery/campus-monument-night.png',
            '/gallery/byteXL-campus.png',
            '/gallery/team-college.png',
            '/gallery/team-night.png',
        ],
        aspectRatio: 'landscape',
    },
];
