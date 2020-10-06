import * as actionTypes from './actionTypes';
import { getPeoplesApi } from '../services/PeopleService';
import { showLoader } from './common';

const fetchPeoplePending = () => ({
	type: actionTypes.FETCH_PEOPLE_PENDING,
});

const fetchPeopleCompleted = (payload) => ({
	type: actionTypes.FETCH_PEOPLE_SUCCESS,
	payload,
});

const fetchPeopleFailed = (error) => ({
	type: actionTypes.FETCH_PEOPLE_FAILED,
	error,
});

export const getPeopleViewList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchPeoplePending());
		return getPeoplesApi(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchPeopleCompleted(response.data));
				} else {
					dispatch(fetchPeopleFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchPeopleFailed(error));
				dispatch(showLoader(false));
			});
	};
};

export const resetPeople = () => ({
	type: actionTypes.RESET_PEOPLE_DATA,
});
