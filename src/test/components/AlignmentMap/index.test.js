import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import Index from '../../../components/AlignmentMap';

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

describe('AlignmentMap index file', () => {
	const props = { getOkrStatusList: () => {} };
	const component = mount(
		<SnackbarProvider>
			<Index {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders goal head', () => {
		const component = mount(
			<SnackbarProvider>
				<Index {...Object.assign(props, { alignStatus: 'success' })} />
			</SnackbarProvider>
		);
		const goalHead = component.find('MyGoalHead');
		expect(goalHead.exists()).toBe(true);
	});
});
