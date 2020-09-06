import React, { Fragment } from 'react';
import { Typography, List, ListItem } from '@material-ui/core';
import { Avatar, Box } from '@material-ui/core';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import { getMonthDate } from '../../../config/utils';
import OkrProgress from '../../MyGoal/OkrProgress';

const getUserInitials = (firstName, lastName) => `${lastName.charAt(0)}${firstName.charAt(0)}`;

const ChartHeader = ({ showDetails, setShowDetails, objectiveDetails, selectedButton }) => (
	<div className='graph-header'>
		{showDetails && (
			<Fragment>
				<ArrowBackIcon
					onClick={() => setShowDetails(false)}
					color='disabled'
					style={{ fontSize: 16 }}
					className='arrow-back'
				/>
				<Typography onClick={() => setShowDetails(false)} variant='subtitle1' className='back-subtitle'>
					Back
				</Typography>
			</Fragment>
		)}
		{objectiveDetails && (
			<div className="okr-listing-content">
				<List component='ul'>
					<ListItem className="okr-col1">
						<Typography className='graph-description'>
							{selectedButton === 0 ? objectiveDetails.objectiveName : objectiveDetails.keyDescription}
						</Typography>
					</ListItem>
					<ListItem className='okr-col2'>
						<div className='contributors'>
							<AvatarGroup className='avatar-group' max={5}>
								{objectiveDetails.contributors &&
									objectiveDetails.contributors.map((contributor) => (
										<Avatar alt='' src={contributor.imagePath ? contributor.imagePath : ''}>
											{contributor.imagePath ? '' : getUserInitials(contributor.lastName, contributor.firstName)}
										</Avatar>
									))}
							</AvatarGroup>
						</div>
					</ListItem>
					<ListItem className='okr-col3'>
						<Typography>{getMonthDate(objectiveDetails.endDate)}</Typography>
						<Typography variant="body2">
							{objectiveDetails.dueCycle ? `Cycle: ${objectiveDetails.dueCycle}` : ''}
						</Typography>
					</ListItem>
					<ListItem className="okr-col4">
						<Box style={{ width: '100%' }}>
							<OkrProgress
								type='okr'
								id={selectedButton === 0 ? objectiveDetails.goalObjectiveId : objectiveDetails.goalKeyId}
								okr={objectiveDetails}
								value={objectiveDetails.score}
								dueDate={objectiveDetails.endDate}
							/>
							<Typography variant='body2'>
								{objectiveDetails.updatedOn ? `Updated on ${getMonthDate(objectiveDetails.updatedOn)}` : ''}
							</Typography>
						</Box>
					</ListItem>
				</List>
			</div>
		)}
	</div>
);

export default ChartHeader;
