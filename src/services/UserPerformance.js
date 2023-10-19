import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import { GET_EMPLOYEE_ASSESSMENT, GET_SELF_ASSESSMENT } from '../config/api-url';

export const getSelfAssessmentAPI = (data) => getRequest(`${GET_SELF_ASSESSMENT}?${data}`, data);
export const getEmployeeAssessmentDetailsAPI = (data) => getRequest(`${GET_EMPLOYEE_ASSESSMENT}?${data}`, data);
// export const aiOkrListingApi = (data) => postRequest(`${AI_OKR_LIST}`, data);
