import {
	addPerformanceCycleAPI,
	cycleDateOverlapAPI,
	deletePerformanceCycleAPI,
	isNewPerformanceRoleAPI,
	performanceCycleActiveCycleAPI,
	performanceCycleCycleAPI,
	performanceCycleExcludeEmployeeListAPI,
	performanceCycleIncludeEmployeeAPI,
	performanceCycleLinkedFormAPI,
	performanceCycleListAPI,
	performanceRoleAssignedAPI,
	performanceRoleDetailAPI,
	userDepartmentListAPI,
	publishPerformanceCycleAPI,
	ratingFormCreateAPI,
	ratingFormDeleteAPI,
	ratingFormDetailsDeleteAPI,
	ratingFormListAPI,
	ratingFormUpdateAPI,
	updatePerformanceCycleAPI,
} from '../services/adminSettingsService';
import {
	PERFORMANCE_REVIEW_ROLE_LIST_FAILED,
	PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS,
	PERFORMANCE_REVIEW_CORE_VALUE_LIST_SUCCESS,
	PERFORMANCE_REVIEW_CORE_VALUE_LIST_FAILED,
	UPDATE_COMPETENCY_RATING_TAB_VALUE,
	CURRENT_TAB_SELECTION,
} from './actionTypes';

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

export const updatePerformanceCycle = (data) => {
	return () => {
		return updatePerformanceCycleAPI(data);
	};
};

export const publishPerformanceCycle = (data, queryParams) => {
	return () => {
		return publishPerformanceCycleAPI(data, queryParams);
	};
};

export const deletePerformanceCycle = (data) => {
	return () => {
		return deletePerformanceCycleAPI(data);
	};
};

export const performanceCycleLinkedForm = (data) => {
	return () => {
		return performanceCycleLinkedFormAPI(data);
	};
};

export const performanceCycleCycle = (data) => {
	return () => {
		return performanceCycleCycleAPI(data);
	};
};

export const performanceCycleActiveCycle = (data) => {
	return () => {
		return performanceCycleActiveCycleAPI(data);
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

const performanceRoleAssignedForCodeValueCompleted = (payload) => ({
	type: PERFORMANCE_REVIEW_CORE_VALUE_LIST_SUCCESS,
	payload,
});
const performanceRoleAssignedForCodeValueFailed = (error) => ({
	type: PERFORMANCE_REVIEW_CORE_VALUE_LIST_FAILED,
	payload: error,
});

export const performanceRoleAssignedForCodeValue = (data) => {
	return (dispatch) => {
		return performanceRoleAssignedAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(performanceRoleAssignedForCodeValueCompleted(response?.data));
				} else {
					dispatch(performanceRoleAssignedForCodeValueFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(performanceRoleAssignedForCodeValueFailed(error));
			});
		// return performanceRoleAssignedAPI(data);
	};
};

export const performanceCycleExcludeEmployeeList = (data) => {
	return () => {
		return performanceCycleExcludeEmployeeListAPI(data);
	};
};

export const performanceCycleIncludeEmployee = (data) => {
	return () => {
		return performanceCycleIncludeEmployeeAPI(data);
	};
};

export const performanceRoleDetail = (data) => {
	return () => {
		return performanceRoleDetailAPI(data);
	};
};

export const userDepartmentList = (data) => {
	return () => {
		return userDepartmentListAPI(data);
	};
};

export const ratingFormList = (data) => {
	return () => {
		return ratingFormListAPI(data);
	};
};

export const cycleDateOverlap = (data) => {
	return () => {
		return cycleDateOverlapAPI(data);
	};
};

export const ratingFormCreate = (data) => {
	return () => {
		return ratingFormCreateAPI(data);
	};
};

export const ratingFormUpdate = (data) => {
	return () => {
		return ratingFormUpdateAPI(data);
	};
};

export const ratingFormDelete = (data) => {
	return () => {
		return ratingFormDeleteAPI(data);
	};
};

export const ratingFormDetailsDelete = (data) => {
	return () => {
		return ratingFormDetailsDeleteAPI(data);
	};
};

export const isNewPerformanceRole = (data) => {
	return () => {
		return isNewPerformanceRoleAPI(data);
	};
};

export const updateCompetencyRatingSettingTabValue = (payload) => ({
	type: UPDATE_COMPETENCY_RATING_TAB_VALUE,
	payload,
});

export const updateCurrenTabSelection = (payload) => ({
	type: CURRENT_TAB_SELECTION,
	payload,
});
