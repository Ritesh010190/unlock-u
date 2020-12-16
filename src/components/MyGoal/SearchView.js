import React, { Fragment, useState } from 'react';
import { Avatar, Typography, Link, List, ListItem, Modal, Backdrop, Fade } from '@material-ui/core';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { removeLocalStorageItem } from '../../services/StorageService';
import { getFullName, getUserName } from '../../config/utils';
import { useTranslation } from 'react-i18next';
import { HOME } from '../../config/app-url';
import PersonalFeedbackMenu from '../PersonalFeedback';

export default function SearchView(props) {
	const { currentUser, listOkrResult, listOkrStatusResult } = props;
	const { okrStatusDetails } = listOkrStatusResult;
	const { t } = useTranslation();

	const goBack = () => {
		removeLocalStorageItem('currentUser');
		if (props.prevRoute) {
			props.history.push(props.prevRoute);
			props.updateRoute(props.prevRoute);
		} else {
			props.history.push(HOME);
			props.updateRoute(HOME);
		}
	};

	const [openAvatar, setOpenAvatar] = useState(false);
	const handleAvatarOpen = () => {
		setOpenAvatar(true);
	};

	const handleAvatarClose = () => {
		setOpenAvatar(false);
	};

	return (
		<Fragment>
			{currentUser && (
				<Fragment>
					<div className='view-people-info'>
						{currentUser.imagePath ? (
							<Avatar
								alt={getFullName(currentUser)}
								src={currentUser.imagePath}
								className='view-people-img'
								onClick={handleAvatarOpen}
							/>
						) : (
							<Avatar className='view-people-img'>{getUserName(currentUser)}</Avatar>
						)}
						<div className='view-people-details'>
							<div className='back-to-main'>
								<Typography>
									<Link onClick={goBack}>
										<BackArrow /> Back
									</Link>{' '}
									{t('watchingObjective', { name: currentUser.firstName })}
								</Typography>
							</div>
							<div className='view-profile-user'>
								<div className='profile-user-text'>
									<Typography variant='h4'>{getFullName(currentUser)}</Typography>
									<PersonalFeedbackMenu {...props} loggedInUser={false} />
								</div>
								<List>
									<ListItem>{listOkrResult.designation}</ListItem>
									<ListItem>{listOkrResult.department}</ListItem>
								</List>
							</div>
							<List className='view-profiles-okrs'>
								<ListItem>
									{listOkrResult.avgScore} {t('percentScore')}
								</ListItem>
								<ListItem>
									{listOkrResult.okrCount} {t('objectives')}
								</ListItem>
								<ListItem>
									{listOkrResult.keyCount} {t('KeyResults')}
								</ListItem>
							</List>
							<List className='view-profile-progress'>
								{okrStatusDetails &&
									okrStatusDetails.map((item) => (
										<ListItem className={item.code}>
											<Typography variant='span'>{listOkrResult[item.code]}</Typography>
											<Typography>{item.statusName}</Typography>
										</ListItem>
									))}
							</List>
						</div>
					</div>
					<Modal
						open={openAvatar}
						onClose={handleAvatarClose}
						className='avatar-modal'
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
			)}
		</Fragment>
	);
}
