import * as actionTypes from '../../action/actionTypes';
import okrReducer from '../../reducers/myGoal';

describe('OKR reducer', () => {
	it('should handle initial state', () => {
		expect(
			okrReducer(undefined, {})
		).toEqual(
			{
				listOkrPending: false,
                listOkrSuccess: false,
                listOkrResult: [],
                listOkrError: '',
			}
		)
	});

	it('should handle FETCH_OKR_PENDING', () => {
		expect(
			okrReducer({
				listOkrPending: false,
				listOkrSuccess: true
			}, {
				type: actionTypes.FETCH_OKR_PENDING
			})
		).toEqual(
			{
				listOkrPending: true,
				listOkrSuccess: false
			}
		)
	});

	it('should handle FETCH_OKR_SUCCESS', () => {
		expect(
			okrReducer({
				listOkrPending: true,
				listOkrSuccess: false,
				listOkrResult: {}
			}, {
				type: actionTypes.FETCH_OKR_SUCCESS,
				payload: {
					entity: {'key': 'value'}
				}
			})
		).toEqual(
			{
				listOkrPending: false,
				listOkrSuccess: true,
				listOkrResult: {'key': 'value'}
			}
		)
	});

	it('should handle FETCH_OKR_FAILED', () => {
		expect(
			okrReducer({
				listOkrPending: true,
				listOkrSuccess: true,
				listOkrError: {}
			}, {
				type: actionTypes.FETCH_OKR_FAILED,
				error: { 'Error': '400' }
			})
		).toEqual(
			{
				listOkrPending: false,
				listOkrSuccess: false,
				listOkrError: { 'Error': '400' }
			}
		)
	});
});