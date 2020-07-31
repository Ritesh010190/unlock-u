import React from 'react';
import { Typography } from '@material-ui/core';
import MainHead from './MainHead';
import OkrObjective from './OkrObjective';
import UserImg from '../../images/user-img.png';

export default function People() {
	return (
		<div className="top-heading-area">
			<MainHead />
			<div className="main-content">
			<Typography className="objective-info">The people you are contributing to and all the people who are contributing to your Objectives</Typography>
			</div>
			<OkrObjective />
		</div>
	);
}
