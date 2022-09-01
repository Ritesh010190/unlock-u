import React from 'react';
import { mount, shallow } from 'enzyme';
import Node from '../../../components/AlignmentMap/Node';
import { Tooltip, Button, CardActions } from '@material-ui/core';

describe.skip('<Node />', () => {
	const props = {
		nodeData: { goalObjectiveId: 1 },
		alignResult: {},
		resetFeedback: () => {},
		handleDeleteObjective: () => {},
		openAddKeyResult: () => {},
		handleChange: () => {},
		checked: { id: 1, isOpen: true },
		updateObjectiveSlider: () => {},
		getObjectiveByObjectiveId: () => {},
	};
	const component = mount(<Node {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('okr tooltip has right title with long objective name', () => {
		const objectiveName = 'abc'.repeat(20);
		const component = mount(<Node {...Object.assign(props, { nodeData: { type: 'okr', objectiveName } })} />);
		expect(component.find(Tooltip).prop('title')).toEqual(objectiveName);
	});

	it('okr tooltip has right title with short objective name', () => {
		const objectiveName = 'abc';
		const component = mount(<Node {...Object.assign(props, { nodeData: { type: 'okr', objectiveName } })} />);
		expect(component.find(Tooltip).prop('title')).toEqual('');
	});

	it('kr tooltip has right title with long objective name', () => {
		const keyDescription = 'abc'.repeat(20);
		const component = mount(<Node {...Object.assign(props, { nodeData: { type: 'kr', keyDescription } })} />);
		expect(component.find(Tooltip).prop('title')).toEqual(keyDescription);
	});

	it('kr tooltip has right title with short objective name', () => {
		const keyDescription = 'abc';
		const component = mount(<Node {...Object.assign(props, { nodeData: { type: 'kr', keyDescription } })} />);
		expect(component.find(Tooltip).prop('title')).toEqual('');
	});

	it('renders contributors', () => {
		const component = mount(<Node {...Object.assign(props, { type: 'kr', nodeData: { contributors: [{}] } })} />);
		const contributorsWrapper = component.find('.contributors');
		expect(contributorsWrapper.find('Contributors').exists()).toBe(true);
	});

	it('renders contributors', () => {
		const dueCycle = 123;
		const cycleText = `Cycle: ${dueCycle}`;
		const component = shallow(<Node {...Object.assign(props, { type: 'kr', nodeData: { dueCycle } })} />).dive();
		expect(component.find('.cycle-text').text()).toEqual(cycleText);
	});

	it('renders button for checked KR', () => {
		const card = component.find('.card_main1');
		const button = card.find('.btn-collapsed');
		expect(button.exists()).toBe(true);
	});

	it('handle Button click', () => {
		const mockCallBack = jest.fn();
		const component = shallow(
			<Node {...Object.assign(props, { nodeData: { type: 'okr' }, handleChange: mockCallBack })} />
		);
		component.find(CardActions).find(Button).simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('renders button for non checked KR', () => {
		const component = mount(<Node {...Object.assign(props, { nodeData: { goalObjectiveId: 2 } })} />);
		const card = component.find('.card_main2');
		const button = card.find('.btn-collapsed');
		expect(button.exists()).toBe(false);
	});

	it('renders feedback menu item with type "kr"', () => {
		const goalKeyId = 5;
		const objectiveId = 2;
		const component = mount(<Node {...Object.assign(props, { nodeData: { type: 'kr', goalKeyId, objectiveId } })} />);
		const feedbackMenu = component.find('.feedback-menu');
		expect(feedbackMenu.find('Feedback').prop('objId')).toEqual(goalKeyId);
	});

	it('renders feedback menu item with type "okr"', () => {
		const goalKeyId = 5;
		const goalObjectiveId = 2;
		const component = mount(
			<Node {...Object.assign(props, { nodeData: { type: 'okr', goalKeyId, goalObjectiveId } })} />
		);
		const feedbackMenu = component.find('.feedback-menu');
		expect(feedbackMenu.find('Feedback').prop('objId')).toEqual(goalObjectiveId);
	});
});
