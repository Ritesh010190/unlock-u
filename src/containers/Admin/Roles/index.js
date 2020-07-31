import { connect } from 'react-redux';
import Roles from '../../../components/Admin/Roles';
import {
	getRolesList,
	addRoles,
} from '../../../action/roles';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';

const mapStateToProps = (state) => {
	return {
		listRolesPending: state.rolesReducer.listRolesPending,
		listRolesResult: state.rolesReducer.listRolesResult,
		listRolesSuccess: state.rolesReducer.listRolesSuccess,
		listRolesError: state.rolesReducer.listRolesError,

		addRolesSuccess: state.rolesReducer.addRolesSuccess,
		addRolesPending: state.rolesReducer.addRolesPending,
		addRolesError: state.rolesReducer.addRolesError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getRolesList,
			addRoles,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Roles));



