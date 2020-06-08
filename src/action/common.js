import { SHOW_LOADER } from './actionTypes';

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
