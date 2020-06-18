import { getRequest } from '../config/auth';
import { OKR_LISTING } from '../config/api-url';

export const getObjectiveListApi = (data) => getRequest(`${OKR_LISTING}?${data}`, data);
