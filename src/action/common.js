import { SHOW_LOADER, SHOW_POPUP } from './actionTypes';

/**
 * renders loader on screen on update of props
 * @param {*} showLoaderStatus 
 */
export const showLoader = (showLoaderStatus) => {
    return {
        type: SHOW_LOADER,
        payload: showLoaderStatus
    }
}

/**
 * renders show Error Popup on screen on update of props
 * @param {*} showStatus 
 */
export const showErrorPopup = (showStatus, error) => {
    return {
        type: SHOW_POPUP,
        payload: showStatus,
        error
    }
}