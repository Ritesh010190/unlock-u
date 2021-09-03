import axios from 'axios';
import { clearLocalStorage, getLocalStorageItem, setLocalStorageItem } from '../services/StorageService';
import store from '../store/configureStore';
import { fetchNotification, fetchNotificationForAdmin } from '../action/notification';
import { showHideSnackbar } from '../action/common';
import { checkSessionExpiration } from './utils';
import jwtDecode from 'jwt-decode';
import { loginRequest, msalConfig } from '../config/azureAuthConfig';
import { PublicClientApplication } from '@azure/msal-browser';
import { LOGOUT_INITIATOR_URL } from '../config/app-url';
import { DefaultOrigin } from '../config/constant';

const msalInstance = new PublicClientApplication(msalConfig);

axios.interceptors.request.use((req) => {
	//set token in header
	const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
	req.headers['Authorization'] = 'Bearer ' + tokenId;

	const token = jwtDecode(getLocalStorageItem('tokenId'));
	const loginRequired = getLocalStorageItem('signInStatus');
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	var tokenExpTime = toDate(token.exp); // get current date
	tokenExpTime.setHours(tokenExpTime.getHours(), tokenExpTime.getMinutes() - 5, 0, 0); //set token exp time to 5 min before

	if (loginRequired && userDetail) {
		if (token === null || tokenExpTime <= toDate(Date.now())) {
			refreshToken();
		}
	}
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

// axios.interceptors.response.use(null, (error) => {
// 	showErrorDialog(error);
// 	return Promise.reject(error);
// });
// for multiple requests
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error);
		} else {
			prom.resolve(token);
		}
	});

	failedQueue = [];
};

axios.interceptors.response.use(
	function (response) {
		return response;
	},
	function (error) {
		const originalRequest = error.config;
		if (error.response.status === 500) {
			window.location = '/500';
		} else if (error.response.status === 403) {
			window.location = '/forbidden';
		} else if (error.response.status === 401 && !originalRequest._retry) {
			if (isRefreshing) {
				return new Promise(function (resolve, reject) {
					failedQueue.push({ resolve, reject });
				})
					.then((token) => {
						originalRequest.headers['Authorization'] = 'Bearer ' + token;
						return axios(originalRequest);
					})
					.catch((err) => {
						logoutUser();
						return Promise.reject(err);
					});
			}

			originalRequest._retry = true;
			isRefreshing = true;
			return new Promise(function (resolve, reject) {
				const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
				msalInstance
					.acquireTokenSilent({
						...loginRequest,
						account: msalAccounts,
					})
					.then((response) => {
						setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
						axios.defaults.headers.common['Authorization'] = 'Bearer ' + response.idToken;
						originalRequest.headers['Authorization'] = 'Bearer ' + response.idToken;
						processQueue(null, response.idToken);
						resolve(axios(originalRequest));
					})
					.catch((err) => {
						processQueue(err, null);
						reject(err);
						logoutUser();
					})
					.finally(() => {
						isRefreshing = false;
					});
			});
		}

		return Promise.reject(error);
	}
);

const showErrorDialog = (error) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	if (error && error.response && error.response.status === 401 && loginRequired) {
		//clearAllStorage();
		refreshToken();
		setTimeout(() => {
			error.config.__isRetryRequest = true;
			return axios.request(error.config);
		}, 3000);
	} else if (error && error.response.status === 403 && loginRequired) {
		window.location = '/forbidden';
	}
	//  else if (checkSessionExpiration() && loginRequired) {
	// 	//clearAllStorage();
	// }
};

const refreshToken = () => {
	const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
	msalInstance
		.acquireTokenSilent({
			...loginRequest,
			account: msalAccounts,
		})
		.then((response) => {
			setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
		})
		.catch((error) => {
			console.log(error);
			logoutUser();
		});
};
const logoutUser = () => {
	const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
	if (msalAccounts) {
		msalInstance.logoutRedirect({
			account: msalAccounts,
			postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
		});
	} else {
		msalInstance.logoutRedirect({
			postLogoutRedirectUri: LOGOUT_INITIATOR_URL,
		});
	}
	clearAllStorage();
	//props.logoutAction();
	//clearLocalStorage();
};

const toDate = (eObj) => {
	var currentDate = new Date();
	var mEpoch = eObj;
	if (mEpoch < 10000000000) mEpoch *= 1000; // convert to milliseconds (Epoch is usually expressed in seconds, but Javascript uses Milliseconds)

	currentDate.setTime(mEpoch);
	return currentDate;
};

const clearAllStorage = () => {
	store.dispatch(showHideSnackbar(true));
	setTimeout(() => {
		store.dispatch(showHideSnackbar(false));
		clearLocalStorage();
		window.location.reload();
	}, 1000);
};

export const request = async (path, data, method) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	const tenantId = getLocalStorageItem('TenantId');
	let headers = {};
	const originHost = window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin;
	if (loginRequired) {
		headers = {
			'Content-Type': 'application/json',
			OriginHost: originHost,
			TenantId: tenantId,
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
		};
	} else {
		headers = {
			'Content-Type': 'application/json',
			OriginHost: originHost,
			TenantId: tenantId,
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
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
	const tenantId = getLocalStorageItem('TenantId');
	let headers = {};
	const originHost = window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin;
	headers = {
		'Content-Type': 'multipart/form-data',
		Origin: originHost,
		TenantId: tenantId,
		Authorization: `Bearer ${tokenId}`,
		controlerheader: `${tokenId}`,
	};

	return axios.post(url, formData, {
		headers: headers,
	});
};
