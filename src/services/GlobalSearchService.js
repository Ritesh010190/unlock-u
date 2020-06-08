import { getRequest } from '../common/helper';
import { GLOBAL_SEARCH } from '../config/api-url';

export const globalSearchAPI = (data) => getRequest(`${GLOBAL_SEARCH}?finder=${data}`, data);
