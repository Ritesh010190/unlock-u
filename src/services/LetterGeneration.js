import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	LG_CREATE_PERMISSION,
	LG_PERMISSION_SETTINGS,
	LG_REMOVE_PERMISSION,

} from '../config/api-url';

export const CreateUpdateAdminLGSettingsAPI = (data) => postRequest(`${LG_CREATE_PERMISSION}`, data);
export const RemoveAdminLGSettingsAPI = (data) => postRequest(`${LG_REMOVE_PERMISSION}`, data);
export const GetAdminLGSettingsAPI = (data) => getRequest(`${LG_PERMISSION_SETTINGS}`, data);

