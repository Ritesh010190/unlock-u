import React, { Fragment, useEffect } from 'react';
import { Typography, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, FormControlLabel, Checkbox } from '@material-ui/core';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';

export default function MyGoal(props) {

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	let { quarter, currentYear } = getQuarterStartEnd();

	const [expanded, setExpanded] = React.useState('panel1');

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	/** call fetch notification at initial loading */
	useEffect(() => {
		fetchOkr();
	}, []);

	/** fetch Okr */
	const fetchOkr = () => {
		if (userDetail && userDetail.employeeId) {
			const data = `empId=${userDetail.employeeId}&quarter=${quarter}&year=${currentYear}`;
			props.getObjectiveList(data);
		}
	};

	return (
		<Fragment>
			<div className="top-heading-area">
				<Typography variant="h2">My Goal</Typography>
			</div>
			<div className="">
				{ props.listOkrResult && (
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
				)}
			</div>
		</Fragment>
	);
}
