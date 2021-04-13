import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { AlignmentMap } from '../../components/AlignmentMap/index';
import { withRouter } from 'react-router-dom';

const mapStateToProps = (state) => {
	return {};
};

const mapDispatchToProps = (dispatch) => bindActionCreators({}, dispatch);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AlignmentMap));
