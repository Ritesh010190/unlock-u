import peopleReducer from '../../reducers/people';
import * as actionTypes from '../../action/actionTypes';

describe('People Reducer', () => {
	it('should handle initial state', () => {
		expect(peopleReducer(undefined, {})).toEqual({
			peopleViewStatus: '',
			peopleViewResult: [],
		});
	});

	it('should handle FETCH_PEOPLE_PENDING', () => {
		expect(
			peopleReducer(
				{
					peopleViewStatus: '',
					peopleViewResult: [],
				},
				{
					type: actionTypes.FETCH_PEOPLE_PENDING,
				}
			)
		).toEqual({
			peopleViewStatus: 'pending',
			peopleViewResult: [],
		});
	});

	it('should handle FETCH_PEOPLE_SUCCESS', () => {
		expect(
			peopleReducer(
				{
					peopleViewStatus: '',
					peopleViewResult: [],
				},
				{
					type: actionTypes.FETCH_PEOPLE_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			peopleViewStatus: 'success',
			peopleViewResult: { key: 'value' },
		});
	});

	it('should handle FETCH_PEOPLE_FAILED', () => {
		expect(
			peopleReducer(
				{
					peopleViewStatus: '',
					peopleViewResult: [],
				},
				{
					type: actionTypes.FETCH_PEOPLE_FAILED,
				}
			)
		).toEqual({
			peopleViewStatus: 'error',
			peopleViewResult: [],
		});
	});

	it('should handle RESET_PEOPLE_DATA', () => {
		expect(
			peopleReducer(
				{
					peopleViewStatus: 'error',
					peopleViewResult: [],
				},
				{
					type: actionTypes.RESET_PEOPLE_DATA,
				}
			)
		).toEqual({
			peopleViewStatus: '',
			peopleViewResult: [],
		});
	});
});
