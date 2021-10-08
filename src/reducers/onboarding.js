import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	onboardingResult: [],
	onboardingStatus: '',
};

export default function onboardingReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_ONBOARDING_PENDING:
			return {
				...state,
				onboardingStatus: 'pending',
			};
		case actionTypes.FETCH_ONBOARDING_SUCCESS:
			return {
				...state,
				onboardingStatus: 'success',
				onboardingResult: action.payload.entityList,
			};
		case actionTypes.FETCH_ONBOARDING_FAILED:
			return {
				...state,
				onboardingStatus: 'error',
			};
		default:
			return state;
	}
}
