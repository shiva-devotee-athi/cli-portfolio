import chalk from 'chalk';
import { Project } from '../../types/project';
import { projectsDB } from '../../resource/projects';

export const getProjects = async (): Promise<Project[]> => {
    return projectsDB;
};

//
export const showProjects = async (projects: Project[]) => {
    projects.forEach((project) => {
        console.log(chalk.blueBright.bold(`\n${project.title}`));
        console.log(chalk.hex('#777')(`${project.sourceCode}`));
        console.log();
        console.log(chalk.hex('#aaa')(project.shortDescription));
        console.log(chalk.hex('#aaa')('==========='));
    });
};
