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
