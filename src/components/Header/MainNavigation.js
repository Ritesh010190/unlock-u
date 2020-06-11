import React from 'react';
import { Link } from 'react-router-dom';
import { MenuList, MenuItem } from '@material-ui/core';

export default function MainNavigation() {
	return (
		<MenuList>
			<MenuItem className='home active'>
				<Link to={'/unlock-me'}>Home</Link>
			</MenuItem>
			<MenuItem>
				<Link to={'/my-goal'}>My Goals</Link>
			</MenuItem>
			<MenuItem>
				<Link to={'/alignment-map'}>Alignment Map</Link>
			</MenuItem>
			<MenuItem>
				<Link to={'/#'}>Feedback</Link>
			</MenuItem>
			<MenuItem>
				<Link to={'/people'}>People</Link>
			</MenuItem>
		</MenuList>
	);
}
