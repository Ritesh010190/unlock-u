import {
	addPerformanceCycleAPI,
	performanceCycleListAPI,
	performanceRoleAssignedAPI,
} from '../services/adminSettingsService';
import { PERFORMANCE_REVIEW_ROLE_LIST_FAILED, PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS } from './actionTypes';

export const getPerformanceCycleList = (data) => {
	return () => {
		return performanceCycleListAPI(data);
	};
};

export const addPerformanceCycle = (data) => {
	return () => {
		return addPerformanceCycleAPI(data);
	};
};

const userVersionUpdateCompleted = (payload) => ({
	type: PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS,
	payload,
});
const userVersionUpdateFailed = (error) => ({
	type: PERFORMANCE_REVIEW_ROLE_LIST_FAILED,
	payload: error,
});

export const performanceRoleAssigned = (data) => {
	return (dispatch) => {
		return performanceRoleAssignedAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(userVersionUpdateCompleted(response?.data));
				} else {
					dispatch(userVersionUpdateFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(userVersionUpdateFailed(error));
			});
		// return performanceRoleAssignedAPI(data);
	};
};
