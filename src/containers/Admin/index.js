import { connect } from 'react-redux';
import {
	getOrgList,
	addOrg,
	fetchOrgCompleted,
	fetchOrgFailed,
	addOrgCompleted,
	addOrgFailed,
	addParent,
	addChild,
	getOrganization,
	updateOrganization,
	deleteOrganization,
	uploadLogo,
	getAllUsers,
	callAPI,
} from '../../action/organization';
import { addRolePermission, getRolesAndPermission, getRoles, getPermissions, updateRole, getRole } from '../../action/roles';
import {
	getUsersList,
	addUsers,
	addAdUsers,
	changeUsersOrganization,
	getDesignation,
	getSearchUsersList,
	editUsers,
	updateStatus,
	deleteUsers,
	unlockUsers,
	changeUsersRole,
	changeUsersReportingTo,
	uploadUser,
	downloadUserSample,
	getLicenseDetails,
} from '../../action/users';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { searchEmployee } from '../../action/search';
import { updatePage, updateRoute, getUserById, getMasterData, showLoader } from '../../action/common';
import { Admin } from '../../components/Admin';
import { getEmployeePermission } from '../../action/roles';

const mapStateToProps = (state) => {
	return {
		listOrgPending: state.organizationReducer.listOrgPending,
		listOrgResult: state.organizationReducer.listOrgResult,
		listOrgSuccess: state.organizationReducer.listOrgSuccess,
		listOrgError: state.organizationReducer.listOrgError,
		addUpdateOrgStatus: state.organizationReducer.listOrgError,
		addOrgSuccess: state.organizationReducer.addUpdateOrgStatus,
		addOrgPending: state.organizationReducer.addOrgPending,
		addOrgError: state.organizationReducer.addOrgError,
		searchResult: state.searchReducer.searchResult,
		listMasterDataPending: state.commonReducer.listMasterDataPending,
		listMasterDataSuccess: state.commonReducer.listMasterDataSuccess,
		listMasterDataError: state.commonReducer.listMasterDataError,
		listMasterDataResult: state.commonReducer.listMasterDataResult,
		loaderStatus: state.commonReducer.loaderStatus,
		addUsersSuccess: state.usersReducer.addUsersSuccess,
		addUsersPending: state.usersReducer.addUsersPending,
		addUsersError: state.usersReducer.addUsersError,
		addUsersStatus: state.usersReducer.addUsersStatus,
		callApi: state.organizationReducer.callApi,
		licenseDetails: state.usersReducer.licenseDetails,
		fetchAllUserStatus: state.organizationReducer.fetchAllUsersSuccess,
		allUsers: state.organizationReducer.allUsers,

		//Roles Dependency
		globalSearchPage: state.commonReducer.globalSearchPage,
		listRolesPending: state.rolesReducer.listRolesPending,
		listRolesResult: state.rolesReducer.listRolesResult,
		listRolesSuccess: state.rolesReducer.listRolesSuccess,
		listRolesError: state.rolesReducer.listRolesError,
		addRolesSuccess: state.rolesReducer.addRolesSuccess,
		addRolesPending: state.rolesReducer.addRolesPending,
		addRolesError: state.rolesReducer.addRolesError,
		addRolesStatus: state.rolesReducer.addRolesStatus,
		editRolesSuccess: state.rolesReducer.editRolesSuccess,
		editRolesPending: state.rolesReducer.editRolesPending,
		editRolesError: state.rolesReducer.editRolesError,
		editRolesStatus: state.rolesReducer.editRolesStatus,
		assignRolesError: state.rolesReducer.assignRolesError,
		assignRolesPending: state.rolesReducer.assignRolesPending,
		assignRolesSuccess: state.rolesReducer.assignRolesSuccess,
		assignRolesStatus: state.rolesReducer.assignRolesStatus,

		//Users Dependency
		listUsersPending: state.usersReducer.listUsersPending,
		listUsersResult: state.usersReducer.listUsersResult,
		listUsersSuccess: state.usersReducer.listUsersSuccess,
		listUsersError: state.usersReducer.listUsersError,
		editUsersSuccess: state.usersReducer.editUsersSuccess,
		editUsersPending: state.usersReducer.editUsersPending,
		editUsersError: state.usersReducer.editUsersError,
		editUsersStatus: state.usersReducer.editUsersStatus,
		permissions: state.rolesReducer.permissions,
		getPermissionStatus: state.rolesReducer.getPermissionStatus,
		getPermissionResult: state.rolesReducer.getPermissionResult,
		currentRole: state.rolesReducer.currentRole,
		currentRoleStatus: state.rolesReducer.currentRoleStatus,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getOrgList,
			addOrg,
			fetchOrgCompleted,
			fetchOrgFailed,
			searchEmployee,
			updatePage,
			updateRoute,
			addOrgCompleted,
			addOrgFailed,
			addParent,
			addChild,
			getOrganization,
			updateOrganization,
			deleteOrganization,
			uploadLogo,
			getUsersList,
			getUserById,
			getMasterData,
			addUsers,
			addAdUsers,
			getAllUsers,
			showLoader,
			getDesignation,
			changeUsersOrganization,
			callAPI,
			getLicenseDetails,

			addRolePermission,
			getRolesAndPermission,
			getRoles,

			getSearchUsersList,
			editUsers,
			updateStatus,
			deleteUsers,
			unlockUsers,
			changeUsersRole,
			changeUsersReportingTo,
			uploadUser,
			downloadUserSample,
			getPermissions,
			getEmployeePermission,
			updateRole,
			getRole,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Admin));
