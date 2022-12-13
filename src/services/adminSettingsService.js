import { getRequest, postRequest } from '../config/auth';
import { ADD_PERFORMANCE_CYCLE, PERFORMANCE_CYCLE_LIST, PERFORMANCE_ROLE_ASSIGNED } from '../config/api-url';

export const performanceCycleListAPI = (data) => postRequest(`${PERFORMANCE_CYCLE_LIST}`, data);
export const addPerformanceCycleAPI = (data) => postRequest(`${ADD_PERFORMANCE_CYCLE}`, data);
export const performanceRoleAssignedAPI = (data) => getRequest(`${PERFORMANCE_ROLE_ASSIGNED}`, data);
