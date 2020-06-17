import * as actionTypes from './actionTypes';
import {
	getObjectiveListApi
} from '../services/OkrService';

const fetchOkrPending = () => ({
	type: actionTypes.FETCH_OKR_PENDING,
});
const fetchOkrCompleted = (payload) => ({
	type: actionTypes.FETCH_OKR_SUCCESS,
	payload
});
const fetchOkrFailed = (error) => ({
	type: actionTypes.FETCH_OKR_FAILED,
	error
});
export const getObjectiveList = (data) => {
	return (dispatch) => {
		dispatch(fetchOkrPending());
		return getObjectiveListApi(data)
			.then((response) => {
				dispatch(fetchOkrCompleted(response.data));
			})
			.catch((error) => {
				dispatch(fetchOkrFailed(error));
			});
	};
};