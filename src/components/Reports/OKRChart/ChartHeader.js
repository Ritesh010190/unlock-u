import React, { Fragment } from 'react';
import { Typography } from '@material-ui/core';
import { Avatar } from '@material-ui/core';
import AvatarGroup from '@material-ui/lab/AvatarGroup';
import ArrowBackIcon from '@material-ui/icons/ArrowBack';
import { getMonthDate } from '../../../config/utils';
import OkrProgress from '../../MyGoal/OkrProgress';

const getUserInitials = (firstName, lastName) => `${lastName.charAt(0)}${firstName.charAt(0)}`;

export default function ChartHeader({ showDetails, setShowDetails, hoverDetail, selectedButton }) {
	const { objectiveDetails } = hoverDetail;

	return (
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
				<Fragment>
					<Typography variant='subtitle2' className='graph-description'>
						{selectedButton === 0 ? objectiveDetails.objectiveName : objectiveDetails.keyDescription}
					</Typography>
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
					<div className='graph-date-info'>
						<Typography variant='subtitle1'>{getMonthDate(objectiveDetails.endDate)}</Typography>
						<Typography variant='subtitle2' className='light-subtitle'>
							{objectiveDetails.dueCycle ? `Cycle: ${objectiveDetails.dueCycle}` : ''}
						</Typography>
					</div>
					<div>
						<div className='okr-progress graph-progress'>
							<OkrProgress
								type='okr'
								id={selectedButton === 0 ? objectiveDetails.goalObjectiveId : objectiveDetails.goalKeyId}
								okr={objectiveDetails}
								value={objectiveDetails.score}
								dueDate={objectiveDetails.endDate}
							/>
						</div>
						<Typography variant='subtitle2' className='light-subtitle graph-update'>
							{objectiveDetails.updatedOn ? `Updated on ${getMonthDate(objectiveDetails.updatedOn)}` : ''}
						</Typography>
					</div>
				</Fragment>
			)}
		</div>
	);
}
