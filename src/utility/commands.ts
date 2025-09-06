import chalk from 'chalk';
import { Commands } from '../types/commands';
import { Resume } from '../types/resume';
import { getResume } from './actions/getResume';
import open from 'open';
import { printResume } from './printResume';
import { getProjects, showProjects } from './actions/showProjects';
import { getGeneralData, showContacts } from './actions/showContacts';
import { PORTFOLIO_URL } from './variables';
import ora from 'ora';

export const commands: Commands[] = [
    'about',
    'contact',
    'education',
    'email',
    'experience',
    'projects',
    'resume',
    'skills',
    'gui',
    'welcome',
    'identity',
    'clear',
    'help',
    'echo',
    'exit',
];

export const commandHistory: string[] = [];

export const commandDetails: {
    [key in Commands]: {
        description: string;
        usage: string;
        example: string;
        action?: (arg?: string[]) => Promise<void>;
    };
} = {
    welcome: {
        description: 'Welcome message',
        usage: 'welcome',
        example: 'welcome',
        action: async () => {
            const name = `
░█░█░▀█▀░▀▀█░█▀█░█░█░░░█▀█░▀█▀░█░█░▀█▀░█▀▄░█▀█░▀▀█
░▀▄▀░░█░░░░█░█▀█░░█░░░░█▀█░░█░░█▀█░░█░░█▀▄░█▀█░░░█
░░▀░░▀▀▀░▀▀░░▀░▀░░▀░░░░▀░▀░░▀░░▀░▀░▀▀▀░▀░▀░▀░▀░▀▀░
                                                                                             
            \n`;
            const text = [
                `Welcome to my cli Portfolio! version 1.0.0`,
                `To see a list of available commands type ${chalk.greenBright.bold(
                    'help',
                )}`,
                ``,

                `Designed by ${chalk.greenBright.bold('Vijayathiraj')}`,
                ``,
            ].join('\n');

            console.log(text);
            console.log(name);
        },
    },
    help: {
        description: 'List available commands',
        usage: 'help',
        example: 'help',
        action: async () => {
            const longestCommand = commands.reduce((a, b) =>
                a.length > b.length ? a : b,
            );

            const generateSpaces = (command: string) => {
                return ' '.repeat(longestCommand.length - command.length);
            };

            const commandsWithHelpText = commands
                .map((command) => {
                    const commandDetail = commandDetails[command];

                    return `${chalk.greenBright(command)} ${generateSpaces(
                        command,
                    )} - ${commandDetail.description}`;
                })
                .join('\n');

            const helpText = [
                `Available commands:`,
                commandsWithHelpText,
                ``,
                `Press ${chalk
                    .hex('#ce8405ff')
                    .bold('tab')} to autocomplete commands.`,
                `Up/down arrow keys to navigate command history.`,
            ].join('\n');

            console.log(helpText);
        },
    },
    exit: {
        description: 'Exit the terminal',
        usage: 'exit',
        example: 'exit',
        // no action needed
    },
    clear: {
        description: 'Clear the terminal',
        usage: 'clear',
        example: 'clear',
        action: async () => console.clear(),
    },
    echo: {
        description: 'Print a string to the terminal',
        usage: 'echo [string]',
        example: 'echo hello world',
        action: async (args?: string[]) => {
            console.log(`${args?.join(' ')}`);
        },
    },
    history: {
        description: 'See command history',
        usage: 'history',
        example: 'history',
        action: async () => {
            console.log(commandHistory.join('\n'));
        },
    },
    identity: {
        description: 'Print the current user',
        usage: 'aboutme',
        example: 'identity',
        action: async () => {
            console.log('Passionate web developer skilled in HTML, CSS, JavaScript, Node.js, React.js, and Next.js. Dedicated to creating seamless and engaging user experiences through high-quality web solutions.');
        },
    },
    gui: {
        description: 'Online Portfolio',
        usage: 'gui',
        example: 'gui',
        action: async () => {
            open(PORTFOLIO_URL);
            console.log(`Visit my website at ${PORTFOLIO_URL}`);
        },
    },
    about: {
        description: 'Professional Summary',
        usage: 'about',
        example: 'about',
        action: async () => {
            const aboutText = [
                ``,
                `I'm ${chalk.greenBright.bold(
                    'Vijayathiraj S',
                )}, a ${chalk.bold('Front End Developer')} from `,
                `Chennai, Tamilnadu, India. Passionate web developer `,
                `skilled in HTML, CSS, JavaScript, Node.js, `,
                `React.js, and Next.js. Dedicated to creating `,
                `seamless and engaging user experiences`,
                `through high-quality web solutions. `,
                ``,
                `Let's talk!`,
            ].join('\n');

            console.log(aboutText);
        },
    },
    education: {
        description: 'Educational Background',
        usage: 'education',
        example: 'education',
        action: async () => {
            const allResumes = await getResume();
            allResumes?.forEach((item: Resume) => {
                if (item.category === 'education') {
                    printResume(item);
                }
            });
        },
    },
    experience: {
        description: 'Career History',
        usage: 'experience',
        example: 'experience',
        action: async () => {
            const resume = await getResume();
            resume.forEach((item: Resume) => {
                if (item.category === 'work') {
                    printResume(item);
                }
            });
        },
    },
    skills: {
        description: 'Technical Skills',
        usage: 'skills',
        example: 'skills',
        action: async () => {
            console.log('\nMy Skills:');
            console.log(
                `Languages: HTML, JavaScript, ${chalk.blueBright.bold(
                    'TypeScript',
                )}`,
            );
            console.log(
                `Frameworks: ${chalk.blueBright.bold(
                    'React',
                )}, ${chalk.blueBright.bold(
                    'Next',
                )}, Tailwind CSS, React Native, Electron `,
            );
            console.log(
                `Others: ${chalk.blueBright.bold('Node')}, Express, MongoDB`,
            );
            console.log(`Tools: Git, GitHub, Figma`);
        },
    },
    projects: {
        description: 'Work Samples',
        usage: 'projects',
        example: 'projects',
        action: async () => {
            const projects = await getProjects();
            showProjects(projects!);
        },
    },
    contact: {
        description: 'Contact Me',
        usage: 'contact',
        example: 'contact',
        action: async () => {
            await showContacts();
        },
    },
    email: {
        description: 'Connect with Me',
        usage: 'email',
        example: 'email',
        action: async () => {
            const spinner = ora('Opening email client...\n\n').start();

            const generalData = await getGeneralData();
            open(
                `https://mail.google.com/mail/?view=cm&fs=1&to=${generalData.contact.email}&body=Dear+Vijayathiraj+S,`,
            );
            console.log(generalData.contact.email);
            console.log("\nYou'll find it in your inbox.\n");

            spinner.stop();
            spinner.clear();
        },
    },
    resume: {
        description: 'Professional Summary',
        usage: 'resume',
        example: 'resume',
        action: async () => {
            const spinner = ora('Opening resume ...').start();
            const generalData = await getGeneralData();
            const resume = generalData.resume;

            open(resume);

            spinner.stop();
            spinner.clear();

            console.log("\nIf didn't open, CTRL + click here: ");
            console.log(resume);
        },
    },
};
