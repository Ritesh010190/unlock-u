import * as actionTypes from './actionTypes';
import {
	getRolesListApi,
	addRolesAPI,
} from '../services/RolesService';
import { showLoader } from './common';

const fetchRolesPending = () => ({
	type: actionTypes.FETCH_ROLES_PENDING,
});
const fetchRolesCompleted = (payload) => ({
	type: actionTypes.FETCH_ROLES_SUCCESS,
	payload,
});
const fetchRolesFailed = (error) => ({
	type: actionTypes.FETCH_ROLES_FAILED,
	error,
});

export const getRolesList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchRolesPending());
		return getRolesListApi(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchRolesCompleted(response.data));
				} else {
					dispatch(fetchRolesFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchRolesFailed(error));
				dispatch(showLoader(false));
			});
	};
};

const addRolesPending = () => ({
	type: actionTypes.ADD_ROLES_PENDING,
});
const addRolesCompleted = (payload) => ({
	type: actionTypes.ADD_ROLES_SUCCESS,
	payload,
});
const addRolesFailed = (error) => ({
	type: actionTypes.ADD_ROLES_FAILED,
	error,
});

export const addRoles = (employeeCode, data) => {
	return (dispatch) => {
		dispatch(addRolesPending());
		return addRolesAPI(employeeCode, data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(addRolesCompleted(response.data));
				} else {
					dispatch(addRolesFailed('failed'));
				}
			})
			.catch(() => {
				dispatch(addRolesFailed('failed'));
			});
	};
};

