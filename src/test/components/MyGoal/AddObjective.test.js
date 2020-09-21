import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { AddObjective } from '../../../components/MyGoal/AddObjective';

describe('<AlignmentHead />', () => {
	const props = { addKey: {}, addGoalsStatus: '', editGoalsStatus: '', objective: {} };

	const component = mount(
		<SnackbarProvider>
			<AddObjective {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders closing icon', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(true);
	});

	it('renders objectives attribute icon', () => {
		const iconWrapper = component.find('.objective-attribute');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(true);
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBe(true);
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.btn5').exists()).toBe(true);
	});
});
