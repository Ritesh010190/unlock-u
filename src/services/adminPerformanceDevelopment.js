import {
	PERFORMANCE_IMPROVEMENT_PLAN_EMAIL_CONF,
	PERFORMANCE_IMPROVEMENT_PLAN_SETTING,
	PERFORMANCE_IMPROVEMENT_PLAN_STATUS,
	PERFORMANCE_IMPROVEMENT_PLAN_STATUS_ENABLE,
} from '../config/api-url';
import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';

export const getPerformancePlanSettingAPI = (data) => getRequest(PERFORMANCE_IMPROVEMENT_PLAN_SETTING, data);
export const updatePerformancePlanSettingAPI = (data) => postRequest(PERFORMANCE_IMPROVEMENT_PLAN_SETTING, data);

export const getPerformancePlanStatusAPI = (data) => getRequest(PERFORMANCE_IMPROVEMENT_PLAN_STATUS, data);
export const insertPerformancePlanStatusAPI = (data) => postRequest(PERFORMANCE_IMPROVEMENT_PLAN_STATUS, data);
export const updatePerformancePlanStatusAPI = (data) => putRequest(PERFORMANCE_IMPROVEMENT_PLAN_STATUS, data);
export const deletePerformancePlanStatusAPI = (data) =>
	deleteRequest(`${PERFORMANCE_IMPROVEMENT_PLAN_STATUS}?${data}`, data);

export const updatePerformancePlanStatusEnableAPI = (data) =>
	putRequest(PERFORMANCE_IMPROVEMENT_PLAN_STATUS_ENABLE, data);

export const getPerformancePlanEmailConfAPI = (data) => getRequest(PERFORMANCE_IMPROVEMENT_PLAN_EMAIL_CONF, data);
export const updatedPerformancePlanEmailConfAPI = (data) => postRequest(PERFORMANCE_IMPROVEMENT_PLAN_EMAIL_CONF, data);
