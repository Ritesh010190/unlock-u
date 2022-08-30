import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/feedback';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Feedback Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	xit('Fetch Feedback with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const expectedActions = [
			{ type: actionTypes.FETCH_FEEDBACK_PENDING },
			{ type: actionTypes.FETCH_FEEDBACK_SUCCESS, payload: { data: [] } },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(actions.fetchFeedback(`1/1562`)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	xit('should get alignment list with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.FETCH_FEEDBACK_PENDING },
			{
				type: actionTypes.FETCH_FEEDBACK_FAILED,
				error: new Error('Request failed with status code 400'),
			},
		];

		const store = mockStore({ error: '' });
		return store.dispatch(actions.fetchFeedback('null/null')).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});

	describe('Give Feedback Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		xit('Give Feedback with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: [],
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.GIVE_FEEDBACK_PENDING },
				{ type: actionTypes.GIVE_FEEDBACK_SUCCESS, payload: { data: [] } },
			];

			const store = mockStore({ data: [] });
			const formData = {
				feedbackDetailId: 0,
				raisedTypeId: 1,
				raisedForId: 1,
				feedbackRequestId: 0,
				feedbackOnTypeId: 1,
				feedbackOnId: 1234,
				sharedRemark: 'Unit Testing',
				status: 3,
			};
			return store.dispatch(actions.giveFeedback(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		xit('Give Feedback with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.GIVE_FEEDBACK_PENDING },
				{
					type: actionTypes.GIVE_FEEDBACK_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				feedbackDetailId: null,
				raisedTypeId: null,
				raisedForId: null,
				feedbackRequestId: null,
				feedbackOnTypeId: null,
				feedbackOnId: null,
				sharedRemark: null,
				status: null,
			};
			return store.dispatch(actions.giveFeedback(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('ASK Feedback Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		xit('ASK Feedback with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: [],
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.ASK_FEEDBACK_PENDING },
				{ type: actionTypes.ASK_FEEDBACK_SUCCESS, payload: { data: [] } },
			];

			const store = mockStore({ data: [] });
			const formData = {
				raisedTypeId: 1,
				raisedForId: 413,
				feedbackById: 398,
				feedbackOnTypeId: 1234,
				feedbackOnId: 1234,
				requestRemark: 'Unit Testing',
			};
			return store.dispatch(actions.askFeedback(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		xit('ASK Feedback with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.ASK_FEEDBACK_PENDING },
				{
					type: actionTypes.ASK_FEEDBACK_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				raisedTypeId: null,
				raisedForId: null,
				feedbackById: null,
				feedbackOnTypeId: null,
				feedbackOnId: null,
				requestRemark: null,
			};
			return store.dispatch(actions.askFeedback(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Request OneToOne Feedback Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		xit('Request OneToOne Feedback with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: [],
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.FEEDBACK_1_TO_1_PENDING },
				{ type: actionTypes.FEEDBACK_1_TO_1_SUCCESS, payload: { data: [] } },
			];

			const store = mockStore({ data: [] });
			const formData = {
				requestId: 1234,
				requestType: 1,
				requestedTo: 413,
				requestedFrom: 398,
				onetoOneRemark: 'Unit Testing',
			};
			return store.dispatch(actions.requestOneToOneFeedback(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		xit('Request OneToOne Feedback with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.FEEDBACK_1_TO_1_PENDING },
				{
					type: actionTypes.FEEDBACK_1_TO_1_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				requestId: null,
				requestType: null,
				requestedTo: null,
				requestedFrom: null,
				onetoOneRemark: 'Unit Testing',
			};
			return store.dispatch(actions.requestOneToOneFeedback(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Comment Feedback Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		xit('Comment Feedback with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: [],
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.COMMENT_FEEDBACK_PENDING },
				{ type: actionTypes.COMMENT_FEEDBACK_SUCCESS, payload: { data: [] } },
			];

			const store = mockStore({ data: [] });
			const formData = {
				comments: 'Unit Testing',
				feedbackDetailId: 1234,
				parentCommentId: 0,
			};
			return store.dispatch(actions.commentFeedback(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		xit('Comment Feedback with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.COMMENT_FEEDBACK_PENDING },
				{
					type: actionTypes.COMMENT_FEEDBACK_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				comments: null,
				feedbackDetailId: null,
				parentCommentId: null,
			};
			return store.dispatch(actions.commentFeedback(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	xit('redirectToFeedback with success', () => {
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
		return store.dispatch(actions.redirectToFeedback());
	}, 3000);
});
