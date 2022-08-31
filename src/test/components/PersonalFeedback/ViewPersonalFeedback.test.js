import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import ViewPersonalFeedback from '../../../components/PersonalFeedback/ViewPersonalFeedback';

describe('<ViewPersonalFeedback />', () => {
	const props = {
		viewPersonalFeedback: jest.fn(),
		currentUser: {},
		userDetail: {},
		setFormDataUpdated: jest.fn(),
		setLoader: jest.fn(),
		loader: false,
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});

	it('Render ViewPersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<ViewPersonalFeedback {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
