import { connect } from 'react-redux';
import Organization from '../../../components/Admin/Organizations';
import { getOrgList, addOrg, fetchOrgCompleted, fetchOrgFailed } from '../../../action/organization';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';

const mapStateToProps = (state) => {
	return {
		listOrgPending: state.organizationReducer.listOrgPending,
		listOrgResult: state.organizationReducer.listOrgResult,
		listOrgSuccess: state.organizationReducer.listOrgSuccess,
		listOrgError: state.organizationReducer.listOrgError,

		addOrgSuccess: state.organizationReducer.addOrgSuccess,
		addOrgPending: state.organizationReducer.addOrgPending,
		addOrgError: state.organizationReducer.addOrgError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getOrgList,
			addOrg,
			fetchOrgCompleted,
			fetchOrgFailed,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Organization));
