import { GeneralData } from '../types/generalData';

export const generalDataDB: GeneralData = {
    _id: 'b2a3641e-c426-498e-b3d0-326a2a740d14',
    resume: 'https://drive.google.com/file/d/1hpvqEdq3Ejxzef_-dRG6WIS_jYTz48ks/view?usp=sharing',
    banner: {
        header: 'Vijayathiraj S',
        description:
            "Hi! I'm Vijay Athiraj. a developer who thrives where design meets data. After years of perfecting the Frontend, I stepped into the Backend trenches to ensure seamless system continuity. Today, I leverage a deep stack including Node.js, Sequelize, and Cloud Infrastructure to build applications that are as powerful on the inside as they are beautiful on the outside.",
        image: 'public/uploads/vjshri-104032.jpg',
    },
    skill: [
        {
            skills: [
                'HTML5',
                'CSS3',
                'JavaScript',
                'TypeScript',
                'React.js',
                'Next.js',
                'React Native*',
                'Electron.js*',
                'Redux',
                'Tailwind CSS',
                'Framer Motion',
                'Jest*',
            ],

            _id: '3b1e20e3-fc5f-479a-b92f-e31bf7879d1b',
            skillTitle: 'Frontend',
        },
        {
            skills: ['Node.js', 'Nest.js', 'Express.js', 'JWT'],
            _id: '127f24e0-f319-4a66-8265-caa2566838b2',
            skillTitle: 'Backend',
        },
        {
            skills: ['MongoDB', 'Mongoose', 'Postgres SQL', 'Sequelize ORM'],
            _id: 'cc4e7805-b607-48a0-9661-956a7db8e7f1',
            skillTitle: 'Database',
        },
        {
            skills: [
                'Git',
                'GitHub',
                'Docker*',
                'AWS (EC2/S3/RDS)',
                'Postman',
                'Cpanel',
                'Render',
                'Apache Config',
            ],
            _id: '589a99d7-69f9-4989-b624-1c1208cc69af',
            skillTitle: 'DevOps',
        },
        {
            skills: [
                'Responsive Design',
                'Cross-browser Compatibility',
                'Performance Optimization',
                'Architecture',
                'Ubuntu',
                'Windows',
            ],
            _id: '589a99d7-69f9-4989-b624-1c1208cc69af',
            skillTitle: 'Fundamentals',
        },
    ],
    contact: {
        phone: '+91 8870762077',
        email: 'vijayathiraj99@gmail.com',
        socialMedia: [
            {
                _id: 'e4c86b4f-6eb3-4408-9d48-f87d60daadeb',
                name: 'Facebook',
                link: 'https://www.facebook.com/athi.vignesh.58/',
            },
            {
                _id: '21461309-6f53-42bc-aaaf-d2aa210a5870',
                name: 'LinkedIn',
                link: 'https://www.linkedin.com/in/vijayathiraj/',
            },
            {
                _id: 'f034c6ba-09fd-4b3f-9c93-6194209a493c',
                name: 'Github',
                link: 'https://github.com/shiva-devotee-athi',
            },
            {
                _id: 'bf3dee14-6c52-4f83-9157-eeb674f078f4',
                name: 'Instagram',
                link: 'https://www.instagram.com/shiva_devotee_athi',
            },
            {
                _id: '60d7b33f-9bf6-4bff-84f8-f09691c5f865',
                name: 'Twitter (X)',
                link: 'https://twitter.com/shiva_devotee',
            },
        ],
    },
};
