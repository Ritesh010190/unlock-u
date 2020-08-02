import axios from 'axios';
import { getLocalStorageItem } from '../services/StorageService';

axios.interceptors.response.use(null, (error) => {
	showErrorDialog(error.response);
	return Promise.reject(error);
});

const showErrorDialog = (error) => {
	if (error && error.status === 401) {
		localStorage.clear();
		window.location.reload();
	}
};

export const request = async (path, data, method) => {
	const loginRequired = getLocalStorageItem('signInStatus');
	const tokenId = JSON.parse(getLocalStorageItem('tokenId'));
	let headers = {};
	if (loginRequired) {
		headers = {
			'Content-Type': 'application/json',
			authorization: `Bearer ${tokenId}`,
			controlerheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IjEwNzczIiwicm9sZSI6IjIiLCJlbWFpbCI6IkhpbWFuc2h1Lkt1bWFyQGluZm9wcm9sZWFybmluZy5jb20iLCJuYmYiOjE1OTYzNTkxMDQsImV4cCI6MTU5NjQ0NTUwNCwiaWF0IjoxNTk2MzU5MTA0fQ.B5nsRH3YML9fhIUExtYtSKzj2z8CDhnyq5NBcOsggn0`,
			ControllerHeader: `${tokenId}`,
		};
	} else {
		headers = {
			'Content-Type': 'application/json',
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
