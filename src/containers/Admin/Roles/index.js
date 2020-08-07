import { connect } from 'react-redux';
import Roles from '../../../components/Admin/Roles';
import {
	getRolesList,
	addRoles,
	assignRoles,
	updateStatus,
	changeRoleStatus,
	changeRolePermission,
} from '../../../action/roles';
import { searchEmployee } from '../../../action/search';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { updatePage, updateRoute, getMasterData } from '../../../action/common';

const mapStateToProps = (state) => {
	return {
		globalSearchPage: state.commonReducer.globalSearchPage,
		searchResult: state.searchReducer.searchResult,

		listMasterDataPending: state.commonReducer.listMasterDataPending,
		listMasterDataSuccess: state.commonReducer.listMasterDataSuccess,
		listMasterDataError: state.commonReducer.listMasterDataError,
		listMasterDataResult: state.commonReducer.listMasterDataResult,

		listRolesPending: state.rolesReducer.listRolesPending,
		listRolesResult: state.rolesReducer.listRolesResult,
		listRolesSuccess: state.rolesReducer.listRolesSuccess,
		listRolesError: state.rolesReducer.listRolesError,

		addRolesSuccess: state.rolesReducer.addRolesSuccess,
		addRolesPending: state.rolesReducer.addRolesPending,
		addRolesError: state.rolesReducer.addRolesError,
		addRolesStatus: state.rolesReducer.addRolesStatus,

		assignRolesError: state.rolesReducer.assignRolesError,
		assignRolesPending: state.rolesReducer.assignRolesPending,
		assignRolesSuccess: state.rolesReducer.assignRolesSuccess,
		assignRolesStatus: state.rolesReducer.assignRolesStatus,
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
			updateStatus,
			assignRoles,
			getMasterData,
			changeRoleStatus,
			changeRolePermission,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Roles));



