import * as React from 'react';
import { mount, shallow } from 'enzyme';
import { Button, Link, ListItem } from '@material-ui/core';
import KeyList from '../../../components/MyGoal/keyList';

describe('<keyList />', () => {
	const props = { goal: {} };

	const component = mount(<KeyList {...props} />);
	const setState = jest.fn();
	const useStateMock = (initState) => [initState, setState];

	afterEach(() => {
		jest.clearAllMocks();
	});

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('sets state after clicking on button', () => {
		jest.spyOn(React, 'useState').mockImplementation(useStateMock);
		const wrapper = shallow(<KeyList {...props} />);
		wrapper.find(Button).first().simulate('click');
		expect(setState).toHaveBeenCalledTimes(1);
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
