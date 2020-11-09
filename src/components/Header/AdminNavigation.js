import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { ORGANIZATIONS, ROLES, USERS } from '../../config/app-url';
import { removeLocalStorageItem } from '../../services/StorageService';

export default function AdminNavigation(props) {
	const { currentRoute, updateRoute, location } = props;
	const history = useHistory();
	const { t } = useTranslation();

	useEffect(() => {
		const path = location && location.pathname ? location.pathname : '';
		updateRoute(path);
		// eslint-disable-next-line react-hooks/exhaustive-deps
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
				<Link>{t('organizations')}</Link>
			</MenuItem>
			<MenuItem className={currentRoute === ROLES ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, ROLES)}>
				<Link>{t('roles')}</Link>
			</MenuItem>
			<MenuItem className={currentRoute === USERS ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, USERS)}>
				<Link>{t('users')}</Link>
			</MenuItem>
		</MenuList>
	);
}
