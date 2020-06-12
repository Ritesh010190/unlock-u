import { getRequest } from '../config/auth';
import { GLOBAL_SEARCH } from '../config/api-url';

export const globalSearchAPI = (data, page) => getRequest(`${GLOBAL_SEARCH}?finder=${data}&page=${page}`, data);
