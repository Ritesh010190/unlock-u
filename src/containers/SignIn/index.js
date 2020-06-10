import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { sigInAction } from '../../action/signin';
import SignIn from '../../components/SignIn';

const mapStateToProps = (state) => {
    return {
        signInStatus: state.signReducer.signInStatus,
        pending: state.signReducer.pending,
        messageList: state.signReducer.messageList,
        entity: state.signReducer.entity
    };
}

const mapDispatchToProps = dispatch => bindActionCreators({
    sigInAction
}, dispatch);


export default withRouter(connect(mapStateToProps, mapDispatchToProps)(SignIn));