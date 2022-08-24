import React from 'react';
import { createBrowserHistory } from 'history';
import { mount, shallow } from 'enzyme';
import App from '../../src/App';
import { Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import { SnackbarProvider } from 'notistack';
const signalR = require('@microsoft/signalr');
const customHistory = createBrowserHistory(); //This maintains custom history

describe('App Js file', () => {
	const props = {
		location: {
			pathname: '/unlock-me',
			search: '',
		},
		userSelectedCycle: {
			label: '',
		},
	};
	const mockStore = configureMockStore([thunk]);
	let store;

	beforeEach(() => {
		jest.clearAllMocks();
		store = mockStore({
			commonReducer: {},
			searchReducer: {},
			notificationReducer: {},
			signReducer: {},
			forgotPasswordReducer: {},
			resetPasswordReducer: {},
			okrReducer: {},
			feedbackReducer: {},
			organizationReducer: {},
			rolesReducer: {},
			usersReducer: {},
			alignReducer: {},
			ssoLoginReducer: {},
			onboardingReducer: {},
			reportsReducer: {},
			cfrReducer: {},
			signalRReducer: {},
		});
		localStorage.setItem('otherCycleObjective', JSON.stringify({ key: '' }));
		localStorage.setItem('cycleDetail', JSON.stringify({ key: '' }));
		process.env.REACT_APP_SIGNALR_CONNECTION = 'sampleurl.com';
	});

	describe('<App />', () => {
		it('should render App component', () => {
			const wrapper = mount(
				<Provider store={store}>
					<SnackbarProvider>
						<Router history={customHistory}>
							<App {...props} />
						</Router>
					</SnackbarProvider>
				</Provider>
			);
			expect(wrapper.exists()).toBe(true);
		});
	});
});
