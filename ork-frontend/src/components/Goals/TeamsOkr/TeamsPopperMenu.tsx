import React, { Fragment, useState } from 'react';
import { NativePopper as Popper, NativeGrow as Grow, NativePaper as Paper } from '../utils/NativeMui';
import { KebabIcon, NudgeTeamIcon, ViewOkrIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../common/GoalsButton';
import Feedback from '../../Feedback';
import { getUserDetails } from '../../../config/utils';
import { checkPermission } from '../../../config/rolePermission';
import { feedbackModule } from '../../Admin/AdminConstant';
import { useClickAway } from '../hooks/useClickAway';

export const TeamsPopperMenu: React.FC<any> = (props) => {
	const { t, currentUser, handleMenuAction, team, type, getPermissionResult } = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const userDetail: any = getUserDetails();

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

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);

	return (
		<Fragment>
			{!currentUser && type === 'teams' && checkPermission(getPermissionResult?.employeePermissions, feedbackModule) ? (
				<OKRButton
					id='team-menu-btn'
					title={t('moreOptions')}
					className='kebab-icon'
					icon={<KebabIcon />}
					handleClick={handleToggle}
				/>
			) : (
				<></>
			)}
			<Popper
				className='popper-menu-list okr-list-popper-menu'
				open={openMenu}
				anchorEl={anchorEl}
				placement='bottom-end'
				transition
			>
				{({ TransitionProps }: any) => (
					<Grow {...TransitionProps}>
						<Paper>
							<div ref={clickAwayRef}>
								<div className='menu-list' role='menu' id='menu-list-grow'>
									{!currentUser &&
										type === 'teams' && [
											checkPermission(getPermissionResult?.employeePermissions, feedbackModule) ? (
												<div
													className='menu-item'
													role='menuitem'
													key={'view-okr'}
													id={'view-okr-link'}
													onClick={(event: any) => {
														event.preventDefault();
														event.stopPropagation();
														setAnchorEl(null);
														setOpenMenu(false);
														handleMenuAction('viewOKR', team, type);
													}}
												>
													<span className='list-item-icon'>
														<ViewOkrIcon />
													</span>
													<span>{t('viewOkr')}</span>
												</div>
											) : (
												<></>
											),
										]}
									{/* {!currentUser && team?.keyCount && team?.keyCount > 0
										? [
												<div
													className='menu-item'
													role='menuitem'
													key={'nudge-team'}
													id={'nudge-team-link'}
													onClick={(event: any) => {
														event.preventDefault();
														event.stopPropagation();
														setAnchorEl(null);
														setOpenMenu(false);
														handleMenuAction('nudgeTeam', team, type);
													}}
												>
													<span className='list-item-icon'>
														<NudgeTeamIcon />
													</span>
													<span>{t('nudgeTeam')}</span>
												</div>,
										  ]
										: []} */}
									{/* {!currentUser &&
										isTeamsDashboard && [
											checkPermission(getPermissionResult?.employeePermissions, feedbackModule) ? (
												<div
													className='menu-item'
													role='menuitem'
													key={'req-feedback-okr'}
													onClick={(event) => {
														event.preventDefault();
														event.stopPropagation();
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, openGiveFeedback: false, reqType: 1 });
													}}
												>
													<span className='list-item-icon'>
														<AskFeedbackIcon />
													</span>
													<span>{t('requestFeedback')}</span>
												</div>
											) : (
												<></>
											),
										]} */}
									{/* {team.leaderEmployeeId === userDetail.employeeId && [
										checkPermission(getPermissionResult?.employeePermissions, feedbackModule) ? (
											<div
												className='menu-item'
												role='menuitem'
												key={'giveFeedBack-teams'}
												onClick={(event) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ openGiveFeedback: true, open: false, reqType: 1 });
												}}
											>
												<span className='list-item-icon'>
													<GiveFeedbackIcon />
												</span>
												<span>{t('giveFeedback')}</span>
											</div>
										) : (
											<></>
										),
									]} */}
								</div>
							</div>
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
					{...props}
				/>
			)}

			{feedback.openGiveFeedback && (
				<Feedback
					feedbackOld={true}
					openFeedbackType={feedback.reqType}
					objective={team}
					isTeamsFeedback={true}
					objId={feedback.goalId}
					isAskFeedback={false}
					setFeedback={setFeedback}
					userDetail={userDetail}
					type={'teamsOkrCardGiveFeedBack'}
					teamsGiveFeedBack={true}
					{...props}
				/>
			)}
		</Fragment>
	);
};
