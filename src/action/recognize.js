import {
	allRecognizeListApi,
} from '../services/RecognizeService';
import {
	
} from './actionTypes';

export const getAllRecognizePost = (data) => {
	return () => {
		return allRecognizeListApi(data);
	};
}
