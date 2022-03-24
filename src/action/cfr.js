import * as actionTypes from './actionTypes';
import {
	getNotesAPI,
} from '../services/cfrService';


export const getNotes = (data) => {
	return () => {
		return getNotesAPI(data);
	};
};
