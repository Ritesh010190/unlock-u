import moment from 'moment';

export const getTime = (time = new Date()) => {
	time = time + 'Z';

	let date = new Date(time);
	return moment(date).fromNow();
};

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
			{ label: 'Q1 ' + currentYear },
			{ label: 'Q2 ' + currentYear },
			{ label: 'Q3 ' + currentYear },
			{ label: 'Q4 ' + currentYear },
		],
		[currentYear - 1]: [
			{ label: 'Q1 ' + (currentYear - 1) },
			{ label: 'Q2 ' + (currentYear - 1) },
			{ label: 'Q3 ' + (currentYear - 1) },
			{ label: 'Q4 ' + (currentYear - 1) },
		],
		[currentYear - 2]: [
			{ label: 'Q1 ' + (currentYear - 2) },
			{ label: 'Q2 ' + (currentYear - 2) },
			{ label: 'Q3 ' + (currentYear - 2) },
			{ label: 'Q4 ' + (currentYear - 2) },
		],
	};
	return yearArray;
};

export const getUserName = ({ firstName, lastName }) => {
	console.log(firstName, lastName);
	if (firstName && lastName) {
		return `${firstName.charAt(0)}${lastName.charAt(0)}`;
	}
	return firstName ? firstName.slice(2) : null;
};

/**
 * quarter start & end date
 */
export const getQuarterStartEnd = () => {
    const options = { day: 'numeric', month: 'short', year: 'numeric' };

    let now = new Date();
    let quarter = Math.floor((now.getMonth() / 3));
    const startDate = new Date(now.getFullYear(), quarter * 3, 1);
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 3, 0);
    const oneDay = 24 * 60 * 60 * 1000; // hours*minutes*seconds*milliseconds
    const firstDate = now;
    const secondDate = new Date(endDate);
    const diffInDays = Math.ceil(Math.abs((firstDate - secondDate) / oneDay));

    return {
        quarter: parseInt(quarter + 1),
        startDate: startDate.toLocaleDateString(undefined, options),
        endDate: endDate.toLocaleDateString(undefined, options),
        startMonth: startDate.toLocaleDateString(undefined, { month: 'short' }),
        endMonth: endDate.toLocaleDateString(undefined, { month: 'short' }),
        currentYear: parseInt(startDate.toLocaleDateString(undefined, { year: 'numeric' })),
        diffInDays: diffInDays
    }
}