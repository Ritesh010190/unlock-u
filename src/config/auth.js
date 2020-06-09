import axios from 'axios';

// axios.interceptors.response.use(null, (error) => {
// 	return Promise.reject(error);
// });

export const request = async (path, data, method) => {
	const loginRequired = localStorage.getItem('signInStatus');
	//	const tokenId = JSON.parse(localStorage.getItem('tokenId'));
	let headers = {};
	//if (loginRequired) {
	headers = {
		'Content-Type': 'application/json',
		Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IjEyODQzIiwicm9sZSI6IjMiLCJlbWFpbCI6InJhaHVsLnBhcG5vaUBjb21wdW5uZWxkaWdpdGFsLmNvbSIsIm5iZiI6MTU5MTY5NTc2MSwiZXhwIjoxNTkxNzgyMTYxLCJpYXQiOjE1OTE2OTU3NjF9.-tnTwm6pnOr5aOo7gb_qWur7VAZDZ9F50Oeo6S7EiOY`,
		ControllerHeader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IjEyODQzIiwicm9sZSI6IjMiLCJlbWFpbCI6InJhaHVsLnBhcG5vaUBjb21wdW5uZWxkaWdpdGFsLmNvbSIsIm5iZiI6MTU5MTY5NTc2MSwiZXhwIjoxNTkxNzgyMTYxLCJpYXQiOjE1OTE2OTU3NjF9.-tnTwm6pnOr5aOo7gb_qWur7VAZDZ9F50Oeo6S7EiOY`,
	};
	// } else {
	// 	headers = {
	// 		'Content-Type': 'application/json',
	// 	};
	// }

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
