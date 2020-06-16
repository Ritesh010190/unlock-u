import * as actionTypes from './actionTypes';
import {
	fetchNotificationAPI,
	readNotificationAPI,
	deleteNotificationAPI,
	readSingleNotificationAPI,
} from '../services/NotificationService';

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
	return (dispatch) => {
		dispatch(fetchNotificationPending());
		return fetchNotificationAPI(data)
			.then((response) => {
				dispatch(fetchNotificationCompleted(response.data));
			})
			.catch((error) => {
				dispatch(fetchNotificationFailed(error));
			});
	};
};

const readNotificationPending = () => ({
	type: actionTypes.READ_NOTIFICATION_PENDING,
});
const readNotificationCompleted = (payload) => ({
	type: actionTypes.READ_NOTIFICATION_SUCCESS,
	payload,
});
const readNotificationFailed = (error) => ({
	type: actionTypes.READ_NOTIFICATION_FAILED,
	error,
});

export const readNotification = (data) => {
	return (dispatch) => {
		dispatch(readNotificationPending());
		return readNotificationAPI(data)
			.then((response) => {
				dispatch(readNotificationCompleted(response.data));
			})
			.catch((error) => {
				dispatch(readNotificationFailed(error));
			});
	};
};

export const readSingleNotification = (data) => {
	return () => {
		return readSingleNotificationAPI(data);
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
export const deleteNotification = (data) => {
	return (dispatch) => {
		dispatch(deleteNotificationPending());
		return deleteNotificationAPI(data)
			.then((response) => {
				dispatch(deleteNotificationCompleted(response.data));
			})
			.catch((error) => {
				dispatch(deleteNotificationFailed(error));
			});
	};
};
