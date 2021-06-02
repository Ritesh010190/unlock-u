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
import { KebabIcon, AcceptIcon, DeclineIcon, DeleteIcon, ViewPeopleOkrIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { Enums } from '../../config/enums';
import Feedback from '../Feedback';
import { getCurrentUserDetails, getUserDetails } from '../../config/utils';
import {
	AskFeedbackIcon,
	GiveFeedbackIcon,
	RequestOneOnOneIcon,
	ViewFeedback,
} from '../../config/svg/PersonalFeedbackSvg';
import { setLocalStorageItem } from '../../services/StorageService';
import { ALIGNMENTMAPS, USER_VIEW } from '../../config/app-url';
import { SettingsIcon } from '../../config/svg/MyGoalSvg';
import { KeyResultAttributes } from '../V2/Goals/KeyResult/KeyResultAttributes';

export const OkrPopperMenu: React.FC<any> = (props) => {
	const {
		t,
		okr,
		kr,
		type,
		handleGiveFeedBack,
		handleDeleteOkr,
		handleAcceptDeclineClick,
		KRType,
		isLocked,
		poperClassName,
		poperPlacement,
		peopleMap = false,
		alignmentMap = false,
		poperContainer,
		listOkrResult,
		setGoalDetail,
		goalDetail,
		keyRes,
		keyAttribute,
		handleKRClick,
		handleDrawerClose,
		handleKebabClick,
		directReports,
	} = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const keyData = type === 2 || type === 4 ? kr : okr;
	const goalId = type === 1 ? okr?.goalObjectiveId || okr?.objectiveId : keyData?.goalKeyId || keyData?.krId;
	const goalType = type === 2 || type === 4 ? 'kr' : 'okr';

	const userDetail: any = getUserDetails();
	const [currentUser, setCurrentUser] = useState<any>(getCurrentUserDetails());
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenMenu(anchorEl ? false : true);
		if (handleKebabClick) {
			handleKebabClick(kr, type);
		}
	};

	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenMenu(false);
	};

	const redirectViewOkr = async (employeeId: Number) => {
		const data = 'empId=' + employeeId;
		const resp = await props.getUserById(data);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			if (resp.data.entity) {
				setLocalStorageItem('currentUser', JSON.stringify(resp.data.entity));
				setCurrentUser(resp.data.entity);
			}
			props.updatePrevRoute(props.currentRoute);
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};
	return (
		<Fragment key={props.key}>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper
				className={poperClassName || 'popper-menu-list okr-list-popper-menu'}
				open={openMenu}
				anchorEl={anchorEl}
				placement={poperPlacement || 'bottom-end'}
				transition
				container={poperContainer === true ? anchorEl : document.body}
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									{peopleMap && (
										<MenuItem
											onClick={() => {
												setAnchorEl(null);
												setOpenMenu(false);
												redirectViewOkr(okr.employeeId);
											}}
										>
											<ListItemIcon>
												<ViewPeopleOkrIcon />
											</ListItemIcon>
											<ListItemText primary={t('viewOkr')} />
										</MenuItem>
									)}

									{directReports && (
										<Fragment>
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													// handleGiveFeedBack();
												}}
											>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('menuItemGiveFeedback')} />
											</MenuItem>
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													// redirectViewOkr(props.data.employeeId);
												}}
											>
												<ListItemIcon>
													<ViewPeopleOkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('viewOkr')} />
											</MenuItem>
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setLocalStorageItem('currentUser', JSON.stringify(okr));
												}}
											>
												<ListItemIcon>
													<ViewPeopleOkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('alignmentMap')} />
											</MenuItem>
										</Fragment>
									)}

									{alignmentMap && okr.employeeId && userDetail.employeeId !== okr.employeeId ? (
										<>
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 5, okr, kr, goalType, goalId });
												}}
											>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('menuItemGiveFeedback')} />
											</MenuItem>
											<MenuItem
												key={'req-one-on-one-okr'}
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
												}}
											>
												<ListItemIcon>
													<RequestOneOnOneIcon />
												</ListItemIcon>
												<ListItemText primary={t('requestOnetoOne')} />
											</MenuItem>
										</>
									) : alignmentMap && okr.employeeId && userDetail.employeeId === okr.employeeId ? (
										<>
											{(okr?.krStatusId === Enums.KR_STATUS_PENDING ||
												keyData?.krStatusId === Enums.KR_STATUS_PENDING) && [
												<MenuItem
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'accept', KRType);
													}}
													key={'accept-okr'}
												>
													<ListItemIcon>
														<AcceptIcon />
													</ListItemIcon>
													<ListItemText primary={t('accept')} />
												</MenuItem>,
												<MenuItem
													key={'decline-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'decline', KRType);
													}}
												>
													<ListItemIcon>
														<DeclineIcon />
													</ListItemIcon>
													<ListItemText primary={t('decline')} />
												</MenuItem>,
											]}

											{goalType === 'kr' && !kr?.isLastStatusDraft && (
												<>
													<MenuItem
														key={'req-feedback-okr2'}
														onClick={() => {
															setAnchorEl(null);
															{
																handleKRClick && handleKRClick(kr, okr);
															}
															setOpenMenu(false);
														}}
													>
														<ListItemIcon>
															<SettingsIcon />
														</ListItemIcon>
														<ListItemText primary={t('KrAttributeText')} />
													</MenuItem>
												</>
											)}

											{((goalType === 'okr' && !okr?.isLastStatusDraft) ||
												(goalType === 'kr' && !kr?.isLastStatusDraft)) && (
												<>
													<MenuItem
														key={'req-feedback-okr'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															setFeedback({ open: true, reqType: 1, okr, kr, goalType, goalId });
														}}
													>
														<ListItemIcon>
															<AskFeedbackIcon />
														</ListItemIcon>
														<ListItemText primary={t('requestFeedback')} />
													</MenuItem>
												</>
											)}
											{((goalType === 'okr' && okr?.isAnyFeedback) || (goalType === 'kr' && kr.isAnyFeedback)) && (
												<MenuItem
													key={'read-feedback-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, reqType: 2, okr, kr, goalType, goalId });
													}}
												>
													<ListItemIcon>
														<ViewFeedback />
													</ListItemIcon>
													<ListItemText primary={t('menuItemReadFeedback')} />
												</MenuItem>
											)}
											<MenuItem
												key={'req-one-on-one-okr'}
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
												}}
											>
												<ListItemIcon>
													<RequestOneOnOneIcon />
												</ListItemIcon>
												<ListItemText primary={t('requestOnetoOne')} />
											</MenuItem>

											<MenuItem
												key={'delete-all'}
												onClick={(e: any) => {
													setAnchorEl(null);
													setOpenMenu(false);
													handleDeleteOkr(e, okr, kr, type);
												}}
											>
												<ListItemIcon>
													<DeleteIcon />
												</ListItemIcon>
												<ListItemText primary={t('delete')} />
											</MenuItem>
										</>
									) : (
										<></>
									)}

									{currentUser &&
										!peopleMap &&
										!alignmentMap &&
										userDetail.employeeId !== currentUser.employeeId && [
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 5, okr, kr, goalType, goalId });
												}}
											>
												<ListItemIcon>
													<GiveFeedbackIcon />
												</ListItemIcon>
												<ListItemText primary={t('menuItemGiveFeedback')} />
											</MenuItem>,
											<MenuItem
												onClick={() => {
													setAnchorEl(null);
													setOpenMenu(false);
													setFeedback({ open: true, reqType: 4, okr, kr, goalType, goalId });
												}}
											>
												<ListItemIcon>
													<RequestOneOnOneIcon />
												</ListItemIcon>
												<ListItemText primary={t('requestOnetoOne')} />
											</MenuItem>,
										]}
									{!isLocked &&
									!currentUser &&
									!alignmentMap &&
									!peopleMap &&
									(okr?.krStatusId === Enums.KR_STATUS_PENDING || keyData?.krStatusId === Enums.KR_STATUS_PENDING)
										? [
												<MenuItem
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'accept', KRType);
													}}
													key={'accept-okr'}
												>
													<ListItemIcon>
														<AcceptIcon />
													</ListItemIcon>
													<ListItemText primary={t('accept')} />
												</MenuItem>,
												<MenuItem
													key={'decline-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleAcceptDeclineClick(true, okr, kr, 'decline', KRType);
													}}
												>
													<ListItemIcon>
														<DeclineIcon />
													</ListItemIcon>
													<ListItemText primary={t('decline')} />
												</MenuItem>,
												<MenuItem
													key={'req-one-on-one-okr'}
													onClick={() => {
														setAnchorEl(null);
														setOpenMenu(false);
														setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
													}}
												>
													<ListItemIcon>
														<RequestOneOnOneIcon />
													</ListItemIcon>
													<ListItemText primary={t('requestOnetoOne')} />
												</MenuItem>,
										  ]
										: !directReports &&
										  !currentUser &&
										  !peopleMap &&
										  !alignmentMap &&
										  okr?.goalStatusId !== Enums.GOAL_STATUS_DRAFT
										? [
												((goalType === 'okr' && !okr?.isLastStatusDraft) ||
													(goalType === 'kr' && !kr?.isLastStatusDraft)) && (
													<MenuItem
														key={'req-feedback-okr'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															setFeedback({ open: true, reqType: 1, okr, kr, goalType, goalId });
														}}
													>
														<ListItemIcon>
															<AskFeedbackIcon />
														</ListItemIcon>
														<ListItemText primary={t('requestFeedback')} />
													</MenuItem>
												),
												((goalType === 'okr' && okr?.isAnyFeedback) || (goalType === 'kr' && kr.isAnyFeedback)) && (
													<MenuItem
														key={'read-feedback-okr'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															setFeedback({ open: true, reqType: 2, okr, kr, goalType, goalId });
														}}
													>
														<ListItemIcon>
															<ViewFeedback />
														</ListItemIcon>
														<ListItemText primary={t('menuItemReadFeedback')} />
													</MenuItem>
												),
												((goalType === 'okr' && !okr?.isLastStatusDraft) ||
													(goalType === 'kr' && !kr?.isLastStatusDraft)) && (
													<MenuItem
														key={'req-one-on-one-kr-okr'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															setFeedback({ open: true, reqType: 3, okr, kr, goalType, goalId });
														}}
													>
														<ListItemIcon>
															<RequestOneOnOneIcon />
														</ListItemIcon>
														<ListItemText primary={t('requestOnetoOne')} />
													</MenuItem>
												),
												!isLocked && (
													<MenuItem
														key={'delete-okr'}
														onClick={(e: any) => {
															setAnchorEl(null);
															setOpenMenu(false);
															handleDeleteOkr(e, okr, kr, type);
														}}
													>
														<ListItemIcon>
															<DeleteIcon />
														</ListItemIcon>
														<ListItemText primary={t('delete')} />
													</MenuItem>
												),
										  ]
										: !isLocked &&
										  !peopleMap &&
										  !directReports &&
										  !alignmentMap &&
										  !currentUser && (
												<MenuItem
													key={'delete-all'}
													onClick={(e: any) => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleDeleteOkr(e, okr, kr, type);
													}}
												>
													<ListItemIcon>
														<DeleteIcon />
													</ListItemIcon>
													<ListItemText primary={t('delete')} />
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
					userDetail={userDetail}
					currentUser={currentUser}
					alignmentMap={alignmentMap}
					{...{ ...props, type: feedback.goalType }}
				/>
			)}

			{keyRes && (
				<KeyResultAttributes
					open={keyRes}
					keyData={keyData}
					handleDrawerClose={handleDrawerClose}
					isKRAttributeUpdated={true}
					krAttrDateError={krAttrDateError}
					keyAttribute={keyAttribute}
					setKRAttrDateError={setKRAttrDateError}
					goalDetail={goalDetail}
					{...props}
				/>
			)}
		</Fragment>
	);
};
