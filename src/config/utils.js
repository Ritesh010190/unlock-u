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
};

export const getTenure = () => {
	let now = new Date();
	let currentYear = now.getFullYear();
	let currentQuarter = moment().quarter();
	const yearsList = [currentYear, currentYear - 1, currentYear - 2];
	const quarters = [1, 2, 3, 4];
	const yearQuarterList = yearsList.map((year, index) => {
		const list = quarters.map((quarter) => {
			return {
				active: year === currentYear && quarter === currentQuarter ? true : false,
				label: `Q${quarter} ${year}`,
				year,
				id: `${quarter}${year}`,
			};
		});
		return list;
	});

	const flattenArray = yearQuarterList.flat();
	const groupByYear = groupBy(flattenArray);
	console.log(Object.values(groupByYear), '-------');
	return { yearQuarterList: flattenArray, groupByYear: groupByYear };
};

const sortData = (groupByYear) => {
	return Object.keys(groupByYear)
		.sort()
		.reverse()
		.map((name, i) => ({ [name]: groupByYear[name] }));
};

const groupBy = (array) => {
	const groupData = array.reduce((result, currentValue) => {
		let objKey = currentValue['year'];
		(result[objKey] ? result[objKey] : (result[objKey] = null || [])).push(currentValue);
		return result;
	}, {});

	return sortData(groupData);
};

export const getUserName = ({ firstName, lastName }) => {
	console.log(firstName, lastName);
	if (firstName && lastName) {
		return `${firstName.charAt(0)}${lastName.charAt(0)}`;
	}
	return firstName ? firstName.slice(2) : null;
};
