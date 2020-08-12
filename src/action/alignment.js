import * as actionTypes from './actionTypes';
import { alignmentMapAPI, getAlignmentMapByObjective } from '../services/OkrService';
import { showLoader } from './common';

const fetchAlignmentPending = () => ({
	type: actionTypes.FETCH_ALIGN_PENDING,
});
const fetchAlignmentCompleted = (payload) => ({
	type: actionTypes.FETCH_ALIGN_SUCCESS,
	payload,
});
const fetchAlignmentFailed = (error) => ({
	type: actionTypes.FETCH_ALIGN_FAILED,
	error,
});

export const getAlignmentList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchAlignmentPending());
		return alignmentMapAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchAlignmentCompleted(response.data));
				} else {
					dispatch(fetchAlignmentFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchAlignmentFailed(error));
				dispatch(showLoader(false));
			});
	};
};

export const getAlignmentObjectivesList = (data) => {
	return () => {
		return getAlignmentMapByObjective(data);
	};
};

export const resetAlignment = () => {
	return {
		type: actionTypes.RESET_ALIGNMENT,
	};
};
