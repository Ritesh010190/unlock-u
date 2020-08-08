import { connect } from 'react-redux';
import Organization from '../../../components/Admin/Organizations';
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
} from '../../../action/organization';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { searchEmployee } from '../../../action/search';
import { updatePage, updateRoute, getUserById } from '../../../action/common';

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
			getUserById,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Organization));
