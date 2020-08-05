import * as actionTypes from './actionTypes';
import { getOrgListApi, addOrgAPI, addParentAPI } from '../services/OrgService';

const fetchOrgPending = () => ({
	type: actionTypes.FETCH_ORG_PENDING,
});
export const fetchOrgCompleted = (payload) => ({
	type: actionTypes.FETCH_ORG_SUCCESS,
	payload,
});
export const fetchOrgFailed = (error) => ({
	type: actionTypes.FETCH_ORG_FAILED,
	error,
});

export const getOrgList = () => {
	return (dispatch) => {
		dispatch(fetchOrgPending());
		return getOrgListApi();
	};
};

const addOrgPending = () => ({
	type: actionTypes.ADD_ORG_PENDING,
});
export const addOrgCompleted = (payload) => ({
	type: actionTypes.ADD_ORG_SUCCESS,
	payload,
});
export const addOrgFailed = (error) => ({
	type: actionTypes.ADD_ORG_FAILED,
	error,
});

export const addOrg = (data) => {
	return (dispatch) => {
		dispatch(addOrgPending());
		return addOrgAPI(data);
	};
};

export const addParent = (data) => {
	return (dispatch) => {
		dispatch(addOrgPending());
		return addParentAPI(data);
	};
};
