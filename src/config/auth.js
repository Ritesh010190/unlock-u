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
		Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IjE0MzI4Iiwicm9sZSI6IjMiLCJlbWFpbCI6InJhc2htaS50aXdhcmlAY29tcHVubmVsZGlnaXRhbC5jb20iLCJuYmYiOjE1OTE3NjM0MjMsImV4cCI6MTU5MTg0OTgyMywiaWF0IjoxNTkxNzYzNDIzfQ.GlOsEm5_p0BZ4HJWOUo-Puh04cxxRd4iq1YbHysbjH4`,
		controlerheader: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6IjE0MzI4Iiwicm9sZSI6IjMiLCJlbWFpbCI6InJhc2htaS50aXdhcmlAY29tcHVubmVsZGlnaXRhbC5jb20iLCJuYmYiOjE1OTE3NjM0MjMsImV4cCI6MTU5MTg0OTgyMywiaWF0IjoxNTkxNzYzNDIzfQ.GlOsEm5_p0BZ4HJWOUo-Puh04cxxRd4iq1YbHysbjH4`,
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
