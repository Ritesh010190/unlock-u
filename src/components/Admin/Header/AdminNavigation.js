import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { HOME, ORGANIZATIONS, INSIGHT, ALIGNMENTMAPS, ROLES, USERS } from '../../../config/app-url';
import { removeLocalStorageItem } from '../../../services/StorageService';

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
				className={`home ${currentRoute === HOME ? 'active' : ''}`}
				onClick={(e) => updateCurrentRoute(e, HOME)}
			>
				<Link>{t('home')}</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === ALIGNMENTMAPS ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'user', ALIGNMENTMAPS);
				}}
			>
				<Link>{t('alignmentMaps')}</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === INSIGHT ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'user', INSIGHT);
				}}
			>
				<Link>{t('insights')}</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === ORGANIZATIONS ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'admin', ORGANIZATIONS);
				}}
			>
				<Link>{t('admin')}</Link>
			</MenuItem>
			{/* <MenuItem
				className={currentRoute === ORGANIZATIONS ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'user', ORGANIZATIONS);
				}}
			>
				<Link>{t('organizations')}</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === ROLES ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'user', ROLES);
				}}
			>
				<Link>{t('roles')}</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === USERS ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'user', USERS);
				}}
			>
				<Link>{t('users')}</Link>
			</MenuItem> */}
		</MenuList>
	);
}
