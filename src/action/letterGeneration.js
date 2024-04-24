import {
	CreateUpdateAdminLGSettingsAPI,
	GetAdminLGSettingsAPI,
	RemoveAdminLGSettingsAPI,

} from '../services/LetterGeneration';

export const CreateUpdateAdminLGSettings = (payload) => {
	return () => {
		return CreateUpdateAdminLGSettingsAPI(payload);
	};
};

export const RemoveAdminLGSettings = (payload) => {
	return () => {
		return RemoveAdminLGSettingsAPI(payload);
	};
};

export const GetAdminLGSettings = (payload) => {
	return () => {
		return GetAdminLGSettingsAPI(payload);
	};
};
