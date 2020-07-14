import * as actionTypes from './actionTypes';
import { getObjectiveListApi, addGoalsAPI, deleteGoalsAPI } from '../services/OkrService';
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
				if (response.status === 200) {
					dispatch(fetchOkrCompleted(response.data));
				} else {
					dispatch(fetchOkrFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchOkrFailed(error));
				dispatch(showLoader(false));
			});
	};
};

const addGoalsPending = () => ({
	type: actionTypes.ADD_GOALS_PENDING,
});
const addGoalsCompleted = (payload) => ({
	type: actionTypes.ADD_GOALS_SUCCESS,
	payload,
});
const addGoalsFailed = (error) => ({
	type: actionTypes.ADD_GOALS_FAILED,
	error,
});

export const addMyGoals = (data) => {
	return (dispatch) => {
		dispatch(addGoalsPending());
		return addGoalsAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(addGoalsCompleted(response.data));
				} else {
					dispatch(addGoalsFailed('failed'));
				}
			})
			.catch(() => {
				dispatch(addGoalsFailed('failed'));
			});
	};
};

export const deleteObjective = (data) => {
	return () => {
		return deleteGoalsAPI(data);
	};
};

export const resetOkr = () => ({
	type: actionTypes.RESET_OKR,
});
