import React, { useEffect } from 'react';
import { MenuList, MenuItem, Link } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { HOME, ALIGNMENT_MAP, MY_GOAL, PEOPLE, ORGANIZATIONS } from '../../config/app-url';
import { HomeIcon } from '../../config/svg/HeaderSvg';
import { removeLocalStorageItem } from '../../services/StorageService';

export default function MainNavigation(props) {
	const { currentRoute, updateRoute, location } = props;
	const history = useHistory();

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
				<Link>
					<HomeIcon />
				</Link>
			</MenuItem>
			<MenuItem className={currentRoute === MY_GOAL ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, MY_GOAL)}>
				<Link>My Goals</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === ALIGNMENT_MAP ? 'active' : ''}
				onClick={(e) => updateCurrentRoute(e, ALIGNMENT_MAP)}
			>
				<Link>Alignment Map</Link>
			</MenuItem>
			<MenuItem className={currentRoute === PEOPLE ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, PEOPLE)}>
				<Link>People</Link>
			</MenuItem>
			<MenuItem
				className={currentRoute === ORGANIZATIONS ? 'active' : ''}
				onClick={(e) => updateCurrentRoute(e, ORGANIZATIONS)}
			>
				<Link>Organization</Link>
			</MenuItem>
		</MenuList>
	);
}
