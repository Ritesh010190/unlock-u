import {
	getAvgOkrReportApi,
	getMostWeeklyKrReportApi,
	getMostFeedbackReportApi,
	getWeeklyKrGrowthReportApi,
	getLeastRiskOkrReportApi,
	getLeastRiskKrReportApi,
	getTeamsPerformanceApi,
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

export const getLeastRiskOkrReport = (data) => {
	return () => {
		return getLeastRiskOkrReportApi(data);
	};
};

export const getLeastRiskKrReport = (data) => {
	return () => {
		return getLeastRiskKrReportApi(data);
	};
};

export const getTeamPerformance = (data) => {
	return () => {
		return getTeamsPerformanceApi(data);
	};
};
