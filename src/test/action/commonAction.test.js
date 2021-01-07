import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/common';

describe('common actions', () => {
	it('should show loader', () => {
		expect(actions.showLoader(true)).toEqual({
			type: actionTypes.SHOW_LOADER,
			payload: true,
		});
	});

	it('should hide loader', () => {
		expect(actions.showLoader(false)).toEqual({
			type: actionTypes.SHOW_LOADER,
			payload: false,
		});
	});

	it('should update route', () => {
		expect(actions.updateRoute('/unloack-me')).toEqual({
			type: actionTypes.UPDATE_ROUTE,
			payload: '/unloack-me',
		});
	});

	it('should update Prev Route', () => {
		expect(actions.updatePrevRoute('/unlo/*  */ck-me')).toEqual({
			type: actionTypes.UPDATE_PREV_ROUTE,
			payload: '/unlock-me',
		});
	});

	it('should update Page', () => {
		expect(actions.updatePage(1)).toEqual({
			type: actionTypes.UPDATE_PAGE,
			payload: 1,
		});
	});

	// it('should get Cycle details', () => {
	// 	expect(actions.getCycleDetails({})).toEqual({});
	// });

	// it('should get Organization Objective', () => {
	// 	expect(actions.getOrganizationObjective({})).toEqual({});
	// });
});
