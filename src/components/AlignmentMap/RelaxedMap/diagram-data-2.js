'use strict';
// Object.defineProperty(exports, '__esModule', { value: true });
/**
 * Local data for diagram layouts
 */

const localBindData = [
	{
		index: 1,
		Id: 'Parent',
		// parent: 'parent',
		employeeId: 1221,
		objectiveType: 1,
		objectiveId: 1172,
		name: 'contrib test 1',
		teamId: 0,
		teamName: '',
		dueDate: '2021-06-20T00:00:00',
		score: 0,
		cycle: 'Q2,2021',
		krStatusId: 0,
		progress: 1,
		isContributorExist: true,
		isSourceExist: true,
		isPrivate: false,
		objectiveTypeId: 1,
		objectiveStatusId: 2,
		krCurrentValue: 0,
		krStartValue: 0,
		krTargetValue: 0,
		okrViewKeyResults: [
			{
				krId: 2152,
				krName: 'first kr',
				krScore: 0,
				krCurrentValue: 0,
				krProgress: 1,
				krStartValue: 0,
				krTargetValue: 100,
			},
			{
				krId: 2154,
				krName: 'second - accept condition',
				krScore: 0,
				krCurrentValue: 0,
				krProgress: 1,
				krStartValue: 0,
				krTargetValue: 100,
			},
		],
		okrViewContributors: [
			{
				employeeId: 1221,
				firstName: 'Satish',
				lastName: 'Purohit',
				designation: 'Senior Software Engineer',
				image: '',
				userType: 'Owner',
			},
			{
				employeeId: 398,
				firstName: 'Rahul',
				lastName: 'Papnoi',
				designation: 'Senior Software Engineer',
				image:
					'https://d1c4w4cknd36sb.cloudfront.net/ProfileImage/8b400028-f60b-4f71-9d92-9a206d50d43d.jpg?Expires=1923804330&Signature=DiQ3-bFDeIdG-5S~18m5MfxgkFp~qfBDaACHA~aDaioJ8cGWK7mIyV~axS69~JK~CoBhDHQJ3sf2BOsQUy~EtaM9rumO2qqMwLtZoyNy~v6RmOq8AIin76~8aguQivdI7oHYgsWAQXpFJGMJbeDm~aiElI-FsQaWEyZ0tLEkTLhcbko4uvbNIqWOLPaQegvekKKn90fbrp9AtC4iyTPXocFfRO2RaylBxywfLgG~9U02J-ANDRVu~YecYKfzyoyjSx3tlY3zYu4AhcFE6uzKJVm-ZkBt0r56qfqnY84lFW89ZSgrNdq2RHfDKQyFYAywUGt4pjyPiMJTNNyZw90fvQ__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
				userType: '',
			},
		],
	},
];

const localBindData2 = [
	{
		index: 2,
		Id: 'Parent_1',
		Manager: ['Parent'],
		employeeId: 1221,
		objectiveType: 1,
		objectiveId: 1444,
		name: 'another ok',
		teamId: 0,
		teamName: '',
		dueDate: '2021-06-30T00:00:00',
		score: 0,
		cycle: 'Q2,2021',
		krStatusId: 0,
		progress: 1,
		isContributorExist: true,
		isSourceExist: true,
		isPrivate: false,
		objectiveTypeId: 2,
		objectiveStatusId: 2,
		krCurrentValue: 0,
		krStartValue: 0,
		krTargetValue: 0,
		okrViewKeyResults: [
			{
				krId: 2431,
				krName: 'first kr',
				krScore: 0,
				krCurrentValue: 0,
				krProgress: 1,
				krStartValue: 0,
				krTargetValue: 100,
			},
		],
		okrViewContributors: [
			{
				employeeId: 1221,
				firstName: 'Satish',
				lastName: 'Purohit',
				designation: 'Senior Software Engineer',
				image: '',
				userType: 'Owner',
			},
			{
				employeeId: 398,
				firstName: 'Rahul',
				lastName: 'Papnoi',
				designation: 'Senior Software Engineer',
				image:
					'https://d1c4w4cknd36sb.cloudfront.net/ProfileImage/8b400028-f60b-4f71-9d92-9a206d50d43d.jpg?Expires=1923804330&Signature=DiQ3-bFDeIdG-5S~18m5MfxgkFp~qfBDaACHA~aDaioJ8cGWK7mIyV~axS69~JK~CoBhDHQJ3sf2BOsQUy~EtaM9rumO2qqMwLtZoyNy~v6RmOq8AIin76~8aguQivdI7oHYgsWAQXpFJGMJbeDm~aiElI-FsQaWEyZ0tLEkTLhcbko4uvbNIqWOLPaQegvekKKn90fbrp9AtC4iyTPXocFfRO2RaylBxywfLgG~9U02J-ANDRVu~YecYKfzyoyjSx3tlY3zYu4AhcFE6uzKJVm-ZkBt0r56qfqnY84lFW89ZSgrNdq2RHfDKQyFYAywUGt4pjyPiMJTNNyZw90fvQ__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
				userType: '',
			},
		],
	},
];

export { localBindData, localBindData2 };
