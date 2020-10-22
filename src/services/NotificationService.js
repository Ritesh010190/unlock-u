import { getRequest, deleteRequest, putRequest } from '../config/auth';
import { READ_ALERTS, NOTIFICATION_V2 } from '../config/api-url';

export const fetchNotificationAPI = (data) => getRequest(`${NOTIFICATION_V2}?${data}&AppId=3&AppId=5`, '');
export const fetchNotificationForAdminAPI = (data) => getRequest(`${NOTIFICATION_V2}?${data}&AppId=4`, '');
export const readSingleNotificationAPI = (data) => putRequest(`${NOTIFICATION_V2}/${data}`, data);
export const deleteNotificationAPI = (data) => deleteRequest(`${NOTIFICATION_V2}/${data}`, data);
export const readAlertsAPI = (data) => getRequest(`${READ_ALERTS}?${data}`, data);
