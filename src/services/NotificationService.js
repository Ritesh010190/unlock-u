import { getRequest, deleteRequest, putRequest } from '../config/auth';
import { READ_ALERTS, NOTIFICATION, NOTIFICATION_LISTING, UNREAD_NOTIFICATION } from '../config/api-url';

export const fetchUnreadNotificationAPI = (data) => getRequest(`${UNREAD_NOTIFICATION}?${data}&AppId=3&AppId=5`, '');
export const fetchNotificationAPI = (data) => getRequest(`${NOTIFICATION_LISTING}?${data}&AppId=3&AppId=5`, '');
export const fetchNotificationForAdminAPI = (data) => getRequest(`${NOTIFICATION_LISTING}?${data}&AppId=4`, '');
export const readSingleNotificationAPI = (data) => putRequest(`${NOTIFICATION}/${data}`, data);
export const deleteNotificationAPI = (data) => deleteRequest(`${NOTIFICATION}/${data}`, data);
export const readAlertsAPI = (data) => getRequest(`${READ_ALERTS}?${data}`, data);
