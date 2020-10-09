import React, { useEffect } from 'react';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { HOME, ALIGNMENT_MAP, MY_GOAL, PEOPLE, INSIGHT } from '../../config/app-url';
import { HomeIcon } from '../../config/svg/HeaderActionSvg';
import { removeLocalStorageItem } from '../../services/StorageService';
import { isPermission, isModulePermission } from '../../config/utils';

export default function MainNavigation(props) {
	const { currentRoute, updateRoute, location, resetOkr } = props;
	const history = useHistory();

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
				onClick={(e) => updateCurrentRoute(e, HOME)}
			>
				<Link>
					<HomeIcon />
				</Link>
			</MenuItem>
			{isModulePermission(1, 'MyGoal', 'View MyGoal') && (
				<MenuItem className={currentRoute === MY_GOAL ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, MY_GOAL)}>
					<Link>My Goals</Link>
				</MenuItem>
			)}
			{isPermission(4, 'AlignmentMap') && (
				<MenuItem
					className={currentRoute === ALIGNMENT_MAP ? 'active' : ''}
					onClick={(e) => updateCurrentRoute(e, ALIGNMENT_MAP)}
				>
					<Link>Goals Map</Link>
				</MenuItem>
			)}
			{isPermission(3, 'People') && (
				<MenuItem className={currentRoute === PEOPLE ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, PEOPLE)}>
					<Link>People Map</Link>
				</MenuItem>
			)}
			<MenuItem className={currentRoute === INSIGHT ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, INSIGHT)}>
				<Link>Insights</Link>
			</MenuItem>
		</MenuList>
	);
}
