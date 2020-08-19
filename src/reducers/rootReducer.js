import { combineReducers } from 'redux';
import commonReducer from '../reducers/common';
import searchReducer from '../reducers/search';
import notificationReducer from '../reducers/notification';
import signReducer from '../reducers/signin';
import okrReducer from '../reducers/myGoal';
import feedbackReducer from '../reducers/feedback';
import organizationReducer from '../reducers/organization';
import rolesReducer from '../reducers/roles';
import usersReducer from '../reducers/users';
import peopleReducer from '../reducers/people';
import alignReducer from '../reducers/alignment';

const mainReducer = combineReducers({
	commonReducer,
	searchReducer,
	notificationReducer,
	signReducer,
	okrReducer,
	feedbackReducer,
	organizationReducer,
	rolesReducer,
	usersReducer,
	peopleReducer,
	alignReducer,
});

const rootReducer = (state, action) => {
	return mainReducer(state, action);
};

export default rootReducer;
