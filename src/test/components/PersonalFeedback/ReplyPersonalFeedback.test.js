import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { ReplyPersonalFeedback } from '../../../components/PersonalFeedback/ReplyPersonalFeedback';

describe('<ReplyPersonalFeedback />', () => {
	const props = {
		expandGivenFeedbackDetails: jest.fn(),
		data: {},
		formData: {},
		onChangePraiseRating: jest.fn(),
		onChangeGrowthOpportunityRating: jest.fn(),
		commentFeedback: jest.fn(),
		fetchGiveFeedback: jest.fn(),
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

	it('Render ReplyPersonalFeedback', () => {
		const wrapper = mount(
			<SnackbarProvider>
				<ReplyPersonalFeedback {...props} />
			</SnackbarProvider>
		);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
