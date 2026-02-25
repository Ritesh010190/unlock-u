import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getUserById } from '../../action/common';
import FooterComponent from '../../components/Common/Footer';
const mapStateToProps = (state) => {
    return {
        listOkrStatusSuccess: state.okrReducer.listOkrStatusSuccess,
        listOkrStatusResult: state.okrReducer.listOkrStatusResult,
    };
};

const mapDispatchToProps = (dispatch) => bindActionCreators({ getUserById }, dispatch);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(FooterComponent));
