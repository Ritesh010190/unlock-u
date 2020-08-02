import { connect } from 'react-redux';
import Roles from '../../../components/Admin/Roles';
import {
	getRolesList,
	addRoles,
} from '../../../action/roles';
import { searchEmployee } from '../../../action/search';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { updatePage, updateRoute } from '../../../action/common';

const mapStateToProps = (state) => {
	return {
		globalSearchPage: state.commonReducer.globalSearchPage,
		searchResult: state.searchReducer.searchResult,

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
			searchEmployee,
			updatePage,
			updateRoute,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Roles));



