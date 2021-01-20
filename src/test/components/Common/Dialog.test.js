import React from 'react';
import { mount, shallow } from 'enzyme';
import { Dialog as DialogComponent, DialogContent, Button } from '@material-ui/core';
import Dialog from '../../../components/Common/Dialog';

describe('<Dialog />', () => {
	it('render Global Search', () => {
		const component = mount(<Dialog />);
		expect(component.exists()).toBe(true);
	});

	it('displays correct name of first button if module is "changePassword"', () => {
		const component = shallow(<Dialog {...{ module: 'changePassword' }} />);
		const button = component.find(Button).first();
		expect(button.text()).toEqual('proceedBtn');
	});

	it('displays correct name of second button if module is "Proceed"', () => {
		const component = shallow(<Dialog {...{ module: 'changePassword' }} />);
		const button = component.find(Button).at(1);
		expect(button.text()).toEqual('cancelBtn');
	});

	it('handles click on second button if not canceled', () => {
		const mockCallBack = jest.fn();
		const component = shallow(<Dialog {...{ handleCloseModal: mockCallBack }} />);
		component.find(DialogComponent).simulate('close');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('handles click if canceled', () => {
		const mockCallBack = jest.fn();
		const component = shallow(<Dialog {...{ handleCloseModal: mockCallBack, isCancel: true }} />);
		const button = component.find(Button);
		button.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('handles click on first button if not canceled', () => {
		const mockCallBack = jest.fn();
		const component = shallow(<Dialog {...{ handleCloseModal: mockCallBack, isCancel: false }} />);
		const button = component.find(Button).first();
		button.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('handles click on second button if not canceled', () => {
		const mockCallBack = jest.fn();
		const component = shallow(<Dialog {...{ handleCloseModal: mockCallBack, isCancel: false }} />);
		const button = component.find(Button).at(1);
		button.simulate('click');
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('displays correct icon for one-to-one module', () => {
		const component = shallow(<Dialog {...{ module: 'oneToOne' }} />);
		const iconWrapper = component.find(DialogContent);
		const icon = iconWrapper.find('OneToOneIcon');
		expect(icon.exists()).toBe(true);
	});

	it('displays correct icon for save and add module', () => {
		const component = shallow(<Dialog {...{ module: 'saveAndAdd' }} />);
		const iconWrapper = component.find(DialogContent);
		const icon = iconWrapper.find('AlertSavedIcon');
		expect(icon.exists()).toBe(true);
	});

	it('displays correct icon for delete module', () => {
		const component = shallow(<Dialog {...{ module: 'delete' }} />);
		const iconWrapper = component.find(DialogContent);
		const icon = iconWrapper.find('AlertDeleteIcon');
		expect(icon.exists()).toBe(true);
	});
});
