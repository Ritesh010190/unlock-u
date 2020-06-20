import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import Feedback from '../Feedback';
import '../../styles/feedback.scss';

export default function AlignmentMap() {
	return (
		<div className="top-heading-area">
			<Typography variant="h2">Alignment Map</Typography>
			<Typography>Coming soon...</Typography>
			<div className="feedback-menu"><Feedback /></div>
		</div>
	);
}
