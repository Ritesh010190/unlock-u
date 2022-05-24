import * as actionTypes from './actionTypes';

export const showNotification = (show) => ({
    type: actionTypes.HIGHLIGHT_NOTIFICATION,
    payload: show,
});

export const updateDashboardProgress = (data) => ({
    type: actionTypes.SIGNALR_UPDATE_PROGRESS,
    payload: data,
});

export const okrUpdated = (data) => ({
    type: actionTypes.SIGNALR_OKR_UPDATED,
    payload: data,
});
