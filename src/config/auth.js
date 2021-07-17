import axios from 'axios';
import { clearLocalStorage, getLocalStorageItem } from '../services/StorageService';
import store from '../store/configureStore';
import { fetchNotification, fetchNotificationForAdmin } from '../action/notification';
import { showHideSnackbar } from '../action/common';
import { checkSessionExpiration } from './utils';
import jwtDecode from 'jwt-decode';

axios.interceptors.request.use((req) => {
	debugger;
	console.log(getLocalStorageItem('tokenId'));
	var token = jwtDecode(getLocalStorageItem('tokenId'));
	//var token = jwtDecode('eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsImtpZCI6Im5PbzNaRHJPRFhFSzFqS1doWHNsSFJfS1hFZyJ9.eyJhdWQiOiJkNzA3Yzk5ZS03MzcyLTQ4MjktODE1NS01MjViNjFiOWM1ZmIiLCJpc3MiOiJodHRwczovL2xvZ2luLm1pY3Jvc29mdG9ubGluZS5jb20vZTY0ODYyOGYtZjY1Yy00MGNjLThhMjgtYzYwMWRhZjI2YTg5L3YyLjAiLCJpYXQiOjE2MjY1MTY4MzAsIm5iZiI6MTYyNjUxNjgzMCwiZXhwIjoxNjI2NTIwNzMwLCJhaW8iOiJBVVFBdS84VEFBQUEvOUp0Ly9Pa25sNGtLbUQ0MjMxcTFvTzFBSnViaWhOSjY1M3JWSzY1S293eUxxQjNDZXZBM1drVWJhTVZvbVhaVmJXd1hsdXU1cEtJblRDSFkyL01Fdz09IiwiaWRwIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvMGY4YTVkYjAtNmI2MC00Y2E4LTlmYzktOGIyYWUxY2I4MDllLyIsIm5hbWUiOiJTaGl2IEt1bWFyIChDRC1JTikiLCJub25jZSI6IjUzZTI4MTE5LTYyOWMtNDYwOC04Y2M2LWNjY2FjMDRlNGQwMiIsIm9pZCI6IjIyNGRhNjJiLTk1ZTYtNDI1NC05MmFkLTdkNjEyYTA3MTY0ZSIsInByZWZlcnJlZF91c2VybmFtZSI6InNoaXYua3VtYXJAY29tcHVubmVsZGlnaXRhbC5jb20iLCJyaCI6IjAuQVNnQWoySkk1bHoyekVDS0tNWUIydkpxaVo3SkI5ZHljeWxJZ1ZWU1cyRzV4ZnNvQUhFLiIsInN1YiI6Inl3QmRMaFlJSUpybGFIclRwUzJJS3dyNnQxeDMtQVRvVWRSRDBpc0JpZGMiLCJ0aWQiOiJlNjQ4NjI4Zi1mNjVjLTQwY2MtOGEyOC1jNjAxZGFmMjZhODkiLCJ1dGkiOiJqRV9ZLWtUMGtVdVRSVzE5TW1aYkFBIiwidmVyIjoiMi4wIn0.ZLidZa0BvvF9nXKGnhB9RlQkxjtci5YSAujJ10lYQCqD7LcNx9cua9ugl7vAX801yYOs3gOhSRePlW1qXVThRwYHuu5f1Ixgv-abMMmS9huLZRN9ZX026_HFHXISMg7420527CZlT9KpsxhtcTk7_cymEmVgyXjwpRH3IUqGYI0WMxGXsM-hmzP9a6sDcrEOMh2H6UkAmY1qyiSRDIkJQ9lcQf4XjQ9jhhaB7eVzMjNjtz-fXmVvw7CxUHOAk3nkUaLLmurkN3Ndy_6fuMUpyLFmkZp3pCRkHljyR6hc2AhszkO0U7gJ8PTrPjnVA2x7R_1owRwKEegO2ZBGmIBtWQ');
	if (token==null || token.exp < Date.now() / 1000) {
		debugger;
		clearAllStorage();
		//localStorage.clear();
	///	sessionStorage.clear();
	//	document.cookie.split(";").forEach(function(c) { document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); });
	    window.location.href="/logout";
  }
 else
 {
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
}
});

axios.interceptors.response.use(null, (error) => {
	showErrorDialog(error.response);
	return Promise.reject(error);
});

const showErrorDialog = (error) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	if (error && error.status === 401 && loginRequired) {
		clearAllStorage();
	} else if (error && error.status === 403 && loginRequired) {
		window.location = '/forbidden';
	} else if (checkSessionExpiration() && loginRequired) {
		clearAllStorage();
	}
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
	const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
	let headers = {};
	if (loginRequired) {
		headers = {
			'Content-Type': 'application/json',
			authorization: `Bearer ${tokenId}`,
			controlerheader: `${tokenId}`,
			ControllerHeader: `${tokenId}`,
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET,PUT,POST,DELETE,PATCH,OPTIONS',
		};
	} else {
		headers = {
			'Content-Type': 'application/json',
			authorization: `Bearer ${tokenId}`,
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
