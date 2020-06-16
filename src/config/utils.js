export const getTime = (time = new Date()) => {
    time = time + "Z";

    let date = new Date(time),
        diff = (((new Date()).getTime() - date.getTime()) / 1000),
        daydiff = Math.floor(diff / 86400);

    if (isNaN(daydiff) || daydiff < 0 || daydiff >= 31)
        return '';

       return daydiff === 0 && (
        diff < 60 && "Just now" ||
        diff < 120 && "1 minute ago" ||
        diff < 3600 && Math.floor(diff / 60) + " minutes ago" ||
        diff < 7200 && "1 hour ago" ||
        diff < 86400 && Math.floor(diff / 3600) + " hours ago") ||
        daydiff === 1 && "Yesterday" ||
        daydiff < 7 && daydiff + " days ago" ||
        daydiff < 31 && Math.ceil(daydiff / 7) + " week(s) ago";

    //const dte = new Date(date);
    //return dte.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const getStepper = () => {
    let tenures = getTenure();
    const tenureStep = [];
    Object.keys(tenures).map((keys) => {
        tenures[keys].map((quarter) => {
            tenureStep.push(quarter.label);
        });
    });
    return tenureStep;
}

export const getTenure = () => {

    let now = new Date();
    let currentYear = now.getFullYear();
    const yearArray = {
        [currentYear]: [
            { label: 'Q1 '+currentYear },
            { label: 'Q2 '+currentYear },
            { label: 'Q3 '+currentYear },
            { label: 'Q4 '+currentYear }
        ],
        [currentYear - 1]: [
            { label: 'Q1 '+(currentYear-1) },
            { label: 'Q2 '+(currentYear-1) },
            { label: 'Q3 '+(currentYear-1) },
            { label: 'Q4 '+(currentYear-1) }
        ],
        [currentYear - 2]: [
            { label: 'Q1 '+(currentYear-2) },
            { label: 'Q2 '+(currentYear-2) },
            { label: 'Q3 '+(currentYear-2) },
            { label: 'Q4 '+(currentYear-2) }
        ],
    };
    return yearArray;
}