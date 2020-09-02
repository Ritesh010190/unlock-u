import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	entity: {},
	entityList: [],
	resetPasswordStatus: '',
	pending: false,
	messageList: [],
	error: {},
};

export default function resetPasswordReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.SIGIN_PENDING:
			return {
				...state,
				pending: true,
				messageList: [],
			};
		case actionTypes.SIGIN_SUCCESS:
			return {
				...state,
				pending: false,
				entity: action.payload.entity,
				resetPasswordStatus: action.payload.status,
				messageList: action.payload.messageList,
			};
		case actionTypes.SIGIN_FAILED:
			return {
				...state,
				pending: false,
				error: action.error,
			};
		case actionTypes.UPDATE_STATUS: {
			return {
				...state,
				entity: {},
				entityList: [],
				resetPasswordStatus: '',
				pending: false,
				messageList: [],
				error: {},
			}
		};
		default:
			return state;
	}
}
