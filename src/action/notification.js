import { FETCH_NOTIFICATION_PENDING, FETCH_NOTIFICATION_SUCCESS, FETCH_NOTIFICATION_FAILED,
        DELETE_NOTIFICATION_PENDING, DELETE_NOTIFICATION_SUCCESS, DELETE_NOTIFICATION_FAILED,
        READ_NOTIFICATION_PENDING, READ_NOTIFICATION_SUCCESS, READ_NOTIFICATION_FAILED
    } from './actionTypes';
import { showLoader } from './common';
import { fetchNotificationAPI, readNotificationAPI, deleteNotificationAPI } from '../services/notificationServices';

const fetchNotificationPending = () => ({
    type: FETCH_NOTIFICATION_PENDING
})
const fetchNotificationCompleted = () => ({
    type: FETCH_NOTIFICATION_SUCCESS
})
const fetchNotificationFailed = () => ({
    type: FETCH_NOTIFICATION_FAILED
})
export const fetchNotification = (data) => {
    return dispatch => {
        dispatch(showLoader(true));
        dispatch(fetchNotificationPending())
        return fetchNotificationAPI(data)
            .then(response => {
                dispatch(showLoader(false));
                dispatch(fetchNotificationCompleted(response.data));
            })
            .catch(error => {
                dispatch(showLoader(false));
                dispatch(fetchNotificationFailed(error))
            })
    }
}


const readNotificationPending = () => ({
    type: READ_NOTIFICATION_PENDING
})
const readNotificationCompleted = () => ({
    type: READ_NOTIFICATION_SUCCESS
})
const readNotificationFailed = () => ({
    type: READ_NOTIFICATION_FAILED
})
export const readNotification = (data) => {
    return dispatch => {
        dispatch(showLoader(true));
        dispatch(readNotificationPending())
        return readNotificationAPI(data)
            .then(response => {
                dispatch(showLoader(false));
                dispatch(readNotificationCompleted(response.data));
            })
            .catch(error => {
                dispatch(showLoader(false));
                dispatch(readNotificationFailed(error))
            })
    }
}


const deleteNotificationPending = () => ({
    type: DELETE_NOTIFICATION_PENDING
})
const deleteNotificationCompleted = () => ({
    type: DELETE_NOTIFICATION_SUCCESS
})
const deleteNotificationFailed = () => ({
    type: DELETE_NOTIFICATION_FAILED
})
export const deleteNotification = (data) => {
    return dispatch => {
        dispatch(showLoader(true));
        dispatch(deleteNotificationPending())
        return deleteNotificationAPI(data)
            .then(response => {
                dispatch(showLoader(false));
                dispatch(deleteNotificationCompleted(response.data));
            })
            .catch(error => {
                dispatch(showLoader(false));
                dispatch(deleteNotificationFailed(error))
            })
    }
}