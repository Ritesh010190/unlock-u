import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import MyGoal from '../../../components/MyGoal';

jest.mock('react-router-dom', () => ({
	useHistory: jest.fn().mockReturnValue({
		pathname: '/',
		search: '',
		hash: '',
		state: null,
		key: '',
		location: {},
	}),
}));

describe('MyGoal index file', () => {
	const props = {};

	const component = mount(
		<SnackbarProvider>
			<MyGoal {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
