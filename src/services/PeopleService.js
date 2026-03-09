import { getRequest } from '../config/auth';
import { PEOPLE_ALIGNMENT_VIEW } from '../config/api-url';

export const getPeoplesApi = (data) => getRequest(`${PEOPLE_ALIGNMENT_VIEW}?${data}`, data);
