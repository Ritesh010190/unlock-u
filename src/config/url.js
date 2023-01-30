export const BaseUrl = process.env.REACT_APP_API_BASEURL;
export const BaseBlobUrl = process.env.REACT_APP_BLOB_BASEURL;
export const BaseUnlockU = process.env.REACT_APP_UNLOCK_U_SERVER;
export const BaseUnlockUToken = process.env.REACT_APP_UNLOCK_U_TOKEN;

export const TrialEnvApiUrl = 'https://unlockokr-apim-trial.azure-api.net';
/** notification */
export const NOTIFICATION_BASE_URL = `${BaseUrl}/notification/api/v2/OkrNotifications`;

/** user management  */
export const OkrUserManagement = `${BaseUrl}/user`;
export const OkrAuth = `${BaseUrl}/auth`;
export const UserManagement = `${BaseUrl}/admin/api`;
export const TeamManagement = `${BaseUrl}/team`;
export const UnlockUServer = `${BaseUnlockU}`;

/** okr management  */
export const OkrManagement = `${BaseUrl}/okr/api`;
export const OkrDBLogin = `${BaseUrl}?/Identity?`;

/** report  */
export const Reports = 'https://okr-dev-reporting.compunnel.com/api/';

/** feedback */
export const FEEDBACK_BASE_URL = `${BaseUrl}/feedback/api`;

/** alignment */
export const AlignmentMap = `${BaseUrl}/okr/api`;

/** tenant */
export const Tenant = `${BaseUrl}/tenant`;

/**Guided Tour */
export const GuideTour = `${BaseUrl}/guidedtour/api/GuidedTour`;

/**Onboarding */
export const Onboarding = `${BaseUrl}/guidedtour/api/OnBoarding`;

/**Okrtrail */
export const OkrTrial = `${BaseUrl}/okrtrial`;

/** Admin */
export const AdminRoles = `${BaseUrl}/auth`;

/**Bilk CSV Template url */
export const BulkCsvTemplateUrl = `${BaseBlobUrl}/common/BulkUploadEmployeeTemplate.csv`;

/**Bulk Emails CSV Template url */
export const BulkEmailCsvTemplateUrl = `${BaseBlobUrl}/common/BulkEmailUpdateTemplate.csv`;

/**Bulk Team CSV Template url */
export const BulkTeamCsvTemplateUrl = `${BaseBlobUrl}/common/TeamBulkUploadTemplate.csv`;

/** team management  */
export const OkrTeamManagement = `${BaseUrl}/team`;

/** okr reports  */
export const OkrReports = `${BaseUrl}/report`;

/** Task */
export const OkrTask = `${BaseUrl}/task`;

/** Notes */
export const okrNote = `${BaseUrl}/note`;

/** Conversations */
export const okrConversation = `${BaseUrl}/conversation`;

/** Checkins */
export const okrCheckins = `${BaseUrl}/checkin`;

// Trial Env Api
export const OkrTrialEnv = `${BaseUrl}/okrtrial`;

// Get about us details
export const versionDetails = `${UserManagement}/Master`;
