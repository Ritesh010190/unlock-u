import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import OkrkeyResults from '../../../components/MyGoal/OkrkeyResults';

describe('<OkrkeyResults />', () => {
	const props = { goal: { contributors: [], selectedUser: [] }, addKey: {} };

	const component = mount(
		<SnackbarProvider>
			<OkrkeyResults {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
