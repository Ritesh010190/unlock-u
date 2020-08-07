import { getRequest } from '../config/auth';
import { CYCLE_DETAILS, IMPORT_CYCLE_DETAILS, MASTER_DATA } from '../config/api-url';

export const getCycleDetailsApi = (data) => getRequest(`${CYCLE_DETAILS}?${data}`, data);
export const getMasterDataApi = (data) => getRequest(`${MASTER_DATA}`, data);
export const getPreviousCycleDetailsApi = (data) => getRequest(`${IMPORT_CYCLE_DETAILS}?${data}`, data);
