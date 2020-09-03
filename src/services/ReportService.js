import { getRequest } from '../config/auth';
import { AVG_OKR_REPORT, WEEKLY_KR_REPORT, MOST_FEEDBACK_REPORT, WEEKLY_KR_GROWTH_REPORT } from '../config/api-url';

export const getAvgOkrReportApi = (data) => getRequest(`${AVG_OKR_REPORT}?${data}`, data);
export const getMostWeeklyKrReportApi = (data) => getRequest(`${WEEKLY_KR_REPORT}?${data}`, data);
export const getMostFeedbackReportApi = (data) => getRequest(`${MOST_FEEDBACK_REPORT}?${data}`, data);
export const getWeeklyKrGrowthReportApi = (data) => getRequest(`${WEEKLY_KR_GROWTH_REPORT}?${data}`, data);
