import React from 'react';
import { mount, shallow } from 'enzyme';
import { DialogContent } from '@material-ui/core';
import Dialog from '../../../components/Common/Dialog';

describe('<Dialog />', () => {
	it('render Global Search', () => {
		const component = mount(<Dialog />);
		expect(component.exists()).toBe(true);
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
