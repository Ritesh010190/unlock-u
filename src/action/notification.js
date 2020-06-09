import * as actionTypes from './actionTypes';
import { showLoader } from './common';
import { fetchNotificationAPI, readNotificationAPI, deleteNotificationAPI } from '../services/NotificationService';

const fetchNotificationPending = () => ({
    type: actionTypes.FETCH_NOTIFICATION_PENDING
})
const fetchNotificationCompleted = (payload) => ({
    type: actionTypes.FETCH_NOTIFICATION_SUCCESS,
    payload
})
const fetchNotificationFailed = (error) => ({
    type: actionTypes.FETCH_NOTIFICATION_FAILED,
    error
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
    type: actionTypes.READ_NOTIFICATION_PENDING
})
const readNotificationCompleted = (payload) => ({
    type: actionTypes.READ_NOTIFICATION_SUCCESS,
    payload
})
const readNotificationFailed = (error) => ({
    type: actionTypes.READ_NOTIFICATION_FAILED,
    error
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
    type: actionTypes.DELETE_NOTIFICATION_PENDING
})
const deleteNotificationCompleted = (payload) => ({
    type: actionTypes.DELETE_NOTIFICATION_SUCCESS,
    payload
})
const deleteNotificationFailed = (error) => ({
    type: actionTypes.DELETE_NOTIFICATION_FAILED,
    error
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