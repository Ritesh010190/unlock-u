import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	reloadPIP: false,
};

export default function performanceImprovementPlanReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.RELOAD_PIP_LIST:
			return {
				...state,
				reloadPIP: action.payload,
			};
		default:
			return state;
	}
}
