import axios from 'axios';
import { clearLocalStorage, getLocalStorageItem, setLocalStorageItem } from '../services/StorageService';
import store from '../store/configureStore';
import { userUnreadNotification, adminUnreadNotification } from '../action/notification';
import jwtDecode from 'jwt-decode';
import { loginRequest, msalConfig } from '../config/azureAuthConfig';
import { PublicClientApplication } from '@azure/msal-browser';
import { DefaultOrigin, AZURE_LOGOUTURI } from '../config/constant';
import { userIdentity, currentCycle } from '../config/utils';

const msalInstance = new PublicClientApplication(msalConfig);

axios.interceptors.request.use((req) => {
	//set token in header
	const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
	req.headers['Authorization'] = 'Bearer ' + tokenId;

	const accessTokenId = JSON.parse(getLocalStorageItem('accessTokenId'));
	req.headers['AccessTokenId'] = accessTokenId;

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
		// setTimeout(() => {
		// 	const data = `EmployeeId=${userDetail.employeeId}`;
		// 	if (getLocalStorageItem('LoginAs') === 'admin') {
		// 		store.dispatch(adminUnreadNotification(data));
		// 	} else {
		// 		store.dispatch(userUnreadNotification(data));
		// 	}
		// }, 2000);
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
						const token = jwtDecode(response.idToken);
						if (token === null) {
							logoutUser();
						} else {
							var tokenExpTime = toDate(token.exp); // get current date
							if (tokenExpTime <= toDate(Date.now())) {
								console.log('tokenExpTime', tokenExpTime);
								console.log(' toDate(Date.now())', toDate(Date.now()));
								logoutUser();
							} else {
								setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
								setLocalStorageItem('accessTokenId', JSON.stringify(response.accessToken));
								axios.defaults.headers.common['Authorization'] = 'Bearer ' + response.idToken;
								originalRequest.headers['Authorization'] = 'Bearer ' + response.idToken;
								processQueue(null, response.idToken);
								resolve(axios(originalRequest));
							}
						}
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

const refreshToken = () => {
	const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
	msalInstance
		.acquireTokenSilent({
			...loginRequest,
			account: msalAccounts,
		})
		.then((response) => {
			const token = jwtDecode(response.idToken);
			if (token === null) {
				logoutUser();
			} else {
				var tokenExpTime = toDate(token.exp); // get current date
				if (tokenExpTime <= toDate(Date.now())) {
					console.log('tokenExpTime', tokenExpTime);
					console.log(' toDate(Date.now())', toDate(Date.now()));
					logoutUser();
				} else {
					setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
					setLocalStorageItem('accessTokenId', JSON.stringify(response.accessToken));
				}
			}
		})
		.catch((error) => {
			console.log(error);
			logoutUser();
		});
};
const logoutUser = () => {
	clearLocalStorage();
	sessionStorage.clear();
	window.location.href = AZURE_LOGOUTURI;
};

const toDate = (eObj) => {
	var currentDate = new Date();
	var mEpoch = eObj;
	if (mEpoch < 10000000000) mEpoch *= 1000; // convert to milliseconds (Epoch is usually expressed in seconds, but Javascript uses Milliseconds)

	currentDate.setTime(mEpoch);
	return currentDate;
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
			UserIdentity: userIdentity(),
			CurrentCycle: currentCycle(),
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
		};
	} else {
		headers = {
			'Content-Type': 'application/json',
			OriginHost: originHost,
			TenantId: tenantId,
			UserIdentity: userIdentity(),
			CurrentCycle: currentCycle(),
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
		UserIdentity: userIdentity(),
		CurrentCycle: currentCycle(),
		Authorization: `Bearer ${tokenId}`,
		controlerheader: `${tokenId}`,
	};

	return axios.post(url, formData, {
		headers: headers,
	});
};
