import { combineReducers } from 'redux';
import commonReducer from '../reducers/common';
import searchReducer from '../reducers/search';
import notificationReducer from '../reducers/notification';
import signReducer from '../reducers/signin';
import okrReducer from '../reducers/myGoal';

const mainReducer = combineReducers({
	commonReducer,
	searchReducer,
	notificationReducer,
	signReducer,
	okrReducer
});

const rootReducer = (state, action) => {
	return mainReducer(state, action);
};

export default rootReducer;
