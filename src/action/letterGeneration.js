import {
	createUpdateAdminLGSettingsAPI,
	getAdminLGSettingsAPI,
	removeAdminLGSettingsAPI,

} from '../services/LetterGeneration';

export const createUpdateAdminLGSettings = (payload) => {
	return () => {
		return createUpdateAdminLGSettingsAPI(payload);
	};
};

export const removeAdminLGSettings = (payload) => {
	return () => {
		return removeAdminLGSettingsAPI(payload);
	};
};

export const getAdminLGSettings = (payload) => {
	return () => {
		return getAdminLGSettingsAPI(payload);
	};
};
