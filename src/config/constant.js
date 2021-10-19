export const APP_ID = 3;
export const REQUEST_TYPE_OKR = 1;
export const REQUEST_TYPE_KR = 2;
export const REQUEST_TYPE_FEEDBACK = 3;
export const REQUEST_TYPE_TEAMS = 4;
export const RAISED_TYPE_ID = 2;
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
export const IS_VISIBLE = false;
export const IS_CLIENT = false;
export const marks = [
	{
		value: 0,
		label: '0',
	},
	{
		value: 1,
		label: '1',
	},
	{
		value: 2,
		label: '2',
	},
	{
		value: 3,
		label: '3',
	},
	{
		value: 4,
		label: '4',
	},
	{
		value: 5,
		label: '5',
	},
];
export const labels = {
	1: 'Needs improvement',
	2: 'Average',
	3: 'Good',
	4: 'Exceptional',
	5: 'Extraordinary',
};
/**
 * version2Flag will used to render V2 Components
 * true -> to render V2 components
 * false -> to render V1 components
 */
export const version2Flag = true;
export const AdUserDomain = '@msdnincsysinc.onmicrosoft.com';
export const DefaultOrigin = 'https://dev.unlockokr.com';
export const WithoutHttpDefaultOrigin = 'dev.unlockokr.com';
export const AZURE_LOGOUTURI =
	'https://login.microsoftonline.com/common/oauth2/logout?post_logout_redirect_uri=' +
	window.location.origin +
	'/logout';
export const AZURE_Created_domains = ['msdnincsysinc.onmicrosoft.com', 'unlockokr.online'];
