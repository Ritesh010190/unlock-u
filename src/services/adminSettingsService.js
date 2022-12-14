import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	ADD_PERFORMANCE_CYCLE,
	PERFORMANCE_CYCLE_LIST,
	PERFORMANCE_ROLE_ASSIGNED,
	RATING_FORM,
	RATING_FORM_DETAILS,
	RATING_FORM_LIST,
} from '../config/api-url';

export const performanceCycleListAPI = (data) => postRequest(`${PERFORMANCE_CYCLE_LIST}`, data);
export const addPerformanceCycleAPI = (data) => postRequest(`${ADD_PERFORMANCE_CYCLE}`, data);
export const performanceRoleAssignedAPI = (data) => getRequest(`${PERFORMANCE_ROLE_ASSIGNED}?${data}`, data);

export const ratingFormListAPI = (data) => postRequest(`${RATING_FORM_LIST}`, data);
export const ratingFormAPI = (data) => getRequest(`${RATING_FORM}`, data);
export const ratingFormCreateAPI = (data) => postRequest(`${RATING_FORM}`, data);
export const ratingFormUpdateAPI = (data) => putRequest(`${RATING_FORM}`, data);
export const ratingFormDeleteAPI = (data) => deleteRequest(`${RATING_FORM}`, data);
export const ratingFormDetailsDeleteAPI = (data) => deleteRequest(`${RATING_FORM_DETAILS}`, data);
