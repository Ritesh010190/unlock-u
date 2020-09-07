import * as actionTypes from './actionTypes';
import { getUsersListAPI, addUsersAPI, editUsersAPI, uploadUserAPI, downloadUserSampleAPI,
	getSearchUsersListAPI, deleteUsersAPI, unlockUsersAPI, changeUsersRoleAPI, 
	changeUsersReportingToAPI, changeUsersOrganizationAPI, getDesignationAPI, getProfileAPI,
	updateProfileAPI, updateProfilePicAPI, updateProfilePasswordAPI, deleteProfilePicAPI } from '../services/UsersService';
import { showLoader } from './common';

const fetchUsersPending = () => ({
	type: actionTypes.FETCH_USERS_PENDING,
});
const fetchUsersCompleted = (payload) => ({
	type: actionTypes.FETCH_USERS_SUCCESS,
	payload,
});
const fetchUsersFailed = (error) => ({
	type: actionTypes.FETCH_USERS_FAILED,
	error,
});

export const getUsersList = (data, queryString) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchUsersPending());
		return getUsersListAPI(data, queryString)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchUsersCompleted(response.data));
				} else {
					dispatch(fetchUsersFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchUsersFailed(error));
				dispatch(showLoader(false));
			});
	};
};


const searchUsersPending = () => ({
	type: actionTypes.SEARCH_USERS_PENDING,
});
const searchUsersCompleted = (payload) => ({
	type: actionTypes.SEARCH_USERS_SUCCESS,
	payload,
});
const searchUsersFailed = (error) => ({
	type: actionTypes.SEARCH_USERS_FAILED,
	error,
});

export const getSearchUsersList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(searchUsersPending());
		return getSearchUsersListAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(searchUsersCompleted(response.data));
				} else {
					dispatch(searchUsersFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(searchUsersFailed(error));
				dispatch(showLoader(false));
			});
	};
};

const addUsersPending = () => ({
	type: actionTypes.ADD_USERS_PENDING,
});
const addUsersCompleted = (payload) => ({
	type: actionTypes.ADD_USERS_SUCCESS,
	payload,
});
const addUsersFailed = (error) => ({
	type: actionTypes.ADD_USERS_FAILED,
	error,
});

export const addUsers = (data) => {
	return (dispatch) => {
		dispatch(addUsersPending());
		return addUsersAPI(data)
			.then((response) => {
				if (response.data.status === 200) {
					dispatch(addUsersCompleted(response.data));
				} else {
					dispatch(addUsersFailed(response.data));
				}
			})
			.catch(() => {
				dispatch(addUsersFailed('failed'));
			});
	};
};

const editUsersPending = () => ({
	type: actionTypes.EDIT_USERS_PENDING,
});
const editUsersCompleted = (payload) => ({
	type: actionTypes.EDIT_USERS_SUCCESS,
	payload,
});
const editUsersFailed = (error) => ({
	type: actionTypes.EDIT_USERS_FAILED,
	error,
});

export const editUsers = (data) => {
	return (dispatch) => {
		dispatch(editUsersPending());
		return editUsersAPI(data)
			.then((response) => {
				if (response.data.status === 200) {
					dispatch(editUsersCompleted(response.data));
				} else {
					dispatch(editUsersFailed(response.data));
				}
			})
			.catch(() => {
				dispatch(editUsersFailed('failed'));
			});
	};
};

export const updateStatus = () => ({
	type: actionTypes.UPDATE_STATUS,
});

export const deleteUsers = (data) => {
	return () => {
		return deleteUsersAPI(data);
	};
};

export const unlockUsers = (data) => {
	return () => {
		return unlockUsersAPI(data);
	};
};

export const changeUsersRole = (data) => {
	return () => {
		return changeUsersRoleAPI(data);
	};
};

export const changeUsersReportingTo = (data) => {
	return () => {
		return changeUsersReportingToAPI(data);
	};
};

export const changeUsersOrganization = (data) => {
	return () => {
		return changeUsersOrganizationAPI(data);
	};
};

export const downloadUserSample = (data) => {
	return () => {
		return downloadUserSampleAPI(data);
	};
};

export const uploadUser = (data) => {
	return () => {
		return uploadUserAPI(data);
	};
};

export const getDesignation = (data) => {
	return () => {
		return getDesignationAPI(data);
	};
};

export const getProfileAction = (data) => {
	return () => {
		return getProfileAPI(data);
	};
};

export const updateProfileAction = (data) => {
	return () => {
		return updateProfileAPI(data);
	};
};

export const updateProfilePicAction = (data) => {
	return () => {
		return updateProfilePicAPI(data);
	};
};

export const updateProfilePasswordAction = (data) => {
	return () => {
		return updateProfilePasswordAPI(data);
	};
};

export const deleteProfilePicAction = (data) => {
	return () => {
		return deleteProfilePicAPI(data);
	};
};