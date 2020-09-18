import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import { AlignObjective } from '../../../components/MyGoal/AlignObjective';

jest.mock('../../../config/utils.js');

describe('<AlignObjective />', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	const props = {};

	const component = mount(
		<SnackbarProvider>
			<AlignObjective {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
