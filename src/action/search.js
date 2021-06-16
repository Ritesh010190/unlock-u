import * as actionTypes from './actionTypes';
import { globalSearchAPI, globalSearchAPIWithTeamAPI } from '../services/GlobalSearchService';

const searchPending = () => ({
	type: actionTypes.SEARCH_PENDING,
});
export const searchCompleted = (data) => ({
	type: actionTypes.SEARCH_SUCCESS,
	payload: data,
});
export const searchFailed = () => ({
	type: actionTypes.SEARCH_FAILED,
});

export const searchEmployee = (searchStr, page, pageSize) => {
	return (dispatch) => {
		dispatch(searchPending());
		return globalSearchAPI(searchStr, page, pageSize);
	};
};

export const globalSearchAPIWithTeam = (searchStr, page, pageSize) => {
	return (dispatch) => {
		dispatch(searchPending());
		return globalSearchAPIWithTeamAPI(searchStr, page, pageSize);
	};
};

