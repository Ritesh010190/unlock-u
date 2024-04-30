import { downloadXLSFile, getRequest, postRequest, putRequest, uploadFile } from '../config/auth';
import {
	CYCLE_DETAILS,
	IMPORT_CYCLE_DETAILS,
	GET_USER_BY_ID,
	GUIDED_TOUR,
	GUIDED_TOUR_ANY_ACTIVITY,
	IS_FEDERATION_USER,
	GET_VERSION_DETAILS,
	USER_VERSION,
	GET_RECOMMENDED_COURSES,
	DASHBOARD_WIDGET_DATA,
	DASHBOARD_FEEDBACK_REQUEST_ONE_ON_ONE,
	ASSESSMENT_QUICK_STATUS_REPORT,
	ASSESSMENT_DETAILED_STATUS_REPORT,
	USER_LIST_REPORT,
	USER_FORCE_LOGOUT,
	ONE_ON_ONE_REPORT,
	RECOGNITION_REPORT,
	CHECK_IN_REPORT,
	EXPORT_MY_OKR_REPORT,
	TENANT_DOWNTIME,
	PERFORMANCE_SNAPSHOT_ENGAGEMENT,
	PERFORMANCE_SNAPSHOT_FEEDBACK_DETAILS,
	PERFORMANCE_SNAPSHOT_PROCESS,
	DASHBOARD_ASSESSMENT_DATA,
	GET_TEMPLATE_LIST,
	GET_TEMPLATE_COLUMN_LIST_BY_TEMPLATE_ID,
	ADD_COLUMN_IN_TEMPLATE,
	ADD_NEW_TEMPLATE,
	GENERATE_SAMPLE_TEMPLATE_BY_TEMPLATE_ID,
	UPLOAD_TEMPLATE_DATA,
	GENERATE_LETTER,
	GET_UPLOADED_LETTER_INFORMATION_BY_PARAMETERS,
	PREVIEW_LETTER,
	DELETE_LETTER_INFORMATION,
	SEND_LETTER_EMAIL,
	VALIDATE_LETTER,
	SCHEDULE_LETTER_EMAIL,
	DOWNLOAD_ZIP,
} from '../config/api-url';

export const getCycleDetailsApi = (data) => getRequest(`${CYCLE_DETAILS}?${data}`, data);
export const getPreviousCycleDetailsApi = (data) => getRequest(`${IMPORT_CYCLE_DETAILS}?${data}`, data);

export const getUsersByIdAPI = (data) => getRequest(`${GET_USER_BY_ID}?${data}`, data);

/**Guided tour */
export const getGuidedTourDataApi = (data) => getRequest(`${GUIDED_TOUR}`, data);
export const getGuidedTourActivityDataApi = (data) => getRequest(`${GUIDED_TOUR_ANY_ACTIVITY}`);

export const isFederationUserApi = (emailId) => getRequest(`${IS_FEDERATION_USER}?emailId=${emailId}`);

// GET version details API
export const getVersionDetailsAPI = () => getRequest(`${GET_VERSION_DETAILS}`);

//User Version
export const getUserVersionAPI = () => getRequest(`${USER_VERSION}`);
export const updateUserVersionAPI = (data) => postRequest(`${USER_VERSION}?${data}`);
export const updateUserForceLogoutAPI = (data) => postRequest(`${USER_FORCE_LOGOUT}`, data);

export const getRecommendedCoursesApi = (data) => postRequest(`${GET_RECOMMENDED_COURSES}`, data);
export const getDashboardWidgetDataApi = (data) => getRequest(`${DASHBOARD_WIDGET_DATA}`);
export const getDashboardAssessmentDataApi = (data) => getRequest(`${DASHBOARD_ASSESSMENT_DATA}`);
export const getLandingFeedbackRequest1On1CountApi = (data) =>
	getRequest(`${DASHBOARD_FEEDBACK_REQUEST_ONE_ON_ONE}?employeeId=${data}`);
/**
 * API Performance Assessment Reports
 */
export const performanceAssessmentQuickStatusReportAPI = (data) =>
	downloadXLSFile(`${ASSESSMENT_QUICK_STATUS_REPORT}?${data}`, data);
export const performanceAssessmentDetailedStatusReportAPI = (data) =>
	downloadXLSFile(`${ASSESSMENT_DETAILED_STATUS_REPORT}?${data}`, data);

export const userListReportAPI = (data) => downloadXLSFile(`${USER_LIST_REPORT}?${data}`, data);

export const oneOnOneReportAPI = (data) => downloadXLSFile(`${ONE_ON_ONE_REPORT}?${data}`, data);
export const recognitionReportAPI = (data) => downloadXLSFile(`${RECOGNITION_REPORT}?${data}`, data);
export const checkInReportAPI = (data) => downloadXLSFile(`${CHECK_IN_REPORT}?${data}`, data);
export const exportMyOkrReportAPI = (data) => downloadXLSFile(`${EXPORT_MY_OKR_REPORT}?${data}`, data);
export const getTenantDowntimeApi = (data) => postRequest(`${TENANT_DOWNTIME}`, data);

export const getChatBotAPI = (data) => postRequest(`${"https://aiauthor-api.unlocku.com/chat"}`, data);
export const getChatHistoryApi = (data) => postRequest(`${"https://aiauthor-api.unlocku.com/chat_history"}`, data);

/**
 * User Template List API call
 */
export const getTemplateListAPI = (data) => getRequest(`${GET_TEMPLATE_LIST}`, data);
export const getTemplateColumnListByTemplateIdAPI = (data) => getRequest(`${GET_TEMPLATE_COLUMN_LIST_BY_TEMPLATE_ID}?templateId=${data.templateId}`, data);
export const addColumnInTemplateAPI = (data) => postRequest(`${ADD_COLUMN_IN_TEMPLATE}`, data);
export const addNewTemplateAPI = (data) => postRequest(`${ADD_NEW_TEMPLATE}`, data);
export const getSampleTemplateByTemplateIdAPI = (data) => getRequest(`${GENERATE_SAMPLE_TEMPLATE_BY_TEMPLATE_ID}?templateId=${data.templateId}`, data);
export const uploadTemplateDataAPI = (data) => postRequest(`${UPLOAD_TEMPLATE_DATA}?templateId=${data.templateId}`, data.formData);
export const getGeneratedLetterAPI = (data) => postRequest(`${GENERATE_LETTER}`, data);
export const getPreviewLetterAPI = (data) => getRequest(`${PREVIEW_LETTER}?letterInformationId=${data.letterInformationId}`, data);
export const getUploadedLetterInformationByParametersAPI = (data) => getRequest(`${GET_UPLOADED_LETTER_INFORMATION_BY_PARAMETERS}?templateId=${data.templateId}&year=${data.year}`, data);
export const deleteLetterInformationAPI = (data) => postRequest(`${DELETE_LETTER_INFORMATION}`, data);
export const sendLetterEmailAPI = (data) => postRequest(`${SEND_LETTER_EMAIL}`, data);
export const validateLetterAPI = (data) => postRequest(`${VALIDATE_LETTER}?templateId=${data.templateId}`, data.formData);
export const scheduleLetterEmailAPI = (data) => postRequest(`${SCHEDULE_LETTER_EMAIL}`, data);
export const downloadZipAPI = (data) => postRequest(`${DOWNLOAD_ZIP}`, data);

/**
 * User Performance Snapshot API call
 */
export const getEngagementAPI = (data) => getRequest(`${PERFORMANCE_SNAPSHOT_ENGAGEMENT}?${data}`, data);
export const getFeedbackDetailsAPI = (data) => getRequest(`${PERFORMANCE_SNAPSHOT_FEEDBACK_DETAILS}?${data}`, data);
export const getOkrProgressStatusAndPerformanceAPI = (data) =>
	getRequest(`${PERFORMANCE_SNAPSHOT_PROCESS}?${data}`, data);
