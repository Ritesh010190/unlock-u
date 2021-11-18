import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	userUnreadNotificationStatus: '',
	userUnreadNotificationResult: [],
	adminUnreadNotificationStatus: '',
	adminUnreadNotificationResult: [],
	listNotificationPending: false,
	listNotificationSuccess: false,
	listNotificationResult: [],
	listNotificationForAdminPending: false,
	listNotificationForAdminSuccess: false,
	listNotificationForAdminResult: [],
	readNotificationSuccess: false,
	deleteNotificationSuccess: false,
};

export default function notificationReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.USER_UNREAD_NOTIFICATION_PENDING:
			return {
				...state,
				userUnreadNotificationStatus: 'pending',
			};
		case actionTypes.USER_UNREAD_NOTIFICATION_SUCCESS:
			return {
				...state,
				userUnreadNotificationStatus: 'success',
				userUnreadNotificationResult: action.payload.entity,
			};
		case actionTypes.USER_UNREAD_NOTIFICATION_FAILED:
			return {
				...state,
				userUnreadNotificationStatus: 'fail',
			};
		case actionTypes.ADMIN_UNREAD_NOTIFICATION_PENDING:
			return {
				...state,
				adminUnreadNotificationStatus: '',
			};
		case actionTypes.ADMIN_UNREAD_NOTIFICATION_SUCCESS:
			return {
				...state,
				adminUnreadNotificationStatus: 'success',
				adminUnreadNotificationResult: action.payload.entity,
			};
		case actionTypes.ADMIN_UNREAD_NOTIFICATION_FAILED:
			return {
				...state,
				adminUnreadNotificationStatus: 'fail',
			};
		case actionTypes.FETCH_NOTIFICATION_PENDING:
			return {
				...state,
				listNotificationPending: true,
				listNotificationSuccess: false,
			};
		case actionTypes.FETCH_NOTIFICATION_SUCCESS:
			return {
				...state,
				listNotificationPending: false,
				listNotificationSuccess: true,
				listNotificationResult: action.payload.entity,
			};
		case actionTypes.FETCH_NOTIFICATION_FAILED:
			return {
				...state,
				listNotificationPending: false,
				listNotificationSuccess: false,
			};
		case actionTypes.FETCH_NOTIFICATION_ADMIN_PENDING:
			return {
				...state,
				listNotificationForAdminPending: true,
				listNotificationForAdminSuccess: false,
			};
		case actionTypes.FETCH_NOTIFICATION_ADMIN_SUCCESS:
			return {
				...state,
				listNotificationForAdminPending: false,
				listNotificationForAdminSuccess: true,
				listNotificationForAdminResult: action.payload.entity,
			};
		case actionTypes.FETCH_NOTIFICATION_ADMIN_FAILED:
			return {
				...state,
				listNotificationForAdminPending: false,
				listNotificationForAdminSuccess: false,
			};
		case actionTypes.READ_NOTIFICATION_PENDING:
			return {
				...state,
				readNotificationSuccess: false,
			};
		case actionTypes.READ_NOTIFICATION_SUCCESS:
			return {
				...state,
				readNotificationSuccess: true,
			};
		case actionTypes.READ_NOTIFICATION_FAILED:
			return {
				...state,
				readNotificationSuccess: false,
			};

		case actionTypes.DELETE_NOTIFICATION_PENDING:
			return {
				...state,
				deleteNotificationSuccess: false,
			};
		case actionTypes.DELETE_NOTIFICATION_SUCCESS:
			return {
				...state,
				deleteNotificationSuccess: true,
			};
		case actionTypes.DELETE_NOTIFICATION_FAILED:
			return {
				...state,
				deleteNotificationSuccess: false,
			};
		case actionTypes.RESET_NOTIFICATION:
			return {
				...state,
				deleteNotificationSuccess: false,
				readNotificationSuccess: false,
			};
		default:
			return state;
	}
}
