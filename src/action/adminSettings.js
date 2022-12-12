import { performanceCycleListAPI } from '../services/adminSettingsService';

export const getPerformanceCycleList = (data) => {
	return () => {
		return performanceCycleListAPI(data);
	};
};
