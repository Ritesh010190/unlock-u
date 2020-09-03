import {
	getAvgOkrReportApi,
	getMostWeeklyKrReportApi,
	getMostFeedbackReportApi,
	getWeeklyKrGrowthReportApi,
} from '../services/ReportService';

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

export const getMostFeedbackReport = (data) => {
	return () => {
		return getMostFeedbackReportApi(data);
	};
};

export const getWeeklyKrGrowthReport = (data) => {
	return () => {
		return getWeeklyKrGrowthReportApi(data);
	};
};
