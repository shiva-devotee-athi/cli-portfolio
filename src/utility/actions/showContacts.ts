import chalk from 'chalk';
import { GeneralData } from '../../types/generalData';
import { generalDataDB } from '../../resource/generalData';

export const getGeneralData = async (): Promise<GeneralData> => {
    return generalDataDB;
};

export const showContacts = async () => {
    const generalData = await getGeneralData();

    const contacts = generalData.contact;

    const contactText = [
        ``,
        `Email: ${chalk.bold(contacts.email)}`,
        `Phone: ${contacts.phone}`,
        ``,
        `Social Media:`,
        ...contacts.socialMedia.map((socialMedia) => {
            return `-  ${socialMedia.name}: ${socialMedia.link}`;
        }),
        ``,
    ].join('\n');

    console.log(contactText);
};
