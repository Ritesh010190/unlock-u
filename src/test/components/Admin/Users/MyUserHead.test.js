import React from 'react';
import { mount } from 'enzyme';
import { SnackbarProvider } from 'notistack';
import MyUserHead from '../../../../components/Admin/Users/MyUserHead';

describe('<MyUserHead />', () => {
	const props = {
		openDrawer: false,
		handleDrawerClose: () => {},
		drawer: {},
		checkUserSelected: () => {},
		organizationList: [],
		roleList: [],
		userList: [],
		checkedUser: [],
		userDetail: [],
		searchTextArray: () => {},
		handleSearch: () => {},
		clearSearch: () => {},
	};

	const component = mount(
		<SnackbarProvider>
			<MyUserHead {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders edit button', () => {
		const iconWrapper = component.find('.edit-icon');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});

	it('renders search icon', () => {
		const iconWrapper = component.find('.search-icon');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBeTruthy();
	});
});
