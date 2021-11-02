import { connect } from 'react-redux';
import Users from '../../../components/Admin/Users';
import {
	getUsersList,
	getSearchUsersList,
	addUsers,
	addAdUsers,
	editUsers,
	updateStatus,
	deleteUsers,
	unlockUsers,
	getDesignation,
	changeUsersRole,
	changeUsersReportingTo,
	changeUsersOrganization,
	uploadUser,
	downloadUserSample,
	getLicenseDetails,
} from '../../../action/users';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { searchEmployee } from '../../../action/search';
import { updatePage, updateRoute, getMasterData, getUserById } from '../../../action/common';
import { getOrgList } from '../../../action/organization';

const mapStateToProps = (state) => {
	return {
		listMasterDataPending: state.commonReducer.listMasterDataPending,
		listMasterDataSuccess: state.commonReducer.listMasterDataSuccess,
		listMasterDataError: state.commonReducer.listMasterDataError,
		listMasterDataResult: state.commonReducer.listMasterDataResult,

		listUsersPending: state.usersReducer.listUsersPending,
		listUsersResult: state.usersReducer.listUsersResult,
		listUsersSuccess: state.usersReducer.listUsersSuccess,
		listUsersError: state.usersReducer.listUsersError,

		addUsersSuccess: state.usersReducer.addUsersSuccess,
		addUsersPending: state.usersReducer.addUsersPending,
		addUsersError: state.usersReducer.addUsersError,
		addUsersStatus: state.usersReducer.addUsersStatus,

		editUsersSuccess: state.usersReducer.editUsersSuccess,
		editUsersPending: state.usersReducer.editUsersPending,
		editUsersError: state.usersReducer.editUsersError,
		editUsersStatus: state.usersReducer.editUsersStatus,

		licenseDetails: state.usersReducer.licenseDetails,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getUsersList,
			getSearchUsersList,
			addUsers,
			addAdUsers,
			editUsers,
			searchEmployee,
			updatePage,
			updateRoute,
			getOrgList,
			getMasterData,
			updateStatus,
			getUserById,
			deleteUsers,
			unlockUsers,
			changeUsersRole,
			changeUsersReportingTo,
			changeUsersOrganization,
			uploadUser,
			getDesignation,
			downloadUserSample,
			getLicenseDetails,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Users));
