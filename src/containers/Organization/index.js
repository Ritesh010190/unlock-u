import { connect } from 'react-redux';
import {
	getOrgList,
} from '../../action/organization';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import Organization from '../../components/Organization';

const mapStateToProps = (state) => {
	return {
		listOrgPending: state.OrgReducer.listOrgPending,
		listOrgResult: state.OrgReducer.listOrgResult,
		listOrgSuccess: state.OrgReducer.listOrgSuccess,
		listOrgError: state.OrgReducer.listOrgError,

		addOrgSuccess: state.OrgReducer.addOrgSuccess,
		addOrgPending: state.OrgReducer.addOrgPending,
		addOrgError: state.OrgReducer.addOrgError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getOrgList
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Organization));
