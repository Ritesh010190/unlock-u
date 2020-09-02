import { getAvgOkrReportApi, getMostWeeklyKrReportApi } from '../services/ReportService';

export const getAvgOkrReport = (data) => {
	return () => {
		return getAvgOkrReportApi(data);
	};
};

export const getMostWeeklyKrReport = (data) => {
	return () => {
		return getMostWeeklyKrReportApi(data);
	};
};
