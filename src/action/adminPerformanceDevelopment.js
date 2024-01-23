import {
	deletePerformancePlanStatusAPI,
	getPerformancePlanEmailConfAPI,
	getPerformancePlanSettingAPI,
	getPerformancePlanStatusAPI,
	insertPerformancePlanStatusAPI,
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
