import { getRequest } from '../config/auth';
import { GLOBAL_SEARCH } from '../config/api-url';

export const globalSearchAPI = (data) => getRequest(`${GLOBAL_SEARCH}?finder=${data}`, data);
