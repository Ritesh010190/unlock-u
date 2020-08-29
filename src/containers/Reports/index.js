import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getAvgOkrReport, getMostWeeklyKrReport } from '../../action/report';
import Reports from '../../components/Reports';

const mapStateToProps = (state) => {
	return {};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getAvgOkrReport,
			getMostWeeklyKrReport,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Reports));
