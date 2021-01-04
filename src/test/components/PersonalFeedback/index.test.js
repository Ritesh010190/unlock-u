import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import PersonalFeedbackMenu from '../../../components/PersonalFeedback';
import { Button, MenuList, MenuItem, ListItemText, DialogActions } from '@material-ui/core';
// import moxios from 'moxios';
// import axios from 'axios';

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
		resetPFData: jest.fn(),
		userDetail: {},
		requestOneToOnePersonalFeedback: () => {
			return new Promise((resolve) => {
				resolve({
					data: {
						messageList: {
							requestedTo: 'requestedTo should not 0',
						},
					},
				});
			});
		},
		showPersonalFeedback: 'view',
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
	it('Render PersonalFeedbackMenu with redirection', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackMenu {...props} showPersonalFeedback={'view'} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('Render PersonalFeedbackMenu with redirection', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackMenu {...props} showPersonalFeedback={'give'} />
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
	it('Render PersonalFeedbackMenu wItem click', () => {
		localStorage.setItem('currentUser', '{ "employeeId": 111 }');
		const wrapper = mount(
			<SnackbarProvider>
				<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
		localStorage.removeItem('currentUser');
	});
	describe('Renders all component on Menu Click', () => {
		it('should render default drawer component', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuList = wrapper.find(MenuList);
			menuList.props().openDrawer({}, 'MenuListClick');
			expect(menuList.exists()).toBe(true);

			wrapper.unmount();
		});
		it('should render viewPersonalFeedback Component', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(0).simulate('click');
			expect(menuItem.at(0).find(ListItemText).props().primary).toBe('View Feedback');

			wrapper.unmount();
		});
		it('should render askPersonalFeedback Component', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(1).simulate('click');
			expect(menuItem.at(1).find(ListItemText).props().primary).toBe('Request Feedback');

			wrapper.unmount();
		});
		it('should render givePersonalFeedback Component', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(2).simulate('click');
			expect(menuItem.at(2).find(ListItemText).props().primary).toBe('Give Feedback');

			wrapper.unmount();
		});
		it('should render requestOneOnOne Component', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(3).simulate('click');
			expect(menuItem.at(3).find(ListItemText).props().primary).toBe('Request 1:1');

			wrapper.unmount();
		});
		it('should render requestOneOnOne Component with Current User with No', () => {
			localStorage.setItem('currentUser', '{ "employeeId": 111 }');
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(3).simulate('click');
			expect(menuItem.at(3).find(ListItemText).props().primary).toBe('Request 1:1');

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.cancel-btn').at(0).simulate('click');
			expect(dialogActions.find('.cancel-btn').exists()).toBe(true);

			wrapper.unmount();
			localStorage.removeItem('currentUser');
		});
		it('should render requestOneOnOne Component with Current User with Yes, API call with no data', () => {
			localStorage.setItem('currentUser', '{ "employeeId": 111 }');
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu {...props} feedbackRedirection={false} userDetail={{ employeeId: 10001 }} />
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(3).simulate('click');
			expect(menuItem.at(3).find(ListItemText).props().primary).toBe('Request 1:1');

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
			localStorage.removeItem('currentUser');
		});
		it('should render requestOneOnOne Component with Current User with Yes, API call with data', () => {
			localStorage.setItem('currentUser', '{ "employeeId": 111 }');
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu
						{...props}
						feedbackRedirection={false}
						userDetail={{ employeeId: 10001 }}
						requestOneToOnePersonalFeedback={() => {
							return new Promise((resolve) => {
								resolve({
									data: {
										status: 200,
									},
								});
							});
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(3).simulate('click');
			expect(menuItem.at(3).find(ListItemText).props().primary).toBe('Request 1:1');

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
			localStorage.removeItem('currentUser');
		});
		it('should render requestOneOnOne Component with Current User with Yes, API call with reject', () => {
			localStorage.setItem('currentUser', '{ "employeeId": 111 }');
			const wrapper = mount(
				<SnackbarProvider>
					<PersonalFeedbackMenu
						{...props}
						feedbackRedirection={false}
						userDetail={{ employeeId: 10001 }}
						requestOneToOnePersonalFeedback={() => {
							return new Promise((resolve, reject) => {
								reject({
									data: null,
								});
							});
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const button = wrapper.find(Button);
			button.find('button').simulate('click');
			expect(button.exists()).toBe(true);

			wrapper.update();

			const menuItem = wrapper.find(MenuItem);
			expect(menuItem.exists()).toBe(true);

			menuItem.at(3).simulate('click');
			expect(menuItem.at(3).find(ListItemText).props().primary).toBe('Request 1:1');

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
			localStorage.removeItem('currentUser');
		});
	});
});
