import {
	aiBotOKRDataReaderAPI,

} from '../services/aiBot';

export const aiBotOKRDataReader = (payload) => {
	return () => {
		return aiBotOKRDataReaderAPI(payload);
	};
};



