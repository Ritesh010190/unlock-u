import React, { Fragment, useState } from 'react';
import { Avatar, Typography, Link, List, ListItem, Modal, Backdrop, Fade } from '@material-ui/core';
import { BackArrow } from '../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../services/StorageService';
import { getFullName, getUserName } from '../../config/utils';
import { MY_GOAL } from '../../config/app-url';

export default function SearchView(props) {
	const { currentUser, listOkrResult, listOkrStatusResult } = props;
	const { okrStatusDetails } = listOkrStatusResult;

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		props.history.push(MY_GOAL);
		props.updateRoute(MY_GOAL);
	};

	const objectiveScore = () => {
		console.log(listOkrResult.myGoalOkrResponses);
		return listOkrResult.myGoalOkrResponses.reduce((accumulator, currentValue) => {
			return accumulator + currentValue.score;
		}, 0);
	};
	const [openAvatar, setOpenAvatar] = useState(false);
	const handlAvatarOpen = () => {
		setOpenAvatar(true);
	};

	const handleAvatarClose = () => {
		setOpenAvatar(false);
	};

	return (
		<Fragment>
			<div className='view-people-info'>
				{currentUser.imagePath ? (
					<Avatar alt={getFullName(currentUser)} src={currentUser.imagePath} className='view-people-img' />
				) : (
						<Avatar className='view-people-img'>{getUserName(currentUser)}</Avatar>
					)}
				<div className='view-people-details'>
					<div className='back-to-main'>
						<Typography>
							<Link onClick={goBack}>
								<BackArrow /> Back
						</Link>{' '}
						You are watching {currentUser.firstName}'s Objectives.
					</Typography>
					</div>
					<div className='view-profile-user'>
						<Typography variant='h4'>{getFullName(currentUser)}</Typography>
						<List>
							<ListItem>{listOkrResult.designation}</ListItem>
							<ListItem>{listOkrResult.department}</ListItem>
							<ListItem>{listOkrResult.team}</ListItem>
						</List>
					</div>
					<List className='view-profiles-okrs'>
						<ListItem>{listOkrResult.avgScore}% Score</ListItem>
						<ListItem>{listOkrResult.okrCount} Objectives</ListItem>
						<ListItem>{listOkrResult.keyCount} Key Results</ListItem>
					</List>
					<List className='view-profile-progress'>
						{okrStatusDetails &&
							okrStatusDetails.map((item) => (
								<ListItem className={item.code}>
									<Typography variant='span'>{listOkrResult[item.code]}</Typography>
									<Typography>{item.statusName}</Typography>
								</ListItem>
							))}
						{/**<ListItem className='notStarted'>
						<Typography variant='span'>3</Typography>
						<Typography>Not Started</Typography>
					</ListItem>
					<ListItem className='atRisk'>
						<Typography variant='span'>3</Typography>
						<Typography>At Risk</Typography>
					</ListItem>
					<ListItem className='lagging'>
						<Typography variant='span'>14</Typography>
						<Typography>Lagging</Typography>
					</ListItem>
					<ListItem className='onTrack'>
						<Typography variant='span'>3</Typography>
						<Typography>Completed</Typography>
					</ListItem>**/}
					</List>
				</div>
			</div>
			<Modal
				open={openAvatar}
				onClose={handleAvatarClose}
				className="avatar-modal"
				closeAfterTransition
				BackdropComponent={Backdrop}
				BackdropProps={{
					timeout: 500,
				}}
			>
				<Fade in={openAvatar}>
					<Avatar alt={getFullName(currentUser)} src={currentUser.imagePath} className='view-people-img' />
				</Fade>
			</Modal>
		</Fragment>
	);
}
