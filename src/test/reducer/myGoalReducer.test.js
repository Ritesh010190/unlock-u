import * as actionTypes from '../../action/actionTypes';
import okrReducer from '../../reducers/myGoal';

describe('OKR reducer', () => {
	it('should handle initial state', () => {
		expect(okrReducer(undefined, {})).toEqual({
			listOkrPending: false,
			listOkrSuccess: '',
			listOkrResult: [],
			listOkrError: '',
			listAlignOkrPending: false,
			listAlignOkrSuccess: false,
			listAlignOkrResult: [],
			listAlignOkrError: '',
			addGoalsStatus: '',
			editGoalsStatus: '',
			addGoalsSuccess: false,
			addGoalsPending: false,
			addGoalsError: false,
			updateKrProgressStatus: '',
			updateKrProgressSuccess: false,
			updateKrProgressPending: false,
			updateKrProgressError: false,
			alignGoalsStatus: '',
			listOkrStatusSuccess: '',
			listOkrStatusResult: [],
		});
	});

	it('should handle FETCH_OKR_PENDING', () => {
		expect(
			okrReducer(
				{
					listOkrPending: false,
					listOkrSuccess: 'pending',
				},
				{
					type: actionTypes.FETCH_OKR_PENDING,
				}
			)
		).toEqual({
			listOkrPending: true,
			listOkrSuccess: 'pending',
		});
	});

	it('should handle FETCH_OKR_SUCCESS', () => {
		expect(
			okrReducer(
				{
					listOkrPending: true,
					listOkrSuccess: 'success',
					listOkrResult: {},
				},
				{
					type: actionTypes.FETCH_OKR_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listOkrPending: false,
			listOkrSuccess: 'success',
			listOkrResult: { key: 'value' },
		});
	});

	it('should handle FETCH_OKR_FAILED', () => {
		expect(
			okrReducer(
				{
					listOkrPending: true,
					listOkrSuccess: 'error',
					listOkrError: {},
				},
				{
					type: actionTypes.FETCH_OKR_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listOkrPending: false,
			listOkrSuccess: 'error',
			listOkrError: { Error: '400' },
		});
	});
});
