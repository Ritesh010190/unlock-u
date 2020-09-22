import React from 'react';
import { mount } from 'enzyme';
import { Button, Link, ListItem } from '@material-ui/core';
import KeyList from '../../../components/MyGoal/keyList';

describe('<keyList />', () => {
	const props = { goal: {} };

	const component = mount(<KeyList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('handles click on adding kr button', () => {
		const mockCallBack = jest.fn();
		const component = mount(<KeyList {...Object.assign(props, { setShowKeyResult: mockCallBack })} />);
		component.find('.add-kr-btn').find(Button).simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('handles click on adding kr link', () => {
		const mockCallBack = jest.fn();
		const component = mount(<KeyList {...Object.assign(props, { setShowKeyResult: mockCallBack })} />);
		component.find('.add-kr-btn').find(Link).simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('renders goals details', () => {
		const mockCallBack = jest.fn();
		const component = mount(
			<KeyList {...Object.assign(props, { goal: { myGoalsDetails: [{}] }, setShowKeyResult: mockCallBack })} />
		);
		expect(component.find(ListItem).exists()).toBe(true);
	});
});
