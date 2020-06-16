import React, { Fragment } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, FormControlLabel, Checkbox } from '@material-ui/core';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

export default function MyGoal() {
	const [expanded, setExpanded] = React.useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<Fragment>
			<div className="top-heading-area">
				<Typography component="h2">My Goal</Typography>
			</div>
			<div className="">
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
					<ExpansionPanelSummary aria-controls="panel1d-content" id="panel1d-header">
						<Typography>Unlock OKR: Release service management or customer success program.</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<Typography>Identify and structure a comprehensive multi-channel customer success program</Typography>
						<Typography>Fine-tune and roll out the customer service program with Marketing and Sales teams</Typography>
						<Typography>Lighthouse program that will bring in early adopters who will serve as reference and critics of the platform</Typography>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
					<ExpansionPanelSummary aria-controls="panel2d-content" id="panel2d-header">
						<Typography>WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o...</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<Typography>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          				</Typography>
					</ExpansionPanelDetails>
				</ExpansionPanel>
				<ExpansionPanel expandIcon={<ExpandMoreIcon />} expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
					<ExpansionPanelSummary aria-controls="panel3d-content" id="panel3d-header">
						<Typography>WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o..</Typography>
					</ExpansionPanelSummary>
					<ExpansionPanelDetails>
						<Typography>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          				</Typography>
					</ExpansionPanelDetails>
				</ExpansionPanel>
			</div>
		</Fragment>
	);
}
