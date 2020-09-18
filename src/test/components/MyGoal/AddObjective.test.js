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
});
