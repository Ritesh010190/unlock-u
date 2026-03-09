import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { DialogActions, TextField, ListItem } from '@material-ui/core';
import { ReplyPersonalFeedback } from '../../../components/PersonalFeedback/ReplyPersonalFeedback';

describe('<ReplyPersonalFeedback />', () => {
	const myMock = jest.fn();
	const props = {
		expandGivenFeedbackDetails: myMock,
		data: {
			employeeId: 111,
			criteriaTypeId: 1, // 1 for Praise,
			feedbackDetailId: 12,
			imagePath: './test-image.png',
			firstName: 'Test',
			lastName: 'User',
			date: new Date(),
			criteriaName: 'Praise',
			feedbackCriteriaName: 'Praise',
			sharedRemark: 'Test',
			feedbackComments: [
				{
					commentId: 1001,
					imagePath: './test-image.png',
					firstName: 'Test',
					lastName: 'User',
					createdOn: new Date(),
					comment: 'Thanks...',
				},
			],
			criteriaFeedbackMappingResponses: [
				{
					criteriaName: 'Test',
					criteriaMasterId: 102,
					score: 4,
				},
			],
		},
		formData: {
			criteriaFeedbackMappingRequests: [
				{
					criteriaMasterId: 102,
				},
			],
		},
		onChangePraiseRating: jest.fn(),
		onChangeGrowthOpportunityRating: jest.fn(),
		commentFeedback: jest.fn(),
		fetchGiveFeedback: jest.fn(),
		userDetail: {
			employeeId: 123,
			imagePath: './test-image.png',
			firstName: 'Test',
			lastName: 'User',
		},
		setFormDataUpdated: jest.fn(),
		setLoader: jest.fn(),
		loader: false,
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
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});
	afterEach(() => {});
	it('should render ReplyPersonalFeedback for Praise', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<ReplyPersonalFeedback {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		const listItem = wrapper.find(ListItem);
		listItem.at(0).simulate('click');
		expect(myMock).toHaveBeenCalledTimes(1);
		wrapper.unmount();
	});
	it('should render ReplyPersonalFeedback for Growth', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<ReplyPersonalFeedback
					{...props}
					userDetail={{
						employeeId: 1233,
						imagePath: null,
						firstName: 'Test',
						lastName: 'User',
					}}
					data={{
						employeeId: 1111,
						criteriaTypeId: 2, // 1 for Praise,
						feedbackDetailId: 121,
						imagePath: null,
						firstName: 'Test',
						lastName: 'User',
						date: new Date(),
						criteriaName: 'Growth Opportunity',
						feedbackCriteriaName: 'Growth Opportunity',
						sharedRemark: 'Test',
						feedbackComments: [
							{
								commentId: 10011,
								imagePath: null,
								firstName: 'Test',
								lastName: 'User',
								createdOn: new Date(),
								comment: 'Thanks...',
							},
						],
						criteriaFeedbackMappingResponses: [
							{
								criteriaName: 'Test',
								criteriaMasterId: 101,
								score: 4,
							},
						],
					}}
					formData={{
						criteriaFeedbackMappingRequests: [
							{
								criteriaMasterId: 101,
							},
						],
					}}
				/>
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	it('should render ReplyPersonalFeedback for no feedback comments ', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<ReplyPersonalFeedback
					{...props}
					data={{
						employeeId: 1111,
						criteriaTypeId: 1, // 1 for Praise,
						feedbackDetailId: 121,
						imagePath: null,
						firstName: 'Test',
						lastName: 'User',
						date: new Date(),
						criteriaName: '',
						feedbackCriteriaName: 'Growth Opportunity',
						sharedRemark: 'Test',
						feedbackComments: [],
						criteriaFeedbackMappingResponses: [],
					}}
				/>
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
	describe('Reply & Request 1:1 Component', () => {
		it('should render requestOneOnOne Component with Current User with Yes, API call with no data', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const requestOneOnOne = wrapper.find('.btn4');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
		});
		it('should render requestOneOnOne Component with Current User with Yes, API call with data', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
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

			const requestOneOnOne = wrapper.find('.btn4');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
		});
		it('should render requestOneOnOne Component with Current User with Yes, API call with reject', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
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

			const requestOneOnOne = wrapper.find('.btn4');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const dialogActions = wrapper.find(DialogActions);
			expect(dialogActions.exists()).toBe(true);
			dialogActions.find('.submitBtn').at(0).simulate('click');
			expect(dialogActions.find('.submitBtn').exists()).toBe(true);

			wrapper.unmount();
		});
		it('should call reply for Personal Feedback', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
						userDetail={{
							employeeId: 123,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const requestOneOnOne = wrapper.find('.test-reply-comp');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			wrapper.unmount();
		});
		it('should call reply for Personal Feedback type message onChange cancel reply', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const requestOneOnOne = wrapper.find('.test-reply-comp');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const textField = wrapper.find(TextField);
			textField.props().onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});

			wrapper.update();

			const cancelButton = wrapper.find('.btn-link');
			cancelButton
				.at(0)
				.props()
				.onClick({
					target: {
						value: 'Hey',
					},
					preventDefault: () => {},
					stopPropagation: () => {},
				});

			wrapper.unmount();
		});
		it('should call reply for Personal Feedback type message onChange Send reply with success status 200', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
						commentFeedback={() => {
							return new Promise((resolve) => {
								resolve({
									status: 200,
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

			const requestOneOnOne = wrapper.find('.test-reply-comp');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const textField = wrapper.find(TextField);
			textField.props().onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});

			wrapper.update();

			const cancelButton = wrapper.find('.btn-primary');
			cancelButton
				.at(0)
				.props()
				.onClick({
					preventDefault: () => {},
					stopPropagation: () => {},
				});

			wrapper.unmount();
		});
		it('should call reply for Personal Feedback type message onChange Send reply with Error message', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
						commentFeedback={() => {
							return new Promise((resolve) => {
								resolve({
									data: {
										messageList: {
											requestedTo: 'requestedTo should not 0',
										},
									},
								});
							});
						}}
					/>
				</SnackbarProvider>
			);
			expect(wrapper.exists()).toBe(true);

			const requestOneOnOne = wrapper.find('.test-reply-comp');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const textField = wrapper.find(TextField);
			textField.props().onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});

			wrapper.update();

			const cancelButton = wrapper.find('.btn-primary');
			cancelButton
				.at(0)
				.props()
				.onClick({
					preventDefault: () => {},
					stopPropagation: () => {},
				});

			wrapper.unmount();
		});
		it('should call reply for Personal Feedback type message onChange Send reply with reject', () => {
			const wrapper = mount(
				<SnackbarProvider>
					<ReplyPersonalFeedback
						{...props}
						data={{
							employeeId: 1111,
							criteriaTypeId: 1, // 1 for Praise,
							feedbackDetailId: 121,
							imagePath: null,
							firstName: 'Test',
							lastName: 'User',
							date: new Date(),
							criteriaName: '',
							feedbackCriteriaName: 'Growth Opportunity',
							sharedRemark: 'Test',
							feedbackComments: [],
							criteriaFeedbackMappingResponses: [],
						}}
						commentFeedback={() => {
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

			const requestOneOnOne = wrapper.find('.test-reply-comp');
			requestOneOnOne.at(0).simulate('click');
			expect(requestOneOnOne.exists()).toBe(true);

			wrapper.update();

			const textField = wrapper.find(TextField);
			textField.props().onChange({
				target: {
					value: 'Hey',
				},
				preventDefault: () => {},
				stopPropagation: () => {},
			});

			wrapper.update();

			const cancelButton = wrapper.find('.btn-primary');
			cancelButton
				.at(0)
				.props()
				.onClick({
					preventDefault: () => {},
					stopPropagation: () => {},
				});

			wrapper.unmount();
		});
	});
});
