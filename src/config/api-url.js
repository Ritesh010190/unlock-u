/** -------- Notification URL ------------ */
const NOTIFICATION_BASE_URL = 'https://okrnotifications-dev.compunnel.com/api/OkrNotifications';
export const FETCH_NOTIFICATION = `${NOTIFICATION_BASE_URL}/Notifications`;
export const READ_NOTIFICATION = `${NOTIFICATION_BASE_URL}/Readnotifications`;
export const DELETE_NOTIFICATION = `${NOTIFICATION_BASE_URL}/Deletenotifications`;

/** ------UserManagement------- */
export const UserManagement = 'https://management-dev.compunnel.com/api';
export const SIGN_IN = `${UserManagement}/UserManagement/Login`;

/** ------OkrManagement------- */
export const OkrManagement = 'https://okrservice-dev.compunnel.com/api/';

/** ------S3FileUpload------- */
export const S3FileUpload = 'https://management-dev.compunnel.com/api/UserManagement/UploadImage';

/** ------Reports------- */
export const Reports = 'https://okr-dev-reporting.compunnel.com/api/';

/** Global Search */
export const GLOBAL_SEARCH = `${UserManagement}/UserManagement/Search`;
