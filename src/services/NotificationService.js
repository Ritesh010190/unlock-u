import { getRequest, deleteRequest, putRequest } from '../config/auth';
import { READ_ALERTS, NOTIFICATION, NOTIFICATION_V2 } from '../config/api-url';

export const fetchNotificationAPI = (data) => getRequest(`${NOTIFICATION}?${data}`, '');
export const readSingleNotificationAPI = (data) => putRequest(`${NOTIFICATION_V2}/${data}`, data);
export const deleteNotificationAPI = (data) => deleteRequest(`${NOTIFICATION_V2}/${data}`, data);
export const readAlertsAPI = (data) => getRequest(`${READ_ALERTS}?${data}`, data);
