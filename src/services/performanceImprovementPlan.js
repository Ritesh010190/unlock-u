import { getRequest, postRequest } from '../config/auth';
import { PIP_NOMINEE_SEARCH, PIP_CREATE_PIP_PLAN } from '../config/api-url';

export const getPIPNomineeSearchAPI = (data) => getRequest(`${PIP_NOMINEE_SEARCH}?${data}`, data);
export const createPIPPlanAPI = (data) => postRequest(`${PIP_CREATE_PIP_PLAN}`, data);
