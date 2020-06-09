import { combineReducers } from 'redux';
import commonReducer from '../reducers/common';
import searchReducer from '../reducers/search';
import notificationReducer from '../reducers/notification';

const mainReducer = combineReducers({
	commonReducer,
	searchReducer,
	notificationReducer
});

const rootReducer = (state, action) => {
	return mainReducer(state, action);
};

export default rootReducer;
