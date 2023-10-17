import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {};

export default function userPerformanceReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.LOGOUT:
			return {
				...INITIAL_STATE,
			};
		default:
			return state;
	}
}
