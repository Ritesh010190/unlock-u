import React from 'react';
import { mount } from 'enzyme';
import Node from '../../../components/AlignmentMap/Node';

describe('<Node />', () => {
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

	it('renders button for checked KR', () => {
		const card = component.find('.card_main1');
		const button = card.find('.btn-collapsed');
		expect(button.exists()).toBe(true);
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
