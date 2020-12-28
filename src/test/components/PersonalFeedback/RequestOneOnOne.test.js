import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import RequestOneOnOne from '../../../components/PersonalFeedback/RequestOneOnOne';

describe('<RequestOneOnOne />', () => {
	const props = {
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

	it('Render RequestOneOnOne', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<RequestOneOnOne {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
