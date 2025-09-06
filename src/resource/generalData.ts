import { GeneralData } from '../types/generalData';

export const generalDataDB: GeneralData = {
    _id: 'b2a3641e-c426-498e-b3d0-326a2a740d14',
    resume: 'https://shiva-devotee-athi.github.io/Vijayathiraj-Resume/assets/img/VijayResume-1.5.pdf',
    banner: {
        header: 'Vijayathiraj S',
        description:
            "Experienced frontend developer specializing and javascript delivering exceptional user experiences. let's collaborate on your next digital venture.",
        image: 'public/uploads/vjshri-104032.jpg',
    },
    skill: [
        {
            skills: ['JavaScript', 'HTML', 'CSS', 'TypeScript'],
            _id: '3b1e20e3-fc5f-479a-b92f-e31bf7879d1b',
            skillTitle: 'Language',
        },
        {
            skills: ['REST APIs', 'MongoDB', 'Mongoose'],
            _id: '127f24e0-f319-4a66-8265-caa2566838b2',
            skillTitle: 'Data',
        },
        {
            skills: [
                'Tailwind CSS',
                'Node JS',
                'Next JS',
                'Electron',
                'React Native',
                'Node',
            ],
            _id: 'c8812db0-3a4c-41ff-9420-3f9418692d2b',
            skillTitle: 'Frameworks',
        },
        {
            skills: ['React JS', 'Redux JS'],
            _id: 'cc4e7805-b607-48a0-9661-956a7db8e7f1',
            skillTitle: 'Libraries',
        },
        {
            skills: ['Git', 'Performance Optimization', 'VS Code'],
            _id: '589a99d7-69f9-4989-b624-1c1208cc69af',
            skillTitle: 'Others',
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
                link: 'https://www.linkedin.com/mwlite/in/vijayathiraj-s-519966210',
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
