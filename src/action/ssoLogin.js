import { ssoLoginAPI } from '../services/SigninService';
import * as actionTypes from './actionTypes';

// const ssoLoginPending = () => ({
// 	type: actionTypes.SSO_LOGIN_PENDING,
// });

// const ssoLoginCompleted = (payload) => ({
// 	type: actionTypes.SSO_LOGIN_SUCCESS,
// 	payload,
// });

// const ssoLoginFailed = (error) => ({
// 	type: actionTypes.SSO_LOGIN_FAILED,
// 	error,
// });

// export const ssoLoginAction = (data) => {
// 	return (dispatch) => {
// 		dispatch(ssoLoginPending());
// 		return ssoLoginAPI(data)
// 			.then((response) => {
// 				dispatch(ssoLoginCompleted(response.data));
// 			})
// 			.catch((error) => {
// 				dispatch(ssoLoginFailed(error));
// 			});
// 	};
// };

export const ssoLoginAction = (data) => {
	return () => {
		return ssoLoginAPI(data);
	};
};