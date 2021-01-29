import axios from 'axios';
import { clearLocalStorage, getLocalStorageItem } from '../services/StorageService';
import store from '../store/configureStore';
import { fetchNotification, fetchNotificationForAdmin } from '../action/notification';
import { checkSessionExpiration } from './utils';

axios.interceptors.request.use((req) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	if (
		loginRequired &&
		userDetail &&
		((req && req.method === 'post') || req.method === 'put' || req.method === 'delete')
	) {
		setTimeout(() => {
			const data = `employeeId=${userDetail.employeeId}`;
			if (getLocalStorageItem('LoginAs') === 'admin') {
				store.dispatch(fetchNotificationForAdmin(data));
			} else {
				store.dispatch(fetchNotification(data));
			}
		}, 2000);
	}
	return req;
});

axios.interceptors.response.use(null, (error) => {
	showErrorDialog(error.response);
	return Promise.reject(error);
});

const showErrorDialog = (error) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	if (error && error.status === 401 && loginRequired) {
		clearLocalStorage();
		window.location.reload();
	} else if (error && error.status === 403 && loginRequired) {
		window.location = '/forbidden';
	}
	//  else if (checkSessionExpiration() && loginRequired) {
	// 		clearLocalStorage();
	// 		window.location.reload();
	// 	}
};

export const request = async (path, data, method) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
	let headers = {};
	if (loginRequired) {
		headers = {
			'Content-Type': 'application/json',
			authorization: `Bearer ${tokenId}`,
			controlerheader: `${tokenId}`,
			ControllerHeader: `${tokenId}`,
		};
	} else {
		headers = {
			'Content-Type': 'application/json',
			authorization: `Bearer ${tokenId}`,
		};
	}

	return axios({
		method,
		url: path,
		headers: headers,
		data,
	});
};

export const getRequest = (path, data) => request(path, data, 'GET');
export const postRequest = (path, data) => request(path, data, 'POST');
export const patchRequest = (path, data) => request(path, data, 'PATCH');
export const deleteRequest = (path, data) => request(path, data, 'DELETE');
export const putRequest = (path, data) => request(path, data, 'PUT');

export const uploadFile = (url, formData) => {
	const tokenId = JSON.parse(localStorage.getItem('tokenId'));
	let headers = {};
	headers = {
		'Content-Type': 'multipart/form-data',
		Authorization: `Bearer ${tokenId}`,
		controlerheader: `${tokenId}`,
	};

	return axios.post(url, formData, {
		headers: headers,
	});
};
