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
			showNotifier: false,
			okrType: 'goal',
			guideTourVisible: null,
			guidedTour: [],
			dashboardCurrentTab: 0,
			isClosedByUser: false,
			cycleObj: {
				cycleChangedStatus: true,
			},
			isFederationUserSuccess: false,
			isFederationUserResult: {},
			isSignalRConnected: false,
			currentCycleId: {},
			cycleIdDetails: {},
			userSelectedCycle: {},
			isUserAdded: false,
			teamCycleDetails: [],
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




});
