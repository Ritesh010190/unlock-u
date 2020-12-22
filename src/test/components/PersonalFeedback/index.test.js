import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import PersonalFeedbackMenu from '../../../components/PersonalFeedback';
import { Button } from '@material-ui/core';

document.createRange = () => ({
	setStart: () => {},
	setEnd: () => {},
	commonAncestorContainer: {
		nodeName: 'BODY',
		ownerDocument: document,
	},
});

describe('<PersonalFeedbackMenu />', () => {
	const props = {
		loggedInUser: {},
		feedbackRedirection: true,
		showViewFeedback: {},
		resetPFData: {},
		userDetail: {},
		requestOneToOnePersonalFeedback: jest.fn(),
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});

	it('Render PersonalFeedbackMenu with redirection', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackMenu {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render PersonalFeedbackMenu without redirection', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);

		const button = wrapper.find(Button);
		button.find('button').simulate('click');
		expect(button.exists()).toBe(true);
		wrapper.unmount();
	});
});
