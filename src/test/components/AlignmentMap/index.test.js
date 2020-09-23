import React from 'react';
import { mount, shallow } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import Index from '../../../components/AlignmentMap';
import { getOkrStatusList, updateStatus } from '../../../action/myGoal';
import { resetAlignment, getAlignmentList } from '../../../action/alignment';

jest.mock('react-router-dom', () => ({
	useHistory: jest.fn().mockReturnValue({
		pathname: '/',
		search: '',
		hash: '',
		state: null,
		key: '',
		location: {},
	}),
}));

describe('AlignmentMap index file', () => {
	const props = {
		getOkrStatusList,
		resetAlignment,
		updateStatus,
		getAlignmentList,
		giveFeedbackStatus: '',
	};

	beforeEach(() => {
		localStorage.setItem('currentUser', JSON.stringify({ employeId: 1222 }));
		localStorage.setItem('cycleId', JSON.stringify(33));
	});

	afterEach(() => {
		localStorage.removeItem('currentUser');
		localStorage.removeItem('cycleId');
	});

	it('renders mount and unmount', () => {
		const component = mount(
			<SnackbarProvider>
				<Index {...props} />
			</SnackbarProvider>
		);
		expect(component.exists()).toBe(true);

		component.unmount();
	});

	it('status success', () => {
		localStorage.setItem('currentUser', null);
		const component = mount(
			<SnackbarProvider>
				<Index
					{...Object.assign(props, {
						feedbackOneOnOneStatus: 'success',
						commentFeedbackStatus: 'success',
						addGoalsStatus: 'success',
						askFeedbackStatus: 'success',
						giveFeedbackStatus: 'success',
					})}
				/>
			</SnackbarProvider>
		);
		expect(component.exists()).toBe(true);
		component.unmount();
	});

	it('status error', () => {
		localStorage.setItem('cycleId', null);
		const component = mount(
			<SnackbarProvider>
				<Index
					{...Object.assign(props, {
						feedbackOneOnOneStatus: 'error',
						commentFeedbackStatus: 'error',
						addGoalsStatus: 'error',
						askFeedbackStatus: 'error',
						giveFeedbackStatus: 'error',
					})}
				/>
			</SnackbarProvider>
		);
		expect(component.exists()).toBe(true);
		component.unmount();
	});

	it('call reset okr function after onmounting component', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<SnackbarProvider>
				<Index {...Object.assign(props, { giveFeedbackStatus: '', resetOkr: mockCallBack, resetFeedback: () => {} })} />
			</SnackbarProvider>
		);
		component.unmount();
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('call update status function after onmounting component', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<SnackbarProvider>
				<Index
					{...Object.assign(props, { giveFeedbackStatus: '', updateStatus: mockCallBack, resetFeedback: () => {} })}
				/>
			</SnackbarProvider>
		);
		component.unmount();
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('renders goal head', () => {
		const component = mount(
			<SnackbarProvider>
				<Index {...Object.assign(props, { alignStatus: 'success' })} />
			</SnackbarProvider>
		);
		const goalHead = component.find('MyGoalHead');
		expect(goalHead.exists()).toBe(true);
		component.unmount();
	});
});
