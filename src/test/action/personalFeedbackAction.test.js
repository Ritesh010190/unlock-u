import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actions from '../../action/personalFeedback';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Personal Feedback List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('requestOneToOnePersonalFeedback with success', () => {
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
		return store.dispatch(actions.requestOneToOnePersonalFeedback());
	}, 3000);

	it('askPersonalFeedback with success', () => {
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
		return store.dispatch(actions.askPersonalFeedback());
	}, 3000);

	it('askDetailsPersonalFeedback with success', () => {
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
		return store.dispatch(actions.askDetailsPersonalFeedback());
	}, 3000);
});
