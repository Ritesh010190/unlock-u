import * as actionTypes from './actionTypes';
import {
	getOrgListApi,
	addOrgAPI,
} from '../services/OrgService';
import { showLoader } from './common';

const fetchOrgPending = () => ({
	type: actionTypes.FETCH_ORG_PENDING,
});
const fetchOrgCompleted = (payload) => ({
	type: actionTypes.FETCH_ORG_SUCCESS,
	payload,
});
const fetchOrgFailed = (error) => ({
	type: actionTypes.FETCH_ORG_FAILED,
	error,
});

export const getOrgList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchOrgPending());
		return getOrgListApi(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchOrgCompleted(response.data));
				} else {
					dispatch(fetchOrgFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchOrgFailed(error));
				dispatch(showLoader(false));
			});
	};
};

const addOrgPending = () => ({
	type: actionTypes.ADD_ORG_PENDING,
});
const addOrgCompleted = (payload) => ({
	type: actionTypes.ADD_ORG_SUCCESS,
	payload,
});
const addOrgFailed = (error) => ({
	type: actionTypes.ADD_ORG_FAILED,
	error,
});

export const addOrg = (data) => {
	return (dispatch) => {
		dispatch(addOrgPending());
		return addOrgAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(addOrgCompleted(response.data));
				} else {
					dispatch(addOrgFailed('failed'));
				}
			})
			.catch(() => {
				dispatch(addOrgFailed('failed'));
			});
	};
};

