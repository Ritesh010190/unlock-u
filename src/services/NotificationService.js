import { getRequest, deleteRequest, putRequest } from '../config/auth';
import { READ_ALERTS, NOTIFICATION } from '../config/api-url';

export const fetchNotificationAPI = (data) => getRequest(`${NOTIFICATION}?${data}`, '');
export const readAlertsAPI = (data) => getRequest(`${READ_ALERTS}?${data}`, data);
export const readSingleNotificationAPI = (data) => putRequest(`${NOTIFICATION}/${data}`, data);
export const deleteNotificationAPI = (data) => deleteRequest(`${NOTIFICATION}/${data}`, data);
