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
			deltaScoreStatus: '',
			deltaScoreResult: [],
			archiveList: [],
			archiveListStatus: '',
			dashboardProgressData: [],
			dashboardProgressStatus: '',
			teamsOkrProgressData: [],
			teamsOkrProgressStatus: '',
			tasks: [],
			taskStatus: '',
			checkInData: {},
			checkInStatus: '',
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

	it('should handle FETCH_ALIGN_OKR_PENDING', () => {
		expect(
			okrReducer(
				{
					listAlignOkrPending: false,
					listAlignOkrSuccess: true,
				},
				{
					type: actionTypes.FETCH_ALIGN_OKR_PENDING,
				}
			)
		).toEqual({
			listAlignOkrPending: true,
			listAlignOkrSuccess: false,
		});
	});

	it('should handle FETCH_ALIGN_OKR_SUCCESS', () => {
		expect(
			okrReducer(
				{
					listAlignOkrPending: true,
					listAlignOkrSuccess: false,
					listAlignOkrResult: {},
				},
				{
					type: actionTypes.FETCH_ALIGN_OKR_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listAlignOkrPending: false,
			listAlignOkrSuccess: true,
			listAlignOkrResult: { key: 'value' },
		});
	});

	it('should handle FETCH_ALIGN_OKR_FAILED', () => {
		expect(
			okrReducer(
				{
					listAlignOkrPending: true,
					listAlignOkrSuccess: true,
					listAlignOkrError: '',
				},
				{
					type: actionTypes.FETCH_ALIGN_OKR_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listAlignOkrPending: false,
			listAlignOkrSuccess: false,
			listAlignOkrError: { Error: '400' },
		});
	});

	it('should handle ADD_GOALS_PENDING', () => {
		expect(
			okrReducer(
				{
					addGoalsError: false,
					addGoalsPending: false,
					addGoalsSuccess: false,
					addGoalsStatus: '',
				},
				{
					type: actionTypes.ADD_GOALS_PENDING,
				}
			)
		).toEqual({
			addGoalsError: false,
			addGoalsPending: true,
			addGoalsSuccess: false,
			addGoalsStatus: 'pending',
		});
	});

	it('should handle ADD_GOALS_SUCCESS', () => {
		expect(
			okrReducer(
				{
					addGoalsError: false,
					addGoalsPending: false,
					addGoalsSuccess: false,
					addGoalsStatus: '',
				},
				{
					type: actionTypes.ADD_GOALS_SUCCESS,
				}
			)
		).toEqual({
			addGoalsError: false,
			addGoalsPending: false,
			addGoalsSuccess: true,
			addGoalsStatus: 'success',
		});
	});

	it('should handle ADD_GOALS_FAILED', () => {
		expect(
			okrReducer(
				{
					addGoalsError: false,
					addGoalsPending: false,
					addGoalsSuccess: false,
					addGoalsStatus: '',
				},
				{
					type: actionTypes.ADD_GOALS_FAILED,
				}
			)
		).toEqual({
			addGoalsError: true,
			addGoalsPending: false,
			addGoalsSuccess: false,
			addGoalsStatus: 'error',
		});
	});

	it('should handle EDIT_GOALS_PENDING', () => {
		expect(
			okrReducer(
				{
					editGoalsStatus: '',
				},
				{
					type: actionTypes.EDIT_GOALS_PENDING,
				}
			)
		).toEqual({
			editGoalsStatus: 'pending',
		});
	});

	it('should handle EDIT_GOALS_SUCCESS', () => {
		expect(
			okrReducer(
				{
					editGoalsStatus: '',
				},
				{
					type: actionTypes.EDIT_GOALS_SUCCESS,
				}
			)
		).toEqual({
			editGoalsStatus: 'success',
		});
	});

	it('should handle EDIT_GOALS_FAILED', () => {
		expect(
			okrReducer(
				{
					editGoalsStatus: '',
				},
				{
					type: actionTypes.EDIT_GOALS_FAILED,
				}
			)
		).toEqual({
			editGoalsStatus: 'error',
		});
	});

	it('should handle UPDATE_KR_PROGRESS_PENDING', () => {
		expect(
			okrReducer(
				{
					updateKrProgressError: false,
					updateKrProgressPending: false,
					updateKrProgressSuccess: false,
					updateKrProgressStatus: '',
				},
				{
					type: actionTypes.UPDATE_KR_PROGRESS_PENDING,
				}
			)
		).toEqual({
			updateKrProgressError: false,
			updateKrProgressPending: true,
			updateKrProgressSuccess: false,
			updateKrProgressStatus: 'pending',
		});
	});

	it('should handle UPDATE_KR_PROGRESS_SUCCESS', () => {
		expect(
			okrReducer(
				{
					updateKrProgressError: false,
					updateKrProgressPending: false,
					updateKrProgressSuccess: false,
					updateKrProgressStatus: '',
				},
				{
					type: actionTypes.UPDATE_KR_PROGRESS_SUCCESS,
				}
			)
		).toEqual({
			updateKrProgressError: false,
			updateKrProgressPending: false,
			updateKrProgressSuccess: true,
			updateKrProgressStatus: 'success',
		});
	});

	it('should handle UPDATE_KR_PROGRESS_FAILED', () => {
		expect(
			okrReducer(
				{
					updateKrProgressError: false,
					updateKrProgressPending: false,
					updateKrProgressSuccess: false,
					updateKrProgressStatus: '',
				},
				{
					type: actionTypes.UPDATE_KR_PROGRESS_FAILED,
				}
			)
		).toEqual({
			updateKrProgressError: true,
			updateKrProgressPending: false,
			updateKrProgressSuccess: false,
			updateKrProgressStatus: 'error',
		});
	});

	it('should handle FETCH_OKR_STATUS_PENDING', () => {
		expect(
			okrReducer(
				{
					listOkrStatusSuccess: '',
					listOkrStatusResult: [],
				},
				{
					type: actionTypes.FETCH_OKR_STATUS_PENDING,
				}
			)
		).toEqual({
			listOkrStatusSuccess: 'pending',
			listOkrStatusResult: [],
		});
	});

	it('should handle FETCH_OKR_STATUS_SUCCESS', () => {
		expect(
			okrReducer(
				{
					listOkrStatusSuccess: '',
					listOkrStatusResult: [],
				},
				{
					type: actionTypes.FETCH_OKR_STATUS_SUCCESS,
					payload: {
						entity: [{ key: 'value' }],
					},
				}
			)
		).toEqual({
			listOkrStatusSuccess: 'success',
			listOkrStatusResult: [{ key: 'value' }],
		});
	});

	it('should handle FETCH_OKR_STATUS_FAILED', () => {
		expect(
			okrReducer(
				{
					listOkrStatusSuccess: '',
					listOkrStatusResult: [],
				},
				{
					type: actionTypes.FETCH_OKR_STATUS_FAILED,
				}
			)
		).toEqual({
			listOkrStatusSuccess: 'error',
			listOkrStatusResult: [],
		});
	});

	it('should handle ALIGN_GOALS_PENDING', () => {
		expect(
			okrReducer(
				{
					alignGoalsStatus: '',
				},
				{
					type: actionTypes.ALIGN_GOALS_PENDING,
				}
			)
		).toEqual({
			alignGoalsStatus: 'pending',
		});
	});

	it('should handle ALIGN_GOALS_SUCCESS', () => {
		expect(
			okrReducer(
				{
					alignGoalsStatus: '',
				},
				{
					type: actionTypes.ALIGN_GOALS_SUCCESS,
				}
			)
		).toEqual({
			alignGoalsStatus: 'success',
		});
	});

	it('should handle ALIGN_GOALS_FAILED', () => {
		expect(
			okrReducer(
				{
					alignGoalsStatus: '',
				},
				{
					type: actionTypes.ALIGN_GOALS_FAILED,
				}
			)
		).toEqual({
			alignGoalsStatus: 'error',
		});
	});

	it('should handle UPDATE_GOAL_STATUS', () => {
		expect(
			okrReducer(
				{
					alignGoalsStatus: '',
					addGoalsStatus: '',
					editGoalsStatus: '',
				},
				{
					type: actionTypes.UPDATE_GOAL_STATUS,
				}
			)
		).toEqual({
			alignGoalsStatus: '',
			addGoalsStatus: '',
			editGoalsStatus: '',
			addGoalsSuccess: false,
			addGoalsPending: false,
			addGoalsError: false,
			updateKrProgressStatus: '',
			updateKrProgressSuccess: false,
			updateKrProgressPending: false,
			updateKrProgressError: false,
			listAlignOkrPending: false,
			listAlignOkrSuccess: false,
			listAlignOkrResult: [],
			listAlignOkrError: '',
			listOkrError: '',
		});
	});

	it('should handle RESET_OKR', () => {
		expect(
			okrReducer(
				{
					listOkrPending: false,
					listOkrSuccess: '',
					listOkrResult: [],
				},
				{
					type: actionTypes.RESET_OKR,
				}
			)
		).toEqual({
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
			deltaScoreStatus: '',
			deltaScoreResult: [],
			archiveList: [],
			archiveListStatus: '',
			dashboardProgressData: [],
			dashboardProgressStatus: '',
			teamsOkrProgressData: [],
			teamsOkrProgressStatus: '',
			tasks: [],
			taskStatus: '',
			checkInData: {},
			checkInStatus: '',
		});
	});
});
