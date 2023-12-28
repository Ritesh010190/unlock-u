import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	reloadPIP: false,
	statusFilterPending: false,
	statusFilterList: null,
	pipFiltersList: [],
};

export default function performanceImprovementPlanReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.RELOAD_PIP_LIST:
			return {
				...state,
				reloadPIP: action.payload,
			};
		case actionTypes.SET_PIP_FILTERS_LIST:
			return {
				...state,
				pipFiltersList: action.payload,
			};
		case actionTypes.GET_PIP_LISTING_FILTER_PENDING:
			return {
				...state,
				statusFilterPending: true,
				statusFilterList: null,
			};
		case actionTypes.GET_PIP_LISTING_FILTER_SUCCESS:
			return {
				...state,
				statusFilterPending: false,
				statusFilterList: action.payload.entityList,
			};
		case actionTypes.GET_PIP_LISTING_FILTER_FAILED:
			return {
				...state,
				statusFilterPending: false,
				statusFilterList: null,
				//listOkrError: action.error,
			};
		default:
			return state;
	}
}
