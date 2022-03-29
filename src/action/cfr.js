import * as actionTypes from './actionTypes';
import { getNotesAPI, addNotesAPI, deleteNotesAPI, UpdateNotesAPI } from '../services/cfrService';

const fetchNotesPending = () => ({
	type: actionTypes.FETCH_GET_NOTES_PENDING,
});
const fetchNotesCompleted = (payload) => ({
	type: actionTypes.FETCH_GET_NOTES_SUCCESS,
	payload,
});
const fetchNotesFailed = (error) => ({
	type: actionTypes.FETCH_GET_NOTES_FAILED,
	error,
});
export const resetCount = (error) => ({
	type: actionTypes.FETCH_GET_NOTES_PENDING,
	error,
});
export const getNotes = (data) => {
	return (dispatch) => {
		dispatch(fetchNotesPending());
		return getNotesAPI(data)
			.then((response) => {
				if (response.status === 200 || response.status === 204) {
					dispatch(fetchNotesCompleted(response.data));
				} else {
					dispatch(fetchNotesFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(fetchNotesFailed(error));
			});
	};
};
export const addNotes = (data) => {
	return () => {
		return addNotesAPI(data);
	};
};
export const deleteNotes = (data) => {
	return () => {
		return deleteNotesAPI(data);
	};
};
export const UpdateNotes = (data) => {
	return () => {
		return UpdateNotesAPI(data);
	};
};
