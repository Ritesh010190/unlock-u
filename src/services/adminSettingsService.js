import { postRequest } from '../config/auth';
import { PERFORMANCE_CYCLE_LIST } from '../config/api-url';

export const performanceCycleListAPI = (data) => postRequest(`${PERFORMANCE_CYCLE_LIST}`, data);
