import * as actionTypes from './actionTypes';
import { globalSearchAPI } from '../services/GlobalSearchService';

const searchPending = () => ({
	type: actionTypes.SEARCH_PENDING,
});
const searchCompleted = () => ({
	type: actionTypes.SEARCH_SUCCESS,
});
const searchFailed = () => ({
	type: actionTypes.SEARCH_FAILED,
});

export const searchEmployee = (data) => {
	return (dispatch) => {
		dispatch(searchPending());
		return globalSearchAPI(data)
			.then((response) => {
				dispatch(searchCompleted(response.data));
			})
			.catch((error) => {
				dispatch(searchFailed(error));
			});
	};
};
