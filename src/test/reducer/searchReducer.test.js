import * as actionTypes from '../../action/actionTypes';
import searchReducer from '../../reducers/search';

describe('Search reducer', () => {
	it('should handle initial state', () => {
		expect(
			searchReducer(undefined, {})
		).toEqual(
			{
				searchPending: false,
                searchResult: [],
                searchSuccess: false,
                searchError: '',
			}
		)
	});

	it('should handle SEARCH_PENDING', () => {
		expect(
			searchReducer({
				searchPending: false
			}, {
				type: actionTypes.SEARCH_PENDING
			})
		).toEqual(
			{
				searchPending: true
			}
		)
	});

	it('should handle SEARCH_SUCCESS', () => {
		expect(
			searchReducer({
				searchPending: true,
				searchResult: []
			}, {
				type: actionTypes.SEARCH_SUCCESS,
				payload: {
					entityList: [1, 2, 3]
				}
			})
		).toEqual(
			{
				searchPending: false,
				searchResult: [1, 2, 3]
			}
		)
	});

	it('should handle SEARCH_FAILED', () => {
		expect(
			searchReducer({
				searchPending: true,
				searchError: {}
			}, {
				type: actionTypes.SEARCH_FAILED,
				error: { 'Error': '400' }
			})
		).toEqual(
			{
				searchPending: false,
				searchError: { 'Error': '400' }
			}
		)
	});
});