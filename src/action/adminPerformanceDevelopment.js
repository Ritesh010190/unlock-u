import {
	deleteFeedbackStatusAPI,
	deletePerformancePlanStatusAPI,
	getFeedbackSettingAPI,
	getFeedbackStatusAPI,
	getPerformancePlanEmailConfAPI,
	getPerformancePlanSettingAPI,
	getPerformancePlanStatusAPI,
	insertFeedbackStatusAPI,
	insertPerformancePlanStatusAPI,
	updateFeedbackSettingAPI,
	updateFeedbackStatusAPI,
	updateFeedbackStatusEnableAPI,
	updatePerformancePlanSettingAPI,
	updatePerformancePlanStatusAPI,
	updatePerformancePlanStatusEnableAPI,
	updatedPerformancePlanEmailConfAPI,
} from '../services/adminPerformanceDevelopment';

// ===================================================
export const getPerformancePlanSetting = (data) => {
	return () => {
		return getPerformancePlanSettingAPI(data);
	};
};
export const updatePerformancePlanSetting = (data) => {
	return () => {
		return updatePerformancePlanSettingAPI(data);
	};
};
// ===================================================
export const getPerformancePlanStatus = (data) => {
	return () => {
		return getPerformancePlanStatusAPI(data);
	};
};
export const insertPerformancePlanStatus = (data) => {
	return () => {
		return insertPerformancePlanStatusAPI(data);
	};
};
export const updatePerformancePlanStatus = (data) => {
	return () => {
		return updatePerformancePlanStatusAPI(data);
	};
};
export const deletePerformancePlanStatus = (data) => {
	return () => {
		return deletePerformancePlanStatusAPI(data);
	};
};
// ===================================================
export const updatePerformancePlanStatusEnable = (data) => {
	return () => {
		return updatePerformancePlanStatusEnableAPI(data);
	};
};
// ===================================================
export const getPerformancePlanEmailConf = (data) => {
	return () => {
		return getPerformancePlanEmailConfAPI(data);
	};
};
export const updatedPerformancePlanEmailConf = (data) => {
	return () => {
		return updatedPerformancePlanEmailConfAPI(data);
	};
};
// ===================================================
// ===================================================
export const getFeedbackSetting = (data) => {
	return () => {
		return getFeedbackSettingAPI(data);
	};
};
export const updateFeedbackSetting = (data) => {
	return () => {
		return updateFeedbackSettingAPI(data);
	};
};
// ===================================================
export const getFeedbackStatus = (data) => {
	return () => {
		return getFeedbackStatusAPI(data);
	};
};
export const insertFeedbackStatus = (data) => {
	return () => {
		return insertFeedbackStatusAPI(data);
	};
};
export const updateFeedbackStatus = (data) => {
	return () => {
		return updateFeedbackStatusAPI(data);
	};
};
export const deleteFeedbackStatus = (data) => {
	return () => {
		return deleteFeedbackStatusAPI(data);
	};
};
// ===================================================
export const updateFeedbackStatusEnable = (data) => {
	return () => {
		return updateFeedbackStatusEnableAPI(data);
	};
};
// ===================================================
