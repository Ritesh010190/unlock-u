import React, { Fragment, useState } from 'react';
import { ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper } from '@material-ui/core';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import Feedback from '../../Feedback';

export const OkrPopperMenu: React.FC<any> = (props) => {
	const { t, okr, kr, type, handleDeleteOkr, handleAcceptDeclineClick } = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const keyData = type === 2 ? kr : okr;
	const goalId = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	const goalType = type === 2 ? 'kr' : 'okr';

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
			<OKRButton className='card-menu-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper className='popper-menu-list' open={openMenu} anchorEl={anchorEl} placement='bottom-end' transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									{type === 3 && okr?.krStatusId === Enums.KR_STATUS_PENDING ? (
										[
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													handleAcceptDeclineClick(true, okr, 'accept');
												}}
											>
												{t('accept')}
											</MenuItem>,
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													handleAcceptDeclineClick(true, okr, 'decline');
												}}
											>
												{t('decline')}
											</MenuItem>,
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, type: 3 });
												}}
											>
												{t('requestOnetoOne')}
											</MenuItem>,
										]
									) : okr?.goalStatusId !== Enums.GOAL_STATUS_DRAFT ? (
										[
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, type: 1 });
												}}
											>
												{t('requestFeedback')}
											</MenuItem>,
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, type: 2 });
												}}
											>
												{t('menuItemReadFeedback')}
											</MenuItem>,
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, type: 3 });
												}}
											>
												{t('requestOnetoOne')}
											</MenuItem>,
											<MenuItem
												onClick={(e: any) => {
													setAnchorEl(null);
													setOpenMenu(false);
													handleDeleteOkr(e, okr, kr, type);
												}}
											>
												{t('delete')}
											</MenuItem>,
										]
									) : (
										<MenuItem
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
					feedbackRedirection={true}
					openFeedbackType={feedback.type}
					objective={okr}
					type={goalType}
					objId={goalId}
					{...props}
				/>
			)}
		</Fragment>
	);
};
