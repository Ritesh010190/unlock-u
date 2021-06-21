import React, { Fragment, useState } from 'react';
import {
	ClickAwayListener,
	Grow,
	ListItemIcon,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
} from '@material-ui/core';
import { KebabIcon, NudgeTeamIcon, ViewOkrIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import Feedback from '../../Feedback';
import { getUserDetails } from '../../../config/utils';
import {
	AskFeedbackIcon,
	GiveFeedbackIcon
} from '../../../config/svg/PersonalFeedbackSvg';
import PersonalFeedbackDrawer from '../../PersonalFeedback/PersonalFeedbackDrawer';

export const TeamsPopperMenu: React.FC<any> = (props) => {
	const { t, isLocked, currentUser, handleMenuAction, team, type } = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [drawer, setDrawer] = useState<any>({});
	const userDetail: any = getUserDetails();

	const [giveFeedback, setGiveFeedback] = useState<any>({ type: 0, open: false });

	console.log(type);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenMenu(anchorEl ? false : true);
	};

	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenMenu(false);
	};

	const handleGiveFeedBack = () => {
		setGiveFeedback({ open: true, reqType: 1 });
	}

	return (
		<Fragment>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper
				className='popper-menu-list okr-list-popper-menu'
				open={openMenu}
				anchorEl={anchorEl}
				placement='bottom-end'
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									{!currentUser &&
										type === 'teams' && [
											<MenuItem
												onClick={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													handleMenuAction('viewOKR', team, type);
												}}
											>
												<ListItemIcon>
													<ViewOkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('viewOkr')} />
											</MenuItem>,
										]}
									{!isLocked && !currentUser && team?.keyCount && team?.keyCount > 0
										? [
											<MenuItem
												onClick={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													handleMenuAction('nudgeTeam', team, type);
												}}
											>
												<ListItemIcon>
													<NudgeTeamIcon />
												</ListItemIcon>
												<ListItemText primary={t('nudgeTeam')} />
											</MenuItem>,
											<MenuItem
												key={'req-feedback-okr'}
												onClick={(event) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 1 });
												}}
											>
												<ListItemIcon>
													<AskFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('requestFeedback')} />
											</MenuItem>,
											<MenuItem
												key={'giveFeedBack-teams'}
												onClick={(event) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													handleGiveFeedBack();
												}}
											>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('giveFeedback')} />
											</MenuItem>
										]
										: []}
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
			{feedback.open && (
				<Feedback
					feedbackOld={true}
					openFeedbackType={feedback.reqType}
					objective={team}
					isTeamsFeedback={true}
					objId={feedback.goalId}
					setFeedback={setFeedback}
					userDetail={userDetail}
					type={'teamsOkrCard'}
					currentUser={currentUser}
					// alignmentMap={alignmentMap}
					{...props}
				/>
			)}

			{giveFeedback.open && (
				<Feedback
					feedbackOld={true}
					openFeedbackType={giveFeedback.reqType}
					objective={team}
					isTeamsFeedback={true}
					objId={giveFeedback.goalId}
					isAskFeedback={false}
					setGiveFeedback={setGiveFeedback}
					userDetail={userDetail}
					type={'teamsOkrCardGiveFeedBack'}
					teamsGiveFeedBack={true}
					{...props}
				/>
			)}
		</Fragment>
	);
};
