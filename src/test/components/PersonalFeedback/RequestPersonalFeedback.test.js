import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import RequestPersonalFeedback from '../../../components/PersonalFeedback/RequestPersonalFeedback';

describe('<RequestPersonalFeedback />', () => {
	const props = {
		tabValue: 0,
		setTabValue: jest.fn(),
		askDetailsPersonalFeedback: jest.fn(),
		askPersonalFeedback: jest.fn(),
		requestAgainPersonalFeedback: jest.fn(),
		cancelRequestPersonalFeedback: jest.fn(),
		loggedInUser: {},
		currentUser: {},
		handlePersonalFeedbackClose: jest.fn(),
		handleDrawerConfirmation: jest.fn(),
		requestOneToOnePersonalFeedback: jest.fn(),
		userDetail: {},
		setFormDataUpdated: jest.fn(),
		setLoader: jest.fn(),
		loader: false,
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});

	it('Render RequestPersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<RequestPersonalFeedback {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
