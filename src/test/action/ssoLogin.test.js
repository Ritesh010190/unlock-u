import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actions from '../../action/ssoLogin';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

xdescribe('SSo Login Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('ssoLoginAction with success', () => {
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
		return store.dispatch(actions.ssoLoginAction());
	}, 3000);
});
