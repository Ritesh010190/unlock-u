import React, { useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MenuList, MenuItem, Link, Typography } from '@material-ui/core';
import { HOME, ALIGNMENT_MAP, MY_GOAL, PEOPLE, INSIGHT } from '../../config/app-url';
import { HomeHoverIcon, HomeIcon } from '../../config/svg/HeaderActionSvg';
import { removeLocalStorageItem } from '../../services/StorageService';
import { isPermission, isModulePermission } from '../../config/utils';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import HomeGrayImage from '../../images/home-gray.svg';
import HomeBlueImage from '../../images/home-blue.svg';

export default function MainNavigation(props) {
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
				onClick={(e) => updateCurrentRoute(e, HOME)}
			>
				<Link>
					<HomeIcon />
					<Typography variant='span' className='home-hover'>
						<HomeHoverIcon />
					</Typography>

					{/*<AnimatedIcon
						className='home-gray-hover'
						width='22'
						type='image/svg+xml'
						alt='HomeImage'
						imagePath={HomeGrayImage}
					/>

					<AnimatedIcon
						className='home-blue-hover'
						width='22'
						type='image/svg+xml'
						alt='HomeImage'
						imagePath={HomeBlueImage}
					/>*/}
				</Link>
			</MenuItem>
			{isModulePermission(1, 'MyGoal', 'View MyGoal') && (
				<MenuItem className={currentRoute === MY_GOAL ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, MY_GOAL)}>
					<Link>{t('myGoals')}</Link>
				</MenuItem>
			)}
			{/* {isPermission(4, 'AlignmentMap') && (
				<MenuItem
					className={currentRoute === ALIGNMENT_MAP ? 'active' : ''}
					onClick={(e) => updateCurrentRoute(e, ALIGNMENT_MAP)}
				>
					<Link>{t('goalsMap')}</Link>
				</MenuItem>
			)}
			{isPermission(3, 'People') && (
				<MenuItem className={currentRoute === PEOPLE ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, PEOPLE)}>
					<Link>{t('peopleMap')}</Link>
				</MenuItem>
			)} */}
			<MenuItem className={currentRoute === INSIGHT ? 'active' : ''} onClick={(e) => updateCurrentRoute(e, INSIGHT)}>
				<Link>{t('insights')}</Link>
			</MenuItem>
		</MenuList>
	);
}
