import { getRequest } from '../config/auth';
import { GLOBAL_SEARCH } from '../config/api-url';

export const globalSearchAPI = (data, page, pageSize) =>
	getRequest(`${GLOBAL_SEARCH}?finder=${data}&page=${page}&pagesize=${pageSize}`, data);
