import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	GET_ALL_RECOGNIZATION,
	PERFORMANCE_ROLE_ASSIGNED,
	PERFORMANCE_ROLE_DETAIL,
} from '../config/api-url';

export const allRecognizeListApi = (data) => postRequest(`${GET_ALL_RECOGNIZATION}`, data);
/* export const addPerformanceCycleAPI = (data) => postRequest(`${ADD_PERFORMANCE_CYCLE}`, data);
export const updatePerformanceCycleAPI = (data) => putRequest(`${ADD_PERFORMANCE_CYCLE}`, data);
export const deletePerformanceCycleAPI = (data) => deleteRequest(`${ADD_PERFORMANCE_CYCLE}?${data}`, data);
export const performanceRoleAssignedAPI = (data) => getRequest(`${PERFORMANCE_ROLE_ASSIGNED}?${data}`, data);
export const performanceRoleDetailAPI = (data) => getRequest(`${PERFORMANCE_ROLE_DETAIL}?${data}`, data);
 */