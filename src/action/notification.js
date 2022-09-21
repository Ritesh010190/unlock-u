import * as actionTypes from './actionTypes';
import {
	userUnreadNotificationAPI,
	adminUnreadNotificationAPI,
	fetchNotificationForAdminAPI,
	readAlertsAPI,
	fetchNotificationForTabsAPI,
	deleteMultiNotificationAPI,
	readNotificationAPI,
} from '../services/NotificationService';
import { personalFeedbackAcceptRejectAPI } from '../services/FeedbackService';

const userUnreadNotificationPending = () => ({
	type: actionTypes.USER_UNREAD_NOTIFICATION_PENDING,
});
const userUnreadNotificationCompleted = (payload) => ({
	type: actionTypes.USER_UNREAD_NOTIFICATION_SUCCESS,
	payload,
});
const userUnreadNotificationFailed = (error) => ({
	type: actionTypes.USER_UNREAD_NOTIFICATION_FAILED,
	error,
});

export const userUnreadNotification = (data) => {
	return (dispatch) => {
		dispatch(userUnreadNotificationPending());
		return userUnreadNotificationAPI(data)
			.then((response) => {
				dispatch(userUnreadNotificationCompleted(response.data));
			})
			.catch((error) => {
				dispatch(userUnreadNotificationFailed(error));
			});
	};
};

const adminUnreadNotificationPending = () => ({
	type: actionTypes.ADMIN_UNREAD_NOTIFICATION_PENDING,
});
const adminUnreadNotificationCompleted = (payload) => ({
	type: actionTypes.ADMIN_UNREAD_NOTIFICATION_SUCCESS,
	payload,
});
const adminUnreadNotificationFailed = (error) => ({
	type: actionTypes.ADMIN_UNREAD_NOTIFICATION_FAILED,
	error,
});

export const adminUnreadNotification = (data) => {
	return (dispatch) => {
		dispatch(adminUnreadNotificationPending());
		return adminUnreadNotificationAPI(data)
			.then((response) => {
				dispatch(adminUnreadNotificationCompleted(response.data));
			})
			.catch((error) => {
				dispatch(adminUnreadNotificationFailed(error));
			});
	};
};

const fetchNotificationPending = () => ({
	type: actionTypes.FETCH_NOTIFICATION_PENDING,
});
const fetchNotificationCompleted = (payload) => ({
	type: actionTypes.FETCH_NOTIFICATION_SUCCESS,
	payload,
});
const fetchNotificationFailed = (error) => ({
	type: actionTypes.FETCH_NOTIFICATION_FAILED,
	error,
});

export const fetchNotification = (data) => {
	// return (dispatch) => {
	// 	dispatch(fetchNotificationPending());
	// 	return fetchNotificationAPI(data)
	// 		.then((response) => {
	// 			dispatch(fetchNotificationCompleted(response.data));
	// 		})
	// 		.catch((error) => {
	// 			dispatch(fetchNotificationFailed(error));
	// 		});
	// };
	return () => {
		return; // fetchNotificationAPI(data);
	};
};

const fetchNotificationForAdminPending = () => ({
	type: actionTypes.FETCH_NOTIFICATION_ADMIN_PENDING,
});
const fetchNotificationForAdminCompleted = (payload) => ({
	type: actionTypes.FETCH_NOTIFICATION_ADMIN_SUCCESS,
	payload,
});
const fetchNotificationForAdminFailed = (error) => ({
	type: actionTypes.FETCH_NOTIFICATION_ADMIN_FAILED,
	error,
});
export const fetchNotificationForAdmin = (data) => {
	// return (dispatch) => {
	// 	dispatch(fetchNotificationForAdminPending());
	// 	return fetchNotificationForAdminAPI(data)
	// 		.then((response) => {
	// 			dispatch(fetchNotificationForAdminCompleted(response.data));
	// 		})
	// 		.catch((error) => {
	// 			dispatch(fetchNotificationForAdminFailed(error));
	// 		});
	// };
	return () => {
		return fetchNotificationForAdminAPI(data);
	};
};

export const readAlerts = (data) => {
	return () => {
		return readAlertsAPI(data);
	};
};

export const readSingleNotification = (data, requestBody) => {
	return () => {
		return readNotificationAPI(data, requestBody);
	};
};

const deleteNotificationPending = () => ({
	type: actionTypes.DELETE_NOTIFICATION_PENDING,
});
const deleteNotificationCompleted = (payload) => ({
	type: actionTypes.DELETE_NOTIFICATION_SUCCESS,
	payload,
});
const deleteNotificationFailed = (error) => ({
	type: actionTypes.DELETE_NOTIFICATION_FAILED,
	error,
});
export const deleteNotification = (data, requestBody) => {
	return (dispatch) => {
		dispatch(deleteNotificationPending());
		return deleteMultiNotificationAPI(data, requestBody)
			.then((response) => {
				if (response.status === 200) {
					dispatch(deleteNotificationCompleted(response.data));
				} else {
					dispatch(deleteNotificationFailed(''));
				}
			})
			.catch((error) => {
				dispatch(deleteNotificationFailed(error));
			});
	};
};

export const resetNotification = () => ({
	type: actionTypes.RESET_NOTIFICATION,
});

export const personalFeedbackAcceptReject = (data) => {
	return () => {
		return personalFeedbackAcceptRejectAPI(data);
	};
};

const updateNotificationTabData = (payload) => ({
	type: actionTypes.UPDATE_NOTIFICATION_TAB_DATA,
	payload,
});

export const fetchNotificationForTabs = (data) => {
	return async (dispatch) => {
		const response = await fetchNotificationForTabsAPI(data);
		if (response && response.data && response.data.status === 200) {
			dispatch(updateNotificationTabData(response));
		}
	};
};
