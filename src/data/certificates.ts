export interface Certificate {
    id: number;
    title: string;
    organization: string;
    date: string;
    category: CertificateCategory;
    image: string;
    credentialLink: string;
    credentialId: string;
    featured: boolean;
}

export type CertificateCategory =
    | "all"
    | "internships"
    | "nptel"
    | "ai"
    | "hackathons"
    | "workshops"
    | "courses"
    | "technical";

export const certificateCategories: { label: string; value: CertificateCategory }[] = [
    { label: "All", value: "all" },
    { label: "Internships", value: "internships" },
    { label: "Hackathons", value: "hackathons" },
];

export const certificates: Certificate[] = [
    {
        id: 1,
        title: 'Internship 6.0 — FarmChainX',
        organization: 'Infosys Springboard',
        date: 'February 5 - April 5, 2026',
        category: 'internships',
        image: '',
        credentialLink: '/certificates/Infosys_Springboard_Internship_6.0.pdf',
        credentialId: '',
        featured: true,
    },
    {
        id: 2,
        title: 'NEC X Hack — Python Full Stack Development',
        organization: 'Narasaraopeta Engineering College & byteXL',
        date: 'July 29-30, 2026',
        category: 'hackathons',
        image: '',
        credentialLink: '/certificates/NEC_X_Hack_Certificate.pdf',
        credentialId: '',
        featured: true,
    },
    {
        id: 3,
        title: 'HacXLerate 2026 — Round 1',
        organization: 'byteXL',
        date: '2026',
        category: 'hackathons',
        image: '',
        credentialLink: '/certificates/HacXLerate2026_Round1_Certificate.pdf',
        credentialId: 'RUDRA',
        featured: true,
    },
];
