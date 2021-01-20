import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import AlignmentMenu from '../../../components/AlignmentMap/AlignmentMenu';

describe('<AlignmentMenu />', () => {
	const props = {
		okr: {},
		handleDeleteObjective: () => {},
		openAddKeyResult: () => {},
		alignResult: {},
		resetFeedback: () => {},
	};

	const component = mount(
		<SnackbarProvider>
			<AlignmentMenu {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
