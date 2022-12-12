import { PERFORMANCE_CYCLE_LIST_SUCCESS } from './../action/actionTypes';

const INITIAL_STATE = {
	performanceCycleLinkedFormList: [],
};

export default function adminSettingReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case PERFORMANCE_CYCLE_LIST_SUCCESS:
			return {
				...state,
				performanceCycleLinkedFormList: action.payload.entity,
			};
		default:
			return state;
	}
}
