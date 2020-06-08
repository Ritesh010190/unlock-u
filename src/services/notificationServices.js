import { getRequest, postRequest, deleteRequest, putRequest } from '../common/helper';
import { Notification } from '../config/api-url';


export const fetchNotificationAPI = (data) => getRequest(`${Notification}notifications?${data}`, data);
export const readNotificationAPI = (data) => getRequest(`${Notification}Readnotifications?${data}`, data);
export const deleteNotificationAPI = (data) => getRequest(`${Notification}Readnotifications?${data}`, data);