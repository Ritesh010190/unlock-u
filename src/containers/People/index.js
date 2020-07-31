import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getPeopleViewList } from '../../action/People';
import People from '../../components/People';
import { updatePage, updateRoute } from '../../action/common';

const mapStateToProps = (state) => {
	return {
		listOkrPending: state.okrReducer.listOkrPending,
		listOkrResult: state.okrReducer.listOkrResult,
		listOkrSuccess: state.okrReducer.listOkrSuccess,
		listOkrError: state.okrReducer.listOkrError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getPeopleViewList,
			updatePage,
			updateRoute,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(People));
