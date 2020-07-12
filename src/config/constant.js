export const APP_ID = 3;
export const REQUEST_TYPE_OKR = 1;
export const REQUEST_TYPE_KR = 2;
export const REQUEST_TYPE_FEEDBACK = 3;
export const GoalModel = {
	employeeId: 0,
	isPrivate: true,
	objectiveName: '',
	objectiveDescription: '',
	objectiveCycleId: 0,
	startDate: '',
	endDate: '',
	importedType: 0,
	importedId: 0,
	contributors: [0],
	myGoalsDetails: [
		{
			keyDescription: '',
			score: 0,
			dueDate: '',
			contributors: [0],
			importedType: 0,
			importedId: 0,
		},
	],
};
