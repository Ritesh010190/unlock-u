import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import GivePersonalFeedback from '../../../components/PersonalFeedback/GivePersonalFeedback';

describe('<GivePersonalFeedback />', () => {
	const props = {
		tabValue: 0,
		setTabValue: jest.fn(),
		userDetail: {},
		handleDrawerConfirmation: jest.fn(),
		setFormDataUpdated: jest.fn(),
		setLoader: jest.fn(),
		loader: false,
		giveDetailsPersonalFeedback: jest.fn(),
		giveUpdatePersonalFeedback: jest.fn(),
		getCriteriaMaster: jest.fn(),
		loggedInUser: false,
		currentUser: {},
		handlePersonalFeedbackClose: jest.fn(),
		feedbackData: null,
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});

	it('Render GivePersonalFeedback with Give Personal Feedback Tab', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<GivePersonalFeedback {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render GivePersonalFeedback with Given Personal Feedback Tab', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<GivePersonalFeedback {...props} tabValue={1} loggedInUser={true} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('should render GivePersonalFeedback Component with Current User', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<GivePersonalFeedback
					{...props}
					tabValue={1}
					loggedInUser={true}
					currentUser={{
						employeeId: 111,
					}}
				/>
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);

		wrapper.unmount();
	});
	it('should render GivePersonalFeedback Component with FeedbackData', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<GivePersonalFeedback
					{...props}
					tabValue={1}
					loggedInUser={true}
					feedbackData={{
						feedbackById: 123,
						feedbackRequestId: 12345,
						feedbackDetailId: 145,
					}}
					currentUser={{
						employeeId: 111,
					}}
				/>
			</SnackbarProvider>
		);

		expect(wrapper.exists()).toBe(true);

		wrapper.update();

		wrapper.unmount();
	});
});
