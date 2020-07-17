import { getRequest } from '../config/auth';
import { CYCLE_DETAILS } from '../config/api-url';

export const getCycleDetailsApi = (data) => getRequest(`${CYCLE_DETAILS}?${data}`, data);
