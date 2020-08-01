import { getRequest, postRequest } from '../config/auth';
import {
	LIST_ROLES,
	ADD_ROLES,
} from '../config/api-url';

export const getRolesListApi = (data) => getRequest(`${LIST_ROLES}?${data}`, data);
export const addRolesAPI = (employeeCode, data) => postRequest(`${ADD_ROLES}?loginEmpCode=${employeeCode}`, data);
