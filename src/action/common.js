import * as actionTypes from './actionTypes';
import {
	getCycleDetailsApi,
	getPreviousCycleDetailsApi,
	getMasterDataApi,
	getUsersByIdAPI,
	getOrganizationObjectiveApi,
	getGuidedTourDataApi,
	getGuidedTourActivityDataApi,
	isFederationUserApi,
} from '../services/CommonService';
import { setLocalStorageItem } from '../services/StorageService';

/**
 * renders loader on screen on update of props
 * @param {*} showLoaderStatus
 */
export const showLoader = (showLoaderStatus) => {
	return {
		type: actionTypes.SHOW_LOADER,
		payload: showLoaderStatus,
	};
};

/**
 * Update Route
 * @param {*} route
 */
export const updateRoute = (route) => {
	setLocalStorageItem('currentRoute', route);
	return {
		type: actionTypes.UPDATE_ROUTE,
		payload: route,
	};
};

/**
 * Update Route
 * @param {*} route
 */
export const updatePrevRoute = (route) => {
	return {
		type: actionTypes.UPDATE_PREV_ROUTE,
		payload: route,
	};
};

/**
 * Update Page
 * @param {*} route
 */
export const updatePage = (page) => {
	return {
		type: actionTypes.UPDATE_PAGE,
		payload: page,
	};
};

export const getCycleDetails = (id) => {
	return () => {
		return getCycleDetailsApi(id);
	};
};

export const getOrganizationObjective = (id) => {
	return () => {
		return getOrganizationObjectiveApi(id);
	};
};

export const getPreviousCycleDetails = (id) => {
	return () => {
		return getPreviousCycleDetailsApi(id);
	};
};

const fetchMasterDataPending = () => ({
	type: actionTypes.FETCH_MASTER_DATA_PENDING,
});
const fetchMasterDataCompleted = (payload) => ({
	type: actionTypes.FETCH_MASTER_DATA_SUCCESS,
	payload,
});
const fetchMasterDataFailed = (error) => ({
	type: actionTypes.FETCH_MASTER_DATA_FAILED,
	error,
});

export const getMasterData = (data) => {
	return (dispatch) => {
		dispatch(fetchMasterDataPending());
		return getMasterDataApi(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchMasterDataCompleted(response.data));
				} else {
					dispatch(fetchMasterDataFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(fetchMasterDataFailed(error));
			});
	};
};

export const getUserById = (data) => {
	return () => {
		return getUsersByIdAPI(data);
	};
};

export const showHideSnackbar = (data) => {
	return { type: actionTypes.SHOW_HIDE_SNACKBAR, payload: data };
};

export const updateGoalType = (data) => {
	return {
		type: actionTypes.UPDATE_GOAT_TYPE,
		payload: data,
	};
};

/**current dashboard tab  */
export const currentDashboardTab = (currentTab) => {
	return {
		type: actionTypes.CURRENT_DASHBOARD_TAB,
		currentTab,
	};
};

/**Guided Tour Data */

export const showGuidedTour = (guideTourVisible) => {
	return {
		type: actionTypes.SHOW_GUIDED_TOUR,
		guideTourVisible,
	};
};

export const userClosedGuidedTour = (isClosedByUser) => {
	return {
		type: actionTypes.USER_CLOSED_GUIDED_TOUR,
		isClosedByUser,
	};
};

const fetchGuidedTourDataPending = () => ({
	type: actionTypes.FETCH_GUIDED_DATA_PENDING,
});
const fetchGuidedTourDataCompleted = (payload) => ({
	type: actionTypes.FETCH_GUIDED_DATA_SUCCESS,
	payload,
});
const fetchGuidedTourDataFailed = (error) => ({
	type: actionTypes.FETCH_GUIDED_DATA_FAILED,
	error,
});

export const getGuidedTourData = () => {
	return (dispatch) => {
		dispatch(fetchGuidedTourDataPending());
		return getGuidedTourDataApi()
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchGuidedTourDataCompleted(response.data));
				} else {
					dispatch(fetchGuidedTourDataFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(fetchGuidedTourDataFailed(error));
			});
	};
};

export const getGuidedTourActivity = (data) => {
	return () => {
		return getGuidedTourActivityDataApi(data);
	};
};

//change cycle based on notification

export const changeCycleId = (data) => {
	return {
		type: actionTypes.CHANGE_CYCLE,
		data,
	};
};

const isFederationUserPending = () => ({
	type: actionTypes.IS_FEDERATION_USER_PENDING,
});
const isFederationUserCompleted = (payload) => ({
	type: actionTypes.IS_FEDERATION_USER_SUCCESS,
	payload,
});
const isFederationUserFailed = (error) => ({
	type: actionTypes.IS_FEDERATION_USER_FAILED,
	error,
});
export const isFederationUser = (emailId) => {
	return (dispatch) => {
		dispatch(isFederationUserPending());
		return isFederationUserApi(emailId)
			.then((response) => {
				if (response.status === 200) {
					dispatch(isFederationUserCompleted(response.data));
				} else {
					dispatch(isFederationUserFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(isFederationUserFailed(error));
			});
	};
};
