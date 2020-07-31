import { connect } from 'react-redux';
import Users from '../../../components/Admin/Users';
import {
	getUsersList,
	addUsers,
} from '../../../action/users';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';

const mapStateToProps = (state) => {
	return {
		listUsersPending: state.usersReducer.listUsersPending,
		listUsersResult: state.usersReducer.listUsersResult,
		listUsersSuccess: state.usersReducer.listUsersSuccess,
		listUsersError: state.usersReducer.listUsersError,

		addUsersSuccess: state.usersReducer.addUsersSuccess,
		addUsersPending: state.usersReducer.addUsersPending,
		addUsersError: state.usersReducer.addUsersError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getUsersList,
			addUsers,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Users));



