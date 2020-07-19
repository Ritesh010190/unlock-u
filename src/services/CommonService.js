import { getRequest } from '../config/auth';
import { CYCLE_DETAILS, IMPORT_CYCLE_DETAILS } from '../config/api-url';

export const getCycleDetailsApi = (data) => getRequest(`${CYCLE_DETAILS}?${data}`, data);
export const getPreviousCycleDetailsApi = (data) => getRequest(`${IMPORT_CYCLE_DETAILS}?${data}`, data);
