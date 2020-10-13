import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as action from '../../action/myGoal';
import { formatDate } from '../../config/utils';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Get OKR List', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('should fetch getObjectiveList with success', () => {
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
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_OKR_PENDING },
			{ type: actionTypes.FETCH_OKR_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(action.getObjectiveList(`empId=398&cycle=33&year=2020`)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('should fetch getObjectiveList with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_OKR_PENDING },
			{
				type: actionTypes.FETCH_OKR_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(action.getObjectiveList(`empId=398&cycle=33&year=null`)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});

	describe('Get OKR DEtails', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch getDashboardDetail with success', () => {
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
				{ type: actionTypes.SHOW_LOADER, payload: true },
				{ type: actionTypes.FETCH_OKR_PENDING },
				{ type: actionTypes.FETCH_OKR_SUCCESS, payload: { data: [] } },
				{ type: actionTypes.SHOW_LOADER, payload: false },
			];
	
			const store = mockStore({ data: [] });
			return store.dispatch(action.getDashboardDetail(`empId=398&cycle=33&year=2020`)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch getDashboardDetail with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.SHOW_LOADER, payload: true },
				{ type: actionTypes.FETCH_OKR_PENDING },
				{
					type: actionTypes.FETCH_OKR_FAILED,
					error: new Error('Request failed with status code 400'),
				},
				{ type: actionTypes.SHOW_LOADER, payload: false },
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.getDashboardDetail(`empId=398&cycle=33&year=null`)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Get Employee View Goals', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch getEmployeeViewGoals with success', () => {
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
				{ type: actionTypes.SHOW_LOADER, payload: true },
				{ type: actionTypes.FETCH_OKR_PENDING },
				{ type: actionTypes.FETCH_OKR_SUCCESS, payload: { data: [] } },
				{ type: actionTypes.SHOW_LOADER, payload: false },
			];
	
			const store = mockStore({ data: [] });
			return store.dispatch(action.getEmployeeViewGoals(`empId=398&cycle=33&year=2020`)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch getEmployeeViewGoals with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.SHOW_LOADER, payload: true },
				{ type: actionTypes.FETCH_OKR_PENDING },
				{
					type: actionTypes.FETCH_OKR_FAILED,
					error: new Error('Request failed with status code 400'),
				},
				{ type: actionTypes.SHOW_LOADER, payload: false },
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.getEmployeeViewGoals(`empId=398&cycle=33&year=null`)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Get Align Objective', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch getAlignObjective with success', () => {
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
				{ type: actionTypes.FETCH_ALIGN_OKR_PENDING },
				{ type: actionTypes.FETCH_ALIGN_OKR_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			return store.dispatch(action.getAlignObjective(`empId=398&cycle=33&year=2020`)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch getAlignObjective with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.FETCH_ALIGN_OKR_PENDING },
				{
					type: actionTypes.FETCH_ALIGN_OKR_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.getAlignObjective(`empId=398&cycle=33&year=null`)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Add My Goals', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch addMyGoals with success', () => {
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
				{ type: actionTypes.ADD_GOALS_PENDING },
				{ type: actionTypes.ADD_GOALS_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			const formData = {
				year: 2020,
				objectiveId: 0,
				goalObjectiveId: 0,
				employeeId: 398,
				isPrivate: false,
				objectiveName: '',
				objectiveDescription: '',
				objectiveCycleId: 33,
				startDate: formatDate(new Date()),
				endDate: formatDate(new Date()),
				importedType: 0,
				importedId: 0,
				contributors: [],
				myGoalsDetails: [],
				selectedUser: [],
			}
			return store.dispatch(action.addMyGoals(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch addMyGoals with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.ADD_GOALS_PENDING },
				{
					type: actionTypes.ADD_GOALS_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			const formData = {
				
			}
			return store.dispatch(action.addMyGoals(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Align My Goals', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch alignMyGoals with success', () => {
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
				{ type: actionTypes.ALIGN_GOALS_PENDING },
				{ type: actionTypes.ALIGN_GOALS_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			return store.dispatch(action.alignMyGoals([])).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch alignMyGoals with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.ALIGN_GOALS_PENDING },
				{
					type: actionTypes.ALIGN_GOALS_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.alignMyGoals([])).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Edit My Goals', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch editMyGoals with success', () => {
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
				{ type: actionTypes.EDIT_GOALS_PENDING },
				{ type: actionTypes.EDIT_GOALS_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			const formData = [{
				year: 2020,
				objectiveId: 0,
				goalObjectiveId: 0,
				employeeId: 398,
				isPrivate: false,
				objectiveName: '',
				objectiveDescription: '',
				objectiveCycleId: 33,
				startDate: formatDate(new Date()),
				endDate: formatDate(new Date()),
				importedType: 0,
				importedId: 0,
				contributors: [],
				myGoalsDetails: [],
				selectedUser: [],
			}];
			return store.dispatch(action.editMyGoals(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch editMyGoals with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.EDIT_GOALS_PENDING },
				{
					type: actionTypes.EDIT_GOALS_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.editMyGoals([])).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Update Kr Progress', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch updateKrProgress with success', () => {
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
				{ type: actionTypes.UPDATE_KR_PROGRESS_PENDING },
				{ type: actionTypes.UPDATE_KR_PROGRESS_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			const formData = {
				goalObjectiveId: 1234,
				goalObjectiveScore: 20,
				goalObjectiveProgress: 1234,
				goalKeyId: 1234,
				goalKeyScore: 20,
				goalKeyProgress: 1234,
			};
			return store.dispatch(action.updateKrProgress(formData)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch updateKrProgress with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.UPDATE_KR_PROGRESS_PENDING },
				{
					type: actionTypes.UPDATE_KR_PROGRESS_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			const formData = {
				goalObjectiveId: null,
				goalObjectiveScore: null,
				goalObjectiveProgress: null,
				goalKeyId: null,
				goalKeyScore: null,
				goalKeyProgress: null,
			};
			return store.dispatch(action.updateKrProgress(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Get Okr Status List', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		it('should fetch getOkrStatusList with success', () => {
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
				{ type: actionTypes.FETCH_OKR_STATUS_PENDING },
				{ type: actionTypes.FETCH_OKR_STATUS_SUCCESS, payload: { data: [] } },
			];
	
			const store = mockStore({ data: [] });
			return store.dispatch(action.getOkrStatusList(`organisationId=24`)).then((resp) => {
				// return of async actions
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);
	
		it('should fetch getOkrStatusList with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.FETCH_OKR_STATUS_PENDING },
				{
					type: actionTypes.FETCH_OKR_STATUS_FAILED,
					error: new Error('Request failed with status code 400'),
				},
			];
	
			const store = mockStore({ error: '' });
			return store.dispatch(action.getOkrStatusList(`organisationId=null`)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});
});
