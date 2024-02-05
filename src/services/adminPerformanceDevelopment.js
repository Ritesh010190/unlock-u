import {
	PERFORMANCE_IMPROVEMENT_PLAN_EMAIL_CONF,
	PERFORMANCE_IMPROVEMENT_PLAN_SETTING,
	PIP_RESOLVE_PLAN_STATUS,
	PERFORMANCE_IMPROVEMENT_PLAN_STATUS_ENABLE,
	FEEDBACK_SETTING,
	FEEDBACK_STATUS,
	FEEDBACK_STATUS_ENABLE,
	PERFORMANCE_IMPROVEMENT_PLAN_UPDATE_EMAIL_CONF,
} from '../config/api-url';
import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';

export const getPerformancePlanSettingAPI = (data) => getRequest(PERFORMANCE_IMPROVEMENT_PLAN_SETTING, data);
export const updatePerformancePlanSettingAPI = (data) => postRequest(PERFORMANCE_IMPROVEMENT_PLAN_SETTING, data);

export const getPerformancePlanStatusAPI = (data) => getRequest(PIP_RESOLVE_PLAN_STATUS, data);
export const insertPerformancePlanStatusAPI = (data) => postRequest(PIP_RESOLVE_PLAN_STATUS, data);
export const updatePerformancePlanStatusAPI = (data) => putRequest(PIP_RESOLVE_PLAN_STATUS, data);
export const deletePerformancePlanStatusAPI = (data) => deleteRequest(`${PIP_RESOLVE_PLAN_STATUS}?${data}`, data);

export const updatePerformancePlanStatusEnableAPI = (data) =>
	putRequest(PERFORMANCE_IMPROVEMENT_PLAN_STATUS_ENABLE, data);

export const getPerformancePlanEmailConfAPI = (data) => getRequest(PERFORMANCE_IMPROVEMENT_PLAN_EMAIL_CONF, data);
export const updatedPerformancePlanEmailConfAPI = (data) =>
	postRequest(PERFORMANCE_IMPROVEMENT_PLAN_UPDATE_EMAIL_CONF, data);
// ============================================================================
// ============================================================================
export const getFeedbackSettingAPI = (data) => getRequest(FEEDBACK_SETTING, data);
export const updateFeedbackSettingAPI = (data) => postRequest(FEEDBACK_SETTING, data);

export const getFeedbackStatusAPI = (data) => getRequest(FEEDBACK_STATUS, data);
export const insertFeedbackStatusAPI = (data) => postRequest(FEEDBACK_STATUS, data);
export const updateFeedbackStatusAPI = (data) => putRequest(FEEDBACK_STATUS, data);
export const deleteFeedbackStatusAPI = (data) => deleteRequest(`${FEEDBACK_STATUS}?${data}`, data);

export const updateFeedbackStatusEnableAPI = (data) => putRequest(FEEDBACK_STATUS_ENABLE, data);
