export const BaseUrl = process.env.REACT_APP_API_BASEURL;
export const BaseBlobUrl = process.env.REACT_APP_BLOB_BASEURL;

/** notification */
export const NOTIFICATION_BASE_URL = `${BaseUrl}/notification/api/v2/OkrNotifications`; //'https://okrnotifications-dev.compunnel.com/api/OkrNotifications';

/** user management  */
export const OkrUserManagement = `${BaseUrl}/user`;
export const UserManagement = `${BaseUrl}/admin/api`; //'https://management-dev.compunnel.com/api';
// export const UserManagement = `https://localhost:44332/api`; //'https://management-dev.compunnel.com/api';

/** okr management  */
export const OkrManagement = `${BaseUrl}/okr/api`; //'https://okrservice-dev.compunnel.com/api';

/** report  */
export const Reports = 'https://okr-dev-reporting.compunnel.com/api/'; //'https://okr-dev-reporting.compunnel.com/api/';

/** feedback */
export const FEEDBACK_BASE_URL = `${BaseUrl}/feedback/api`; //'https://feedback-api-dev.compunnel.com/api';

/** alignment */
export const AlignmentMap = `${BaseUrl}/okr/api`; //'https://okrservice-dev.compunnel.com/api';

/** tenant */
export const Tenant = `${BaseUrl}/tenant`; //'https://okrservice-dev.compunnel.com/api';

/**Guided Tour */
export const GuideTour = `${BaseUrl}/guidedtour/api/GuidedTour`;

/**Onboarding */
export const Onboarding = `${BaseUrl}/guidedtour/api/OnBoarding`;

/**Okrtrail */
export const OkrTrial = `${BaseUrl}/okrtrial`;

/** Admin */
export const AdminRoles = `${BaseUrl}/okrauth`;

/**Bilk CSV Template url */
export const BulkCsvTemplateUrl = `${BaseBlobUrl}/common/BulkUploadEmployeeTemplate.csv`;
