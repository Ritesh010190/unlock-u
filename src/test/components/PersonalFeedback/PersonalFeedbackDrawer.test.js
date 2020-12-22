import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import PersonalFeedbackDrawer from '../../../components/PersonalFeedback/PersonalFeedbackDrawer';

describe('<PersonalFeedbackDrawer />', () => {
	const props = {
		type: 'givePersonalFeedback',
		openDrawer: jest.fn(),
		loggedInUser: false,
		currentUser: {},
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});

	it('Render PersonalFeedbackDrawer for viewPersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackDrawer {...props} type={'viewPersonalFeedback'} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render PersonalFeedbackDrawer for askPersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackDrawer {...props} type={'askPersonalFeedback'} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render PersonalFeedbackDrawer for givePersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackDrawer {...props} type={'givePersonalFeedback'} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render PersonalFeedbackDrawer for requestOneOnOne', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackDrawer {...props} type={'requestOneOnOne'} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
