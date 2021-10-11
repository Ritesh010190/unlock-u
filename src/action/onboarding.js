import * as actionTypes from './actionTypes';
import { getOnboardingAPI, updateOnboardingAPI } from '../services/OnboardingService';

const fetchOnboardingPending = () => ({
	type: actionTypes.FETCH_ONBOARDING_PENDING,
});
const fetchOnboardingCompleted = (payload) => ({
	type: actionTypes.FETCH_ONBOARDING_SUCCESS,
	payload,
});
const fetchOnboardingFailed = (error) => ({
	type: actionTypes.FETCH_ONBOARDING_FAILED,
	error,
});

export const getOnboarding = (data) => {
	return (dispatch) => {
		dispatch(fetchOnboardingPending());
		return getOnboardingAPI(data)
			.then((response) => {
				dispatch(fetchOnboardingCompleted(response.data));
			})
			.catch((error) => {
				dispatch(fetchOnboardingFailed(error));
			});
	};
};
export const updateOnboarding = (data) => {
	return () => {
		return updateOnboardingAPI(data);
	};
};

export const updateOnboardingCount = (data) => {
	alert('hererre');
	return {
		type: actionTypes.UPDATE_ONBOARDING_COUNT,
		data,
	};
};
