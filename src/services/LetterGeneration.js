import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	LG_CREATE_PERMISSION,
	LG_PERMISSION_SETTINGS,
	LG_REMOVE_PERMISSION,

} from '../config/api-url';

export const createUpdateAdminLGSettingsAPI = (data) => postRequest(`${LG_CREATE_PERMISSION}`, data);
export const removeAdminLGSettingsAPI = (data) => postRequest(`${LG_REMOVE_PERMISSION}`, data);
export const getAdminLGSettingsAPI = (data) => getRequest(`${LG_PERMISSION_SETTINGS}`, data);

