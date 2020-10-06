export const APP_ID = 3;
export const REQUEST_TYPE_OKR = 1;
export const REQUEST_TYPE_KR = 2;
export const REQUEST_TYPE_FEEDBACK = 3;
export const GoalModel = {
	objectiveId: 0,
	goalObjectiveId: 0,
	employeeId: 0,
	isPrivate: false,
	objectiveName: '',
	objectiveDescription: '',
	objectiveCycleId: 17,
	startDate: '',
	endDate: '',
	importedType: 0,
	importedId: 0,
	contributors: [],
	myGoalsDetails: [],
};
export const MaxLength = 120;
export const Styles = {
	twoLine: {
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		display: '-webkit-box',
		WebkitLineClamp: 2,
		WebkitBoxOrient: 'vertical',
	},
};
export const PROFILE_TABS_LABELS = ['Update Profile', 'Change Password'];
export const IS_VISIBLE = false;
