import commonReducer from '../../reducers/common';
import * as actionTypes from '../../action/actionTypes';

describe('common reducer', () => {
	it('should handle initial state', () => {
		expect(commonReducer(undefined, {})).toEqual({
			loaderStatus: false,
			currentRoute: '/unlock-me',
			prevRoute: '',
			globalSearchPage: 1,
			listMasterDataPending: false,
			listMasterDataSuccess: false,
			listMasterDataError: {},
			listMasterDataResult: {},
		});
	});

	it('should handle SHOW_LOADER', () => {
		expect(
			commonReducer(
				{
					loaderStatus: false,
				},
				{
					type: actionTypes.SHOW_LOADER,
					payload: true,
				}
			)
		).toEqual({
			loaderStatus: true,
		});
	});

	it('should handle UPDATE_ROUTE', () => {
		expect(
			commonReducer(
				{
					currentRoute: '/unlock-me',
				},
				{
					type: actionTypes.UPDATE_ROUTE,
					payload: '/my-goal',
				}
			)
		).toEqual({
			currentRoute: '/my-goal',
		});
	});
	it('should handle UPDATE_PREV_ROUTE', () => {
		expect(
			commonReducer(
				{
					prevRoute: '/unlock-me',
				},
				{
					type: actionTypes.UPDATE_PREV_ROUTE,
					payload: '/my-goal',
				}
			)
		).toEqual({
			prevRoute: '/my-goal',
		});
	});

	it('should handle UPDATE_PAGE', () => {
		expect(
			commonReducer(
				{
					globalSearchPage: 0,
				},
				{
					type: actionTypes.UPDATE_PAGE,
					payload: 2,
				}
			)
		).toEqual({
			globalSearchPage: 2,
		});
	});

	it('should handle FETCH_MASTER_DATA_PENDING', () => {
		expect(
			commonReducer(
				{
					listMasterDataPending: false,
					listMasterDataSuccess: true,
				},
				{
					type: actionTypes.FETCH_MASTER_DATA_PENDING,
				}
			)
		).toEqual({
			listMasterDataPending: true,
			listMasterDataSuccess: false,
		});
	});

	it('should handle FETCH_MASTER_DATA_SUCCESS', () => {
		expect(
			commonReducer(
				{
					listMasterDataPending: true,
					listMasterDataSuccess: false,
					listMasterDataResult: {},
				},
				{
					type: actionTypes.FETCH_MASTER_DATA_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listMasterDataPending: false,
			listMasterDataSuccess: true,
			listMasterDataResult: { key: 'value' },
		});
	});

	it('should handle FETCH_MASTER_DATA_FAILED', () => {
		expect(
			commonReducer(
				{
					listMasterDataPending: true,
					listMasterDataSuccess: true,
					listMasterDataError: {},
				},
				{
					type: actionTypes.FETCH_MASTER_DATA_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listMasterDataPending: false,
			listMasterDataSuccess: false,
			listMasterDataError: { Error: '400' },
		});
	});
});
