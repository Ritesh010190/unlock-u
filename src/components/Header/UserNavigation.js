import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { HOME, INSIGHT, ALIGNMENTMAPS, ORGANIZATIONS, ADMIN } from '../../config/app-url';
import { removeLocalStorageItem } from '../../services/StorageService';

export default function UserNavigation(props) {
	const { currentRoute, updateRoute, location, resetOkr } = props;
	const history = useHistory();
	const { t } = useTranslation();

	useEffect(() => {
		const path = location && location.pathname ? location.pathname : '';
		resetOkr();
		updateRoute(path);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	/** update current route */
	const updateCurrentRoute = (e, route) => {
		resetOkr();
		removeLocalStorageItem('currentUser');
		e.preventDefault();
		updateRoute(route);
		history.push(route);
	};

	return (
		<MenuList>
			<MenuItem
				className={`home ${currentRoute === HOME ? 'active' : ''}`}
				onClick={(e) => {
					props.switchUser(e, 'user', HOME);
				}}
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
				className={currentRoute === ADMIN ? 'active' : ''}
				onClick={(e) => {
					props.switchUser(e, 'admin', ADMIN);
				}}
			>
				<Link>{t('admin')}</Link>
			</MenuItem>
		</MenuList>
	);
}
