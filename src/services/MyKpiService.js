import { postRequest, getRequest, putRequest, deleteRequest } from '../config/auth';
import { CREATE_KPI, LIST_DEFAULT_KPI, UPDATE_KPI, KPI_DR_SEARCH, DELETE_KPI } from '../config/api-url';

export const createDefaultKpiAPI = (data) => postRequest(`${CREATE_KPI}`, data);
export const listDefaultOkrAPI = (data) => getRequest(`${LIST_DEFAULT_KPI}?${data}`, data);
export const updateDefaultKpiAPI = (data) => putRequest(`${UPDATE_KPI}`, data);
export const searchKpiUserAPI = (data) => postRequest(`${KPI_DR_SEARCH}`, data);
export const deleteKpi = (data) => deleteRequest(`${DELETE_KPI}?${data}`, data);
