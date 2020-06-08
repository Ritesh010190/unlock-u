import { combineReducers } from 'redux';
import commonReducer from '../reducers/common';
import searchReducer from '../reducers/search';

const mainReducer = combineReducers({
	commonReducer,
	searchReducer,
});

const rootReducer = (state, action) => {
	return mainReducer(state, action);
};

export default rootReducer;
