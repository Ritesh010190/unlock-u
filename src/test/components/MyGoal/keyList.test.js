import React from 'react';
import { mount } from 'enzyme';
import { Button, Link } from '@material-ui/core';
import KeyList from '../../../components/MyGoal/keyList';

describe('<keyList />', () => {
	const props = { goal: {} };

	const component = mount(<KeyList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('handles click on adding kr button', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<KeyList {...Object.assign(props, { nodeData: { type: 'okr' }, setShowKeyResult: mockCallBack })} />
		);
		component.find('.add-kr-btn').find(Button).simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('handles click on adding kr link', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<KeyList {...Object.assign(props, { nodeData: { type: 'okr' }, setShowKeyResult: mockCallBack })} />
		);
		component.find('.add-kr-btn').find(Link).simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});
});
