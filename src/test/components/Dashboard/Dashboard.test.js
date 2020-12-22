import React from 'react';
import { mount } from 'enzyme';
import Dashboard from '../../../components/Dashboard';

describe('Dashboard index file', () => {
	const props = {
		listOkrStatusResult: {},
		updateCheckedOption: jest.fn(),
		clearDashboardFilter: false,
		setClearDashboardFilter: jest.fn(),
		listOkrResult: [],
		filterMyGoalsHandler: jest.fn(),
		resetOkr: jest.fn(),
		updateRoute: jest.fn(),
		onSliceClick: jest.fn(),
		filterCleared: false,
		isParentClicked: false,
	};
	const component = mount(<Dashboard {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders okr results', () => {
		const component = mount(<Dashboard {...Object.assign(props, { listOkrResult: {} })} />);
		const okrResult = component.find('.okr-progress-area');
		expect(okrResult.exists()).toBe(true);
	});

	it('renders okr results pie chart circle', () => {
		const avgScore = 5;
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore, 1: [{ objectiveCount: 1 }] },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1 }] },
				})}
			/>
		);
		const pieChart = component.find('.donut-chart-dashboard');
		expect(pieChart.find('text').first().text()).toBe(`${avgScore}%`);
	});

	it('set charts data correctly with data', () => {
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore: 1, 1: [{ objectiveCount: 1 }], okrCount: 1 },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1 }] },
				})}
			/>
		);
		const progressTitle = component.find('.home-title');
		expect(progressTitle.exists()).toBe(true);
	});

	it('renders filter progress card with non-selected card', () => {
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore: 1, 1: [{ objectiveCount: 0 }], okrCount: 1 },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1 }] },
				})}
			/>
		);
		const progressFilter = component.find('.okr-progress-filter');
		const progressCard = progressFilter.find('.progress-card');
		expect(progressCard.exists()).toBe(true);
	});

	it('renders clear filter button after clicking on progress card', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore: 1, 1: [{ objectiveCount: 0 }], okrCount: 1 },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1, id: 1 }] },
					filterMyGoalsHandler: mockCallBack,
				})}
			/>
		);
		const progressFilter = component.find('.okr-progress-filter');
		const progressCard = progressFilter.find('.progress-card');
		progressCard.simulate('click');
		const clearFilterButton = component.find('.clear-filter-btn');
		expect(clearFilterButton.exists()).toBe(false);
	});

	it('handles click on clear filter button', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore: 1, 1: [{ objectiveCount: 0 }], okrCount: 1 },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1, id: 1 }] },
					filterMyGoalsHandler: mockCallBack,
				})}
			/>
		);
		const progressFilter = component.find('.okr-progress-filter');
		const progressCard = progressFilter.find('.progress-card');
		progressCard.simulate('click');
		expect(mockCallBack).toHaveBeenCalledTimes(1);
	});

	it('handles click on progress card', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<Dashboard
				{...Object.assign(props, {
					listOkrResult: { avgScore: 1, 1: [{ objectiveCount: 0 }], okrCount: 1 },
					listOkrStatusResult: { okrStatusDetails: [{ code: 1 }] },
					filterMyGoalsHandler: mockCallBack,
				})}
			/>
		);
		const progressFilter = component.find('.okr-progress-filter');
		const progressCard = progressFilter.find('.progress-card');
		progressCard.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});
});
