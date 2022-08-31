import alignReducer from '../../reducers/alignment';
import * as actionTypes from '../../action/actionTypes';

describe('Alignment Reducer', () => {
	it('should handle initial state', () => {
		expect(alignReducer(undefined, {})).toEqual({
			alignResult: {},
			alignStatus: '',
			teamStatus: '',
			teamResult: {},
			peopleStatus: '',
			peopleResult: [],
			alignmentFilterData: [],
			directReportResultStatus: '',
			directReportResult: [],
			organisationFilterData: [],
			teamOkrFilterData: null,
			directReportSortBy: null,
			alignmentMapAction: {
				actionType: 'UPDATE_PROGRESS',
				status: '',
				value: null,
			},
		});
	});

	xit('should handle FETCH_ALIGN_PENDING', () => {
		expect(
			alignReducer(
				{
					alignStatus: '',
				},
				{
					type: actionTypes.FETCH_ALIGN_PENDING,
				}
			)
		).toEqual({
			alignStatus: 'pending',
		});
	});

	xit('should handle FETCH_ALIGN_SUCCESS', () => {
		expect(
			alignReducer(
				{
					alignStatus: 'pending',
					alignResult: {},
				},
				{
					type: actionTypes.FETCH_ALIGN_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			alignStatus: 'success',
			alignResult: { key: 'value' },
		});
	});

	it('should handle FETCH_ALIGN_FAILED', () => {
		expect(
			alignReducer(
				{
					alignStatus: 'pending',
				},
				{
					type: actionTypes.FETCH_ALIGN_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			alignStatus: 'error',
		});
	});

	it('should handle UPDATE_ALIGNMENT', () => {
		expect(
			alignReducer(
				{
					alignStatus: '',
				},
				{
					type: actionTypes.UPDATE_ALIGNMENT,
				}
			)
		).toEqual({
			alignStatus: '',
		});
	});

	it('should handle RESET_ALIGNMENT', () => {
		expect(
			alignReducer(
				{
					alignStatus: 'success',
					alignResult: { key: 'value' },
				},
				{
					type: actionTypes.RESET_ALIGNMENT,
				}
			)
		).toEqual({
			alignResult: {},
			alignStatus: '',
			teamStatus: '',
			teamResult: {},
			peopleStatus: '',
			peopleResult: [],
			alignmentFilterData: [],
			directReportResultStatus: '',
			directReportResult: [],
			organisationFilterData: [],
			teamOkrFilterData: null,
			directReportSortBy: null,
			alignmentMapAction: {
				actionType: 'UPDATE_PROGRESS',
				status: '',
				value: null,
			},
		});
	});
});
