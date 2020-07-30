import { connect } from 'react-redux';
import Organization from '../../../components/Admin/Organization';
import {
	getOrgList,
	addOrg,
} from '../../../action/organization';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';

const mapStateToProps = (state) => {
	console.log('Organization mapStateToProps state', state)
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
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Organization));


