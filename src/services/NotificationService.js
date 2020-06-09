import { getRequest, postRequest } from '../config/auth';
import { FETCH_NOTIFICATION, READ_NOTIFICATION, DELETE_NOTIFICATION } from '../config/api-url';

export const fetchNotificationAPI = (data) => getRequest(`${FETCH_NOTIFICATION}?${data}`, '');
export const readNotificationAPI = (data) => getRequest(`${READ_NOTIFICATION}?${data}`, data);
export const deleteNotificationAPI = (data) => getRequest(`${DELETE_NOTIFICATION}?${data}`, data);
