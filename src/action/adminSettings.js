import { addPerformanceCycleAPI, performanceCycleListAPI } from '../services/adminSettingsService';

export const getPerformanceCycleList = (data) => {
	return () => {
		return performanceCycleListAPI(data);
	};
};

export const addPerformanceCycle = (data) => {
	return () => {
		return addPerformanceCycleAPI(data);
	};
};
