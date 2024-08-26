import {
	aiAuthorLoginAPI,
	aiBotOKRDataReaderAPI,
	aiChatOKRAPI,

} from '../services/aiBot';

export const aiAuthorLogin = (payload) => {
	return () => {
		return aiAuthorLoginAPI(payload);
	};
};

export const aiBotOKRDataReader = (payload) => {
	return () => {
		return aiBotOKRDataReaderAPI(payload);
	};
};

export const aiChatOKR = (payload) => {
	return () => {
		return aiChatOKRAPI(payload);
	};
};


