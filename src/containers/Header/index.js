import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { searchEmployee } from '../../action/search';
import Header from '../../components/Header';

const mapStateToProps = (state) => {
	console.log(state);
	return {
		searchPending: state.searchReducer.searchPending,
		searchResult: state.searchReducer.searchResult,
		searchSuccess: state.searchReducer.searchSuccess,
		searchError: state.searchReducer.searchError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			searchEmployee: searchEmployee,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(Header);
