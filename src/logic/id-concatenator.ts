export const generateSovereignID = (companyRIF: string, locationID: string, sequence: number) => {
    const timestamp = Date.now().toString().slice(-4);
    return `${companyRIF}-${locationID}-${sequence}-${timestamp}`;
};
