import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	listNotificationPending: false,
	listNotificationSuccess: false,
	listNotificationResult: [],
	listNotificationError: '',
	listNotificationForAdminPending: false,
	listNotificationForAdminSuccess: false,
	listNotificationForAdminResult: [],
	listNotificationForAdminError: '',
	readNotificationSuccess: false,
	deleteNotificationSuccess: false,
};

export default function notificationReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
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
				listNotificationError: action.error,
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
				listNotificationForAdminError: action.error,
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
