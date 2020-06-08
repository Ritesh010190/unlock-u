import { combineReducers } from 'redux';
import commonReducer from '../reducers/common';

const mainReducer = combineReducers({
	commonReducer,
});

const rootReducer = (state, action) => {
	return mainReducer(state, action);
};

export default rootReducer;
