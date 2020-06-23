import { SHOW_LOADER, UPDATE_ROUTE, UPDATE_PAGE } from './actionTypes';

/**
 * renders loader on screen on update of props
 * @param {*} showLoaderStatus
 */
export const showLoader = (showLoaderStatus) => {
	return {
		type: SHOW_LOADER,
		payload: showLoaderStatus,
	};
};

/**
 * Update Route
 * @param {*} route
 */
export const updateRoute = (route) => {
	return {
		type: UPDATE_ROUTE,
		payload: route,
	};
};

/**
 * Update Route
 * @param {*} route
 */
export const updatePage = (page) => {
	return {
		type: UPDATE_PAGE,
		payload: page,
	};
};
