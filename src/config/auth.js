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
	const tokenId = getLocalStorageItem('tokenId');
	if (!req.isProfileUrl) {
		// we will not be require all these headers for loading profile image
		req.headers['Authorization'] = 'Bearer ' + JSON.parse(tokenId);

		const accessTokenId = JSON.parse(getLocalStorageItem('accessTokenId'));
		req.headers['AccessTokenId'] = accessTokenId;

		// const token = jwtDecode(tokenId);
		// const loginRequired = getLocalStorageItem('signInStatus');
		// const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		// console.log('Request ===> ', tokenId, token);
		// let tokenExpTime = token && token?.exp ? toDate(token.exp) : 0; // get current date
		// tokenExpTime.setHours(tokenExpTime.getHours(), tokenExpTime.getMinutes() - 5, 0, 0); //set token exp time to 5 min before

		// if (loginRequired && userDetail) {
		// 	if (!Boolean(token) || tokenExpTime <= toDate(Date.now())) {
		// 		// console.log('inside testing');
		// 		refreshToken(null, 'req');
		// 	}
		// }
	}
	// if (
	// 	loginRequired &&
	// 	userDetail &&
	// 	((req && req.method === 'post') || req.method === 'put' || req.method === 'delete')
	// ) {
	// 	setTimeout(() => {
	// 		const data = `EmployeeId=${userDetail.employeeId}`;
	// 		if (getLocalStorageItem('LoginAs') === 'admin') {
	// 			store.dispatch(adminUnreadNotification(data));
	// 		}
	// 		// else {
	// 		// 	store.dispatch(userUnreadNotification(data));
	// 		// }
	// 	}, 2000);
	// }
	return req;
});

// axios.interceptors.response.use(null, (error) => {
// 	showErrorDialog(error);
// 	return Promise.reject(error);
// });
// for multiple requests
// let isRefreshing = false;
// let failedQueue = [];
// let isRefreshed = false;
// let newToken = {};

// const processQueue = (error, token = null) => {
// 	failedQueue.forEach((prom) => {
// 		if (error) {
// 			prom.reject(error);
// 		} else {
// 			prom.resolve(token);
// 		}
// 	});
// 	console.log('processQueue', error, token, failedQueue);

// 	failedQueue = [];
// };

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
			// if (isRefreshed) {
			// 	console.log('401 isRefreshed', isRefreshed);
			// 	if (newToken) {
			// 		originalRequest.headers['Authorization'] = 'Bearer ' + newToken;
			// 		return axios(originalRequest);
			// 	}
			// }
			// if (isRefreshing) {
			// 	console.log('401 isRefreshing', isRefreshing);
			// 	return new Promise(function (resolve, reject) {
			// 		failedQueue.push({ resolve, reject });
			// 	})
			// 		.then((token) => {
			// 			if (token) {
			// 				originalRequest.headers['Authorization'] = 'Bearer ' + token;
			// 				return axios(originalRequest);
			// 			}
			// 		})
			// 		.catch((err) => {
			// 			//logoutUser();
			// 			clearLocalStorage();
			// 			sessionStorage.clear();
			// 			//handleLogin('redirect');
			// 			window.location.href = window.location.origin;
			// 			return Promise.reject(err);
			// 		});
			// }
			// originalRequest._retry = true;
			// isRefreshing = true;
			// return new Promise(function (resolve, reject) {
			// 	const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
			// 	msalInstance
			// 		.acquireTokenSilent({
			// 			...loginRequest,
			// 			account: msalAccounts,
			// 		})
			// 		.then((response) => {
			// 			const token = jwtDecode(response.idToken);
			// 			if (!Boolean(token)) {
			// 				//logoutUser();
			// 				// console.log('401-token-null');
			// 				clearLocalStorage();
			// 				sessionStorage.clear();
			// 				//handleLogin('redirect');
			// 				window.location.href = window.location.origin;
			// 			} else {
			// 				let tokenExpTime = toDate(token.exp); // get current date
			// 				if (tokenExpTime <= toDate(Date.now())) {
			// 					// console.log('401-token-sametoken-tokenExpTime', tokenExpTime);
			// 					// console.log('401-token-sametoken-currentdateTime', toDate(Date.now()));
			// 					//logoutUser();
			// 					clearLocalStorage();
			// 					sessionStorage.clear();
			// 					//handleLogin('redirect');
			// 					window.location.href = window.location.origin;
			// 				} else {
			// 					setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
			// 					setLocalStorageItem('accessTokenId', JSON.stringify(response.accessToken));
			// 					axios.defaults.headers.common['Authorization'] = 'Bearer ' + response.idToken;
			// 					originalRequest.headers['Authorization'] = 'Bearer ' + response.idToken;
			// 					isRefreshed = true;
			// 					newToken = response.idToken;
			// 					// console.log('401-token-newtoken-tokenExpTime', tokenExpTime);
			// 					// console.log('401-token-newtoken-currentdateTime', toDate(Date.now()));
			// 					processQueue(null, response.idToken);
			// 					newToken && resolve(axios(originalRequest));
			// 				}
			// 			}
			// 		})
			// 		.catch((err) => {
			// 			console.log('401-token-error', error);
			// 			processQueue(err, null);
			// 			reject(err);
			// 			//logoutUser();
			// 			clearLocalStorage();
			// 			sessionStorage.clear();
			// 			//handleLogin('redirect');
			// 			window.location.href = window.location.origin;
			// 		})
			// 		.finally(() => {
			// 			console.log('Finally');
			// 			isRefreshing = false;
			// 		});
			// });
			return new Promise(function (resolve, reject) {
				refreshToken(originalRequest, 'resp', resolve, reject);
			});
		}
		//  else if (error.response.status === 401) {
		// 	console.log('for catching 401 continuous calls');
		// }

		// return Promise.reject(error);
	}
);
//AAD login
const handleLogin = (loginType) => {
	if (loginType === 'redirect') {
		// handle auth redired/do all initial setup for msal
		msalInstance
			.handleRedirectPromise()
			.then((authResult) => {
				// Check if user signed in
				const accounts = JSON.parse(getLocalStorageItem('msalAccounts'));
				const isAuthenticated = getLocalStorageItem('isAuthenticated');
				if (!accounts || !isAuthenticated) {
					// redirect anonymous user to login page
					msalInstance.loginRedirect(loginRequest).catch((error) => {
						// console.log(error);
					});
				}
			})
			.catch((err) => {
				// TODO: Handle errors
				// console.log(err);
			});
	}
};
const refreshToken = (orgReq, type, resolve, reject) => {
	const msalAccounts = JSON.parse(getLocalStorageItem('msalAccounts'));
	msalInstance
		.acquireTokenSilent({
			...loginRequest,
			account: msalAccounts,
		})
		.then((response) => {
			const token = jwtDecode(response.idToken);
			if (token === null) {
				// console.log('refreshToken-token-null');
				clearLocalStorage();
				sessionStorage.clear();
				window.location.href = window.location.origin;
				//logoutUser();
			} else {
				let tokenExpTime = toDate(token.exp); // get current date
				if (tokenExpTime <= toDate(Date.now())) {
					// console.log('refreshToken-token-sametoken-tokenExpTime', tokenExpTime);
					// console.log('refreshToken-token-sametoken-currentdateTime', toDate(Date.now()));
					//logoutUser();
					clearLocalStorage();
					sessionStorage.clear();
					window.location.href = window.location.origin;
				} else {
					setLocalStorageItem('tokenId', JSON.stringify(response.idToken));
					setLocalStorageItem('accessTokenId', JSON.stringify(response.accessToken));
					if (type === 'resp') {
						axios.defaults.headers.common['Authorization'] = 'Bearer ' + response.idToken;
						orgReq.headers['Authorization'] = 'Bearer ' + response.idToken;
						// isRefreshed = true;
						// newToken = response.idToken;
						// console.log('401-token-newtoken-tokenExpTime', tokenExpTime);
						// console.log('401-token-newtoken-currentdateTime', toDate(Date.now()));
						// processQueue(null, response.idToken);
						response.idToken && resolve(axios(orgReq));
					}
				}
			}
		})
		.catch((error) => {
			// console.log('refreshToken-token-error', error);
			// console.log(error);
			//logoutUser();
			clearLocalStorage();
			sessionStorage.clear();
			window.location.href = window.location.origin;
		});
};
const logoutUser = () => {
	clearLocalStorage();
	sessionStorage.clear();
	window.location.href = AZURE_LOGOUTURI;
};
const toDate = (eObj) => {
	let currentDate = new Date();
	let mEpoch = eObj;
	if (mEpoch < 10000000000) mEpoch *= 1000; // convert to milliseconds (Epoch is usually expressed in seconds, but Javascript uses Milliseconds)

	currentDate.setTime(mEpoch);
	return currentDate;
};

export const request = async (path, data, method, axiosConfig) => {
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
		...(axiosConfig || {}),
	});
};

/**
 * Created new method for handling profile image api call
 * @param {string} path
 * @param {obkect*} data
 * @param {string*} method
 * @param {*object} axiosConfig
 * @returns promise
 */
const requestImage = (path, data, method, axiosConfig) => {
	return axios({
		method,
		url: path,
		data,
		...(axiosConfig || {}),
	});
};

export const getRequest = (path, data, axiosConfig) => request(path, data, 'GET', axiosConfig);
export const getRequestImage = (path, data, axiosConfig) => requestImage(path, data, 'GET', axiosConfig);

export const postRequest = (path, data) => request(path, data, 'POST');
export const patchRequest = (path, data) => request(path, data, 'PATCH');
export const deleteRequest = (path, data) => request(path, data, 'DELETE');
export const putRequest = (path, data) => request(path, data, 'PUT');

export const getHeaders = () => {
	const tokenId = JSON.parse(localStorage.getItem('tokenId'));
	const tenantId = getLocalStorageItem('TenantId');
	const originHost = window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin;
	return {
		//'Content-Type': 'multipart/form-data',
		//Origin: originHost,
		OriginHost: originHost,
		TenantId: tenantId,
		UserIdentity: userIdentity(),
		CurrentCycle: currentCycle(),
		Authorization: `Bearer ${tokenId}`,
		controlerheader: `${tokenId}`,
	};
};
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
