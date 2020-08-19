import React, { useEffect } from 'react';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { ORGANIZATIONS, ROLES, USERS } from '../../config/app-url';
import { removeLocalStorageItem } from '../../services/StorageService';

export default function AdminNavigation(props) {
	const { currentRoute, updateRoute, location } = props;
	const history = useHistory();

	useEffect(() => {
		const path = location && location.pathname ? location.pathname : '';
		updateRoute(path);
	}, []);

	/** update current route */
	const updateCurrentRoute = (e, route) => {
		removeLocalStorageItem('currentUser');
		e.preventDefault();
		updateRoute(route);
		history.push(route);
	};

	return (
		<MenuList>
			<MenuItem
				className={currentRoute === ORGANIZATIONS ? 'active' : ''}
				onClick={(e) => updateCurrentRoute(e, ORGANIZATIONS)}
			>
				<Link>Organizations</Link>
			</MenuItem>
			<MenuItem className={currentRoute === ROLES ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, ROLES)}>
				<Link>Roles</Link>
			</MenuItem>
			<MenuItem className={currentRoute === USERS ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, USERS)}>
				<Link>Users</Link>
			</MenuItem>
		</MenuList>
	);
}
