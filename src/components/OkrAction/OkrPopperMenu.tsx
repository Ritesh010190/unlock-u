import React, { Fragment, useEffect, useState } from 'react';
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
import { USER_VIEW } from '../../config/app-url';
import { SettingsIcon } from '../../config/svg/MyGoalSvg';
import { KeyResultAttributes } from '../V2/Goals/KeyResult/KeyResultAttributes';

export const OkrPopperMenu: React.FC<any> = (props) => {
	console.log(props);
	const {
		t,
		okr,
		kr,
		type,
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
		setKeyRes,
		setKeyAttribute,
		keyAttribute,
		handleKRClick
	} = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const keyData = type === 2 || type === 4 ? kr : okr;
	const goalId = type === 1 ? okr?.goalObjectiveId || okr?.objectiveId : keyData?.goalKeyId || keyData?.krId;
	const goalType = type === 2 || type === 4 ? 'kr' : 'okr';

	const userDetail: any = getUserDetails();
	const [currentUser, setCurrentUser] = useState<any>(getCurrentUserDetails());
	// const [keyRes, setKeyRes] = useState<boolean>(false);
	// const [keyAttribute, setKeyAttribute] = useState<any>({});

	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [isUpdated, setIsUpdated] = useState<Boolean>(false);

	// useEffect(() => {
	// 	if (okr && listOkrResult && listOkrResult.myGoalOkrResponses && kr) {
	// 		debugger
	// 		let currentORK = listOkrResult.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okr.objectiveId);
	// 		if (currentORK.length > 0) {
	// 			let getKR = currentORK[0].myGoalsDetails.filter((kr: any) => kr.goalObjectiveId === kr.krId);
	// 			setKeyAttribute(getKR[0]);
	// 			setGoalDetail((prev: any) => ({
	// 				...prev,
	// 				okr: currentORK[0],
	// 				kr: getKR[0],
	// 				actionType: 'editKR',
	// 				showAttributeDrawer: true,
	// 			}))
	// 		}
	// 	}
	// }, [keyRes]);

	// const handleClickKR = () => {
	// }
	const handleClickKR = (krObj: any, okrObj: any) => {
		if (okr && listOkrResult && listOkrResult.myGoalOkrResponses && kr) {
			debugger
			let currentORK = listOkrResult.myGoalOkrResponses.filter((item: any) => item.goalObjectiveId === okr.objectiveId);
			if (currentORK.length > 0) {
				let getKR = currentORK[0].myGoalsDetails.filter((kr: any) => kr.goalObjectiveId === kr.krId);
				setKeyAttribute(getKR[0]);
				// setGoalDetail((prev: any) => ({
				// 	...prev,
				// 	okr: currentORK[0],
				// 	kr: getKR[0],
				// 	actionType: 'editKR',
				// 	showAttributeDrawer: true,
				// }))
				setKeyRes(true)
			}
		}
		
	}

	const handleDrawerClose = async (_event: any, type: String) => {
		if (type === 'close') {
			setKeyRes(false);
		}
	};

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
											{((goalType === 'okr' && !okr?.isLastStatusDraft) ||
												(goalType === 'kr' && !kr?.isLastStatusDraft)) && (
													<>
														<MenuItem
															key={'req-feedback-okr2'}
															onClick={(e) => {
																handleKRClick(e, kr, okr);
																setAnchorEl(null);
																// handleClickKR(kr, okr);
																// setKeyRes(true);
															}}
														>
															<ListItemIcon>
																<SettingsIcon />
															</ListItemIcon>
															<ListItemText primary={t('KrAttributeText')} />
														</MenuItem>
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
										: !currentUser && !peopleMap && !alignmentMap && okr?.goalStatusId !== Enums.GOAL_STATUS_DRAFT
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
					setIsUpdated={setIsUpdated}
					krAttrDateError={krAttrDateError}
					keyAttribute={keyAttribute}
					setKRAttrDateError={setKRAttrDateError}
					goalDetail={goalDetail}
					// loader={krLoader}
					// loader={krLoader}
					{...props}
				/>
			)}
		</Fragment>
	);
};
