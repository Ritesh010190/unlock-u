import * as actionTypes from './actionTypes';
import { getObjectiveListApi } from '../services/OkrService';
import { showLoader } from './common';

const fetchOkrPending = () => ({
	type: actionTypes.FETCH_OKR_PENDING,
});
const fetchOkrCompleted = (payload) => ({
	type: actionTypes.FETCH_OKR_SUCCESS,
	payload,
});
const fetchOkrFailed = (error) => ({
	type: actionTypes.FETCH_OKR_FAILED,
	error,
});
export const getObjectiveList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchOkrPending());
		return getObjectiveListApi(data)
			.then((response) => {
				dispatch(fetchOkrCompleted(response.data));
				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchOkrFailed(error));
				dispatch(showLoader(false));
			});
	};
};

export const resetOkr = () => ({
	type: actionTypes.RESET_OKR,
});
