import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actions from '../../action/search';
import * as actionTypes from '../../action/actionTypes';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

xdescribe('Search Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	xit('searchPending with success', () => {
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.SEARCH_PENDING }];
		store.dispatch(actions.searchPending);
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);

	xit('searchCompleted with success', () => {
		let data = [{}];
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.SEARCH_SUCCESS, payload: data }];
		store.dispatch(actions.searchCompleted(''));
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);

	it('searchFailed with success', () => {
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.SEARCH_FAILED }];
		store.dispatch(actions.searchFailed());
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);

	it('searchEmployee with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.searchEmployee());
	}, 3000);
});
