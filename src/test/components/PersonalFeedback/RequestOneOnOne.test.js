import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { TextField } from '@material-ui/core';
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

	it('should render RequestOneOnOne', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<RequestOneOnOne {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);

		wrapper.unmount();
	});
	it('should render RequestOneOnOne and click on cancel button to cancel request', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<RequestOneOnOne
					{...props}
					checkAlignStatus={() => {
						return new Promise((resolve) => {
							resolve({
								status: 200,
								data: {
									entity: false,
									entityList: null,
									messageList: {
										GoalType: 'There is no Goal Objective.',
									},
									messageType: null,
									isSuccess: true,
									status: 200,
								},
							});
						});
					}}
				/>
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);

		const assignContributor = wrapper.find('AssignContributor');
		assignContributor.props().onSelectedUser([{ employeeId: 10101 }]);
		wrapper.update();

		const textField = wrapper.find(TextField);
		textField
			.at(0)
			.props()
			.onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});
		const cancelBtn = wrapper.find('.cancel-btn');
		cancelBtn.at(0).simulate('click');
		wrapper.unmount();
	});
	it('should render RequestOneOnOne and click on submit to send request', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<RequestOneOnOne
					{...props}
					checkAlignStatus={() => {
						return new Promise((resolve) => {
							resolve({
								status: 200,
								data: {
									entity: false,
									entityList: null,
									messageList: {
										GoalType: 'There is no Goal Objective.',
									},
									messageType: null,
									isSuccess: true,
									status: 200,
								},
							});
						});
					}}
				/>
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);

		const assignContributor3 = wrapper.find('AssignContributor');
		assignContributor3.props().onSelectedUser([]);
		wrapper.update();
		const assignContributor = wrapper.find('AssignContributor');
		assignContributor.props().onSelectedUser([{ employeeId: 10101 }]);
		wrapper.update();
		const assignContributor2 = wrapper.find('AssignContributor');
		assignContributor2.props().onSelectedUser([{ employeeId: 10110 }]);
		wrapper.update();

		const removeUser = wrapper.find('AssignContributor');
		removeUser.props().removeUser(10110);

		const textField = wrapper.find(TextField);
		textField
			.at(0)
			.props()
			.onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});
		const submitBtn = wrapper.find('.submitBtn');
		submitBtn
			.at(0)
			.props()
			.onClick({ preventDefault: () => {}, stopPropagation: () => {} });
		wrapper.unmount();
	});
});
