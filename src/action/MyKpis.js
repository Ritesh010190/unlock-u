import {
	createDefaultKpiAPI,
	listDefaultOkrAPI,
	updateDefaultKpiAPI,
	searchKpiUserAPI,
	deleteKpi,
} from '../services/MyKpiService';
import * as actionTypes from './actionTypes';

export const createDefaultKpi = (payload) => {
	return () => {
		return createDefaultKpiAPI(payload);
	};
};

export const editDefaultKpi = (payload) => {
	return () => {
		return createDefaultKpiAPI(payload);
	};
};

export const updateKpiKey = (payload) => {
	return () => {
		return updateDefaultKpiAPI(payload);
	};
};
export const getAdminDefaultKpiList = (data) => {
	return () => {
		return listDefaultOkrAPI(data);
	};
};
export const searchDirectReporteeSearch = (payload) => {
	return () => {
		return searchKpiUserAPI(payload);
	};
};
export const deleteUserKpi = (payload) => {
	return () => {
		return deleteKpi(payload);
	};
};
export const setKpiListReload = (payload) => ({
	type: actionTypes.SET_RELOAD_KPI_LIST,
	payload,
});

export const setShowKpiCreateOpen = (payload) => ({
	type: actionTypes.SET_SHOW_KPI_CREATE_OPEN,
	payload,
});
