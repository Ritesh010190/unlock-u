import React, { Fragment, useState } from 'react';
import { ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper } from '@material-ui/core';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import Feedback from '../../Feedback';
import { getUserDetails } from '../../../config/utils';

export const OkrPopperMenu: React.FC<any> = (props) => {
	const { t, okr, kr, type, handleDeleteOkr, handleAcceptDeclineClick, KRType, isLocked } = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const keyData = type === 2 || type === 4 ? kr : okr;
	const goalId = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	const goalType = type === 2 || type === 4 ? 'kr' : 'okr';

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

	return (
		<Fragment>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper className='popper-menu-list' open={openMenu} anchorEl={anchorEl} placement='bottom-end' transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									{!isLocked &&
									(okr?.krStatusId === Enums.KR_STATUS_PENDING || keyData?.krStatusId === Enums.KR_STATUS_PENDING) &&
									okr?.goalStatusId !== Enums.THREE
										? [
												<MenuItem
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'accept', KRType);
													}}
													key={'accept-okr'}
												>
													{t('accept')}
												</MenuItem>,
												<MenuItem
													key={'decline-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'decline', KRType);
													}}
												>
													{t('decline')}
												</MenuItem>,
												<MenuItem
													key={'req-one-on-one-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
													}}
												>
													{t('requestOnetoOne')}
												</MenuItem>,
										  ]
										: okr?.goalStatusId !== Enums.GOAL_STATUS_DRAFT
										? [
												<MenuItem
													key={'req-feedback-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, reqType: 1, okr, kr, goalType, goalId });
													}}
												>
													{t('requestFeedback')}
												</MenuItem>,
												((goalType === 'okr' && okr.isAnyFeedback) || (goalType === 'kr' && kr.isAnyFeedback)) && (
													<MenuItem
														key={'read-feedback-okr'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															setFeedback({ open: true, reqType: 2, okr, kr, goalType, goalId });
														}}
													>
														{t('menuItemReadFeedback')}
													</MenuItem>
												),
												<MenuItem
													key={'req-one-on-one-kr-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
													}}
												>
													{t('requestOnetoOne')}
												</MenuItem>,
												!isLocked && (
													<MenuItem
														key={'delete-okr'}
														onClick={(e: any) => {
															setAnchorEl(null);
															setOpenMenu(false);
															handleDeleteOkr(e, okr, kr, type);
														}}
													>
														{t('delete')}
													</MenuItem>
												),
										  ]
										: !isLocked && (
												<MenuItem
													key={'delete-all'}
													onClick={(e: any) => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleDeleteOkr(e, okr, kr, type);
													}}
												>
													{t('delete')}
												</MenuItem>
										  )}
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
					objective={feedback.okr}
					objId={feedback.goalId}
					setFeedback={setFeedback}
					userDetail={getUserDetails()}
					{...{ ...props, type: feedback.goalType }}
				/>
			)}
		</Fragment>
	);
};
