import { requestOneToOnePersonalFeedbackAPI } from '../services/FeedbackService';
import * as actionTypes from './actionTypes';

export const requestOneToOnePersonalFeedback = (data) => {
	console.log(actionTypes.UPDATE_PERSONAL_FEEDBACK_ONE_ON_ONE);

	return () => {
		return requestOneToOnePersonalFeedbackAPI(data);
	};
};
