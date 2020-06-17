import React, { Fragment, useState } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, FormControlLabel, Checkbox } from '@material-ui/core';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

export default function MyGoal() {
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<Fragment>
			<div className="top-heading-area">
				<Typography variant="h2">My Goal</Typography>
			</div>
			<div className="feedback-okr-listing">
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
					<ExpansionPanelSummary aria-controls="panel1d-content" id="panel1d-header">
						<Typography variant="h4">Unlock OKR: Release service management or customer success program.</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>Identify and structure a comprehensive multi-channel customer success program</Typography>
						</div>
						<div className="feedback-key-result">
							<Typography>Fine-tune and roll out the customer service program with Marketing and Sales teams</Typography>
						</div>
						<div className="feedback-key-result">
							<Typography>Lighthouse program that will bring in early adopters who will serve as reference and critics of the platform</Typography>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
					<ExpansionPanelSummary aria-controls="panel2d-content" id="panel2d-header">
						<Typography variant="h4">WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o...</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Typography>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
					<ExpansionPanelSummary aria-controls="panel3d-content" id="panel3d-header">
						<Typography variant="h4">WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o..</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<div className="feedback-key-result">
							<Typography>
								Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          					</Typography>
						</div>
					</ExpansionPanelDetails>
				</ExpansionPanel>
			</div>
		</Fragment >
	);
}
