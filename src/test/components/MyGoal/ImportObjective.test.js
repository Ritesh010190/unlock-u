import React from 'react';
import { mount, shallow } from 'enzyme';
import { Tooltip, FormControlLabel, IconButton, Button } from '@material-ui/core';
import { ImportObjective } from '../../../components/MyGoal/ImportObjective';

jest.mock('../../../config/utils.js');

describe('<ImportObjective />', () => {
	const props = {
		isAlign: false,
		listAlignOkrResult: {},
		getPreviousCycleDetails: jest.fn().mockImplementation(() => Promise.resolve({})),
	};

	const component = mount(<ImportObjective {...props} />);

	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('renders', () => {
		expect(component.exists()).toBe(true);
		component.unmount();
	});

	it('handles click on closing drawer icon', () => {
		const mockCallBack = jest.fn();
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleDrawerClose: mockCallBack,
				})}
			/>
		);
		const button = component.find(IconButton);
		button.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
		component.unmount();
	});

	it('handles click on keys cycle button', () => {
		const mockCallBack = jest.fn();
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleChange: mockCallBack,
					goalList: [{ myGoalsDetails: [], expand: true }],
				})}
			/>
		);
		const butonWrapper = component.find('.okr-keys-cycle');
		const button = butonWrapper.find(Button);
		const className = button.prop('className');
		expect(className).toEqual('btn-blue-chip expand');
		component.unmount();
	});

	it('handles click on keys cycle button', () => {
		const mockCallBack = jest.fn();
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleChange: mockCallBack,
					goalList: [{ myGoalsDetails: [] }],
				})}
			/>
		);
		const butonWrapper = component.find('.okr-keys-cycle');
		const button = butonWrapper.find(Button);
		button.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
		component.unmount();
	});

	it('hadles modal closing with type "1"', () => {
		const type = 1;
		const mockCallBack = jest.fn();
		const event = {
			preventDefault() {},
		};
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleDrawerClose: mockCallBack,
					goalList: [{ myGoalsDetails: [] }],
				})}
			/>
		);
		const button = component.find(IconButton);
		button.simulate('click');
		component.find('AlertDialog').prop('handleCloseModal')(event, type);
		expect(component.find('AlertDialog').exists()).toBe(false);
		expect(mockCallBack).toHaveBeenCalled();
		component.unmount();
	});

	it('closes modal after hadling closing function', () => {
		const mockCallBack = jest.fn();
		const event = {
			preventDefault() {},
		};
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleDrawerClose: mockCallBack,
					goalList: [{ myGoalsDetails: [] }],
				})}
			/>
		);
		const button = component.find(IconButton);
		button.simulate('click');
		component.find('AlertDialog').prop('handleCloseModal')(event);
		expect(component.find('AlertDialog').exists()).toBe(false);
		component.unmount();
	});

	it('renders modal', () => {
		const mockCallBack = jest.fn();
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					handleDrawerClose: mockCallBack,
					goalList: [{ myGoalsDetails: [] }],
				})}
			/>
		);
		const button = component.find(IconButton);
		button.simulate('click');
		const modal = component.find('AlertDialog');
		expect(modal.exists()).toBe(true);
		component.unmount();
	});

	it('displays import okr list', () => {
		const component = shallow(<ImportObjective {...Object.assign(props, { goalList: [{ myGoalsDetails: [] }] })} />);
		const okrListWrapper = component.find('.contribute-okr-list');
		expect(okrListWrapper.exists()).toBe(true);
		component.unmount();
	});

	it('has correct tooltip title when objective is disabled', () => {
		const component = shallow(
			<ImportObjective {...Object.assign(props, { goalList: [{ myGoalsDetails: [], isObjectiveDisabled: true }] })} />
		);
		const tooltip = component.find(Tooltip);
		expect(tooltip.prop('title')).toEqual('You have already imported this Objective');
		component.unmount();
	});

	it('handles checkbox on change correctly', () => {
		const mockCallBack = jest.fn();
		const event = {
			preventDefault() {},
			target: { checked: true, value: 'test-value' },
		};
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					setGoalList: mockCallBack,
					alignToObjective: () => [],
					goalList: [{ myGoalsDetails: [], isObjectiveDisabled: true }],
				})}
			/>
		);
		const formControlLabel = component.find(FormControlLabel);
		const checkbox = shallow(formControlLabel.prop('control'));
		checkbox.simulate('change', event);
		expect(mockCallBack).toHaveBeenCalled();
		component.unmount();
	});

	it('calls callback if checkbox is not checked', () => {
		const mockCallBack = jest.fn();
		const event = {
			preventDefault() {},
			target: { checked: false, value: 'test-value' },
		};
		const component = shallow(
			<ImportObjective
				{...Object.assign(props, {
					setGoalList: mockCallBack,
					alignToObjective: () => [],
					goalList: [{ myGoalsDetails: [], isObjectiveDisabled: true }],
				})}
			/>
		);
		const formControlLabel = component.find(FormControlLabel);
		const checkbox = shallow(formControlLabel.prop('control'));
		checkbox.simulate('change', event);
		expect(mockCallBack).toHaveBeenCalled();
		component.unmount();
	});
});
