import commonReducer from '../../reducers/common';
import { SHOW_LOADER, UPDATE_ROUTE } from '../../action/actionTypes';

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
					currentRoute: '/unlock-me',
				},
				{
					type: SHOW_LOADER,
					payload: true,
				}
			)
		).toEqual({
			loaderStatus: true,
			currentRoute: '/unlock-me',
		});
	});

	it('should handle SHOW_POPUP', () => {
		expect(
			commonReducer(
				{
					loaderStatus: false,
					currentRoute: '/unlock-me',
				},
				{
					type: UPDATE_ROUTE,
					payload: '/my-goal',
				}
			)
		).toEqual({
			loaderStatus: false,
			currentRoute: '/my-goal',
		});
	});
});
