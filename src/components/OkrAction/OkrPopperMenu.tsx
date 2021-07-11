import React, { Fragment, useEffect, useState } from 'react';
import moment from 'moment';
import {
	Box,
	ClickAwayListener,
	Grow,
	ListItemIcon,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
} from '@material-ui/core';
import {
	KebabIcon,
	AcceptIcon,
	DeclineIcon,
	DeleteIcon,
	ViewPeopleOkrIcon,
	NudgeTeamIcon,
	AlignmentMapIcon,
} from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import { Enums } from '../../config/enums';
import Feedback from '../Feedback';
import { getCurrentUserDetails, getFullName, getUserDetails } from '../../config/utils';
import {
	AskFeedbackIcon,
	GiveFeedbackIcon,
	RequestOneOnOneIcon,
	ViewFeedback,
} from '../../config/svg/PersonalFeedbackSvg';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { ALIGNMENTMAPS, PEOPLEMAPS, USER_VIEW } from '../../config/app-url';
import { DollarIcon, EuroIcon, PoundIcon, RupeeIcon, SettingsIcon, YenIcon } from '../../config/svg/MyGoalSvg';
import { KeyResultAttributes } from '../V2/Goals/KeyResult/KeyResultAttributes';
import AlertDialog from '../Common/Dialog';
import { useSnackbar } from 'notistack';
import PersonalFeedbackDrawer from '../PersonalFeedback/PersonalFeedbackDrawer';
import { OKRDrawer } from '../Common/OKRDrawer';
import { AddContributorDetail } from '../V2/Goals/KeyResult/AddContributorDetail';

export const OkrPopperMenu: React.FC<any> = (props) => {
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
		goalDetail,
		keyRes,
		keyAttribute,
		handleKRClick,
		handleDrawerClose,
		handleKebabClick,
		directReports,
		openSettingsDrawer,
		giveFeedbackStatus,
		askFeedbackStatus,
		feedbackOneOnOneStatus,
	} = props;
	const { enqueueSnackbar } = useSnackbar();
	const year = getLocalStorageItem('currentYear') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const selectedYear = getLocalStorageItem('year') || year;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const keyData = type === 2 || type === 4 ? kr : okr;
	const goalId = type === 1 ? okr?.goalObjectiveId || okr?.objectiveId : keyData?.goalKeyId || keyData?.krId;
	const goalType = type === 2 || type === 4 ? 'kr' : 'okr';
	const [modalProps, setModalProps] = useState({
		open: false,
		type: '',
		message: '',
		module: '',
		details: { employeeId: 0 },
		actionType: '',
	});

	const userDetail: any = getUserDetails();
	const [currentUser, setCurrentUser] = useState<any>(getCurrentUserDetails());
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [modalOpen, setModalOpen] = useState(false);

	useEffect(() => {
		// if (giveFeedbackStatus === 'success' || askFeedbackStatus === 'success' || feedbackOneOnOneStatus === 'success') {
		// 	console.log('===91=====', giveFeedbackStatus, askFeedbackStatus, feedbackOneOnOneStatus);
		// 	setFeedback({ type: 0, open: false });
		// 	handleClose('');
		// 	props.resetFeedback();
		// }
	}, [giveFeedbackStatus, askFeedbackStatus, feedbackOneOnOneStatus]);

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
		if (event) {
			event.preventDefault();
			event.stopPropagation();
		}
		setAnchorEl(null);
		setOpenMenu(false);
		setDrawer({
			askPersonalFeedback: false,
			givePersonalFeedback: false,
			requestOneOnOne: false,
			employeeId: 0,
		});
	};

	const redirectViewOkr = async (employeeId: Number, tabName: string) => {
		props.resetOkr();
		const data = 'empId=' + employeeId;
		const resp = await props.getUserById(data);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			if (resp.data.entity) {
				setLocalStorageItem('currentUser', JSON.stringify(resp.data.entity));
				setCurrentUser(resp.data.entity);
			}
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: props.panelUsed || ALIGNMENTMAPS,
					tabToOpen: tabName,
				})
			);
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	const nudgePerson = (selectedPersonDetails: any, type: string) => {
		setModalProps({
			open: true,
			type: 'nudgeTeam',
			message: `Are you sure want to nudge to ${selectedPersonDetails.firstName} ${selectedPersonDetails.lastName}?`,
			module: 'nudgeTeam',
			details: selectedPersonDetails,
			actionType: type,
		});
	};

	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			const { employeeId } = modalProps?.details;
			const apiRequest = {
				empId: employeeId || 0,
				cycle: currentCycleId || 0,
				year: selectedYear || 0,
			};
			props
				.updateNudgePerson(apiRequest)
				.then((response: any) => {
					if (response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'success');
						}
					} else {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'error');
						}
					}
				})
				.catch((_error: any) => {
					showApiMsgs(t('internalServerError'), 'error');
				});
		}
		setModalProps({
			open: false,
			type: '',
			message: '',
			module: '',
			details: { employeeId: 0 },
			actionType: '',
		});
	};

	const showApiMsgs = (msg: any, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 2000,
		});
	};

	const [drawer, setDrawer] = useState({
		askPersonalFeedback: false,
		givePersonalFeedback: false,
		requestOneOnOne: false,
		employeeId: 0,
	});

	const openDrawer = (e: any, type: any, employeeId: number) => {
		handleClose(e);
		switch (type) {
			case 'askPersonalFeedback':
				setDrawer({
					askPersonalFeedback: true,
					givePersonalFeedback: false,
					requestOneOnOne: false,
					employeeId: employeeId,
				});
				break;
			case 'givePersonalFeedback':
				setDrawer({
					askPersonalFeedback: false,
					givePersonalFeedback: true,
					requestOneOnOne: false,
					employeeId: employeeId,
				});
				break;
			case 'requestOneOnOne':
				setDrawer({
					askPersonalFeedback: false,
					givePersonalFeedback: false,
					requestOneOnOne: true,
					employeeId: employeeId,
				});
				setModalOpen(true);
				break;
			default:
				setDrawer({
					askPersonalFeedback: false,
					givePersonalFeedback: false,
					requestOneOnOne: false,
					employeeId: employeeId,
				});
				handleClose(e);
				break;
		}
	};

	/** request 1:1 api calling */
	const handleCloseModalRequestOneOnOne = (e: any, type: any) => {
		e.preventDefault();
		e.stopPropagation();
		const { userDetail } = props;
		if (type === 1) {
			const data = {
				requestType: 4,
				requestedTo: [drawer.employeeId],
				requestedFrom: userDetail.employeeId,
				onetoOneRemark: t('thankyouFeedback'),
			};
			setModalOpen(false);
			props
				.requestOneToOnePersonalFeedback(data)
				.then((response: any) => {
					if (Boolean(response) && response.data && response.data.status === 200) {
						enqueueSnackbar(t('requestRaisedSuccessfully'), {
							variant: 'success',
							autoHideDuration: 3000,
						});
					} else {
						const responseAPI = Boolean(response) && response.data && response.data.messageList;
						const keys: any = Boolean(responseAPI) && Object.keys(responseAPI);
						const messages = Boolean(keys) && keys.length && keys.map((item: any) => responseAPI[item]);
						enqueueSnackbar(messages, {
							variant: 'error',
							autoHideDuration: 3000,
						});
					}
				})
				.catch((error: any) => {
					enqueueSnackbar(t('errorRaisingRequest'), {
						variant: 'error',
						autoHideDuration: 3000,
					});
				});
		}
		setModalOpen(false);
	};

	// ======= Add contributor  =============//
	const contributorObject = {
		employeeId: 0,
		designation: '',
		firstName: '',
		lastName: '',
		fullName: '',
		imagePath: '',
		krStatusId: 1,
		krStatusName: 'Pending',
		assignmentTypeId: 0,
		keyResult: '',
		score: 0,
		startDate: '',
		dueDate: '',
		startValue: 0,
		targetValue: 0,
		krAssignerMessage: '',
		metricName: '',
		currencyName: '',
		objectiveName: '',
	};

	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [loader, setLoader] = useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [openAddContributorDrawer, setOpenAddContributorDrawer] = useState<boolean>(false);
	const [selectedContributorDetails, setSelectedContributorDetails] = useState<any>(contributorObject);
	const [krContributorDetailDashboard, setKRContributorDetailDashboard] = useState<any>(selectedContributorDetails);
	const [objectiveKRDetails, setObjectiveKRDetails] = useState<any>({ krDetails: null, okrDetails: null });

	const handleBecomeAContributor = (kr: any, okr: any) => {
		if (okr.objectiveId > 0) {
			Promise.allSettled([props.getOkrDetail(okr.objectiveId), props.getKrDetail(kr.krId)]).then((response: any) => {
				if (response) {
					let getOKRDetail =
						Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : '';
					let getKRDetail =
						Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : '';
					if (getOKRDetail.status === 200 && getKRDetail.status === 200) {
						if (getKRDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
						} else {
							_handleBecomeAContributor(getKRDetail.data.entity, getOKRDetail.data.entity);
						}
					}
				}
			});
		}
	};
	const _handleBecomeAContributor = async (krDetails: any, okrDetails: any) => {
		setObjectiveKRDetails({ krDetails: krDetails || null, okrDetails: okrDetails || null });

		const { objectiveName } = okrDetails;
		const {
			assignmentTypeId,
			startDate,
			dueDate,
			keyDescription,
			score,
			startValue,
			targetValue,
			currencyId,
			metricId,
			goalKeyId,
			source,
		} = Boolean(krDetails) ? krDetails : okrDetails;
		const selectedUser = getUserDetails();
		let sourceType = Enums.TWO;
		let goalId = okrDetails?.goalObjectiveId ? okrDetails?.goalObjectiveId : 0;
		const sourceId = source && source > 0 ? source : goalKeyId || 0;
		const apiData = `sourceType=${sourceType}&sourceId=${sourceId}&employeeId=${selectedUser.employeeId}`;
		const resp = await props.checkAlignStatus(apiData);
		const { entity } = resp.data;
		if (entity && entity?.isAligned === false) {
			setSelectedContributorDetails({
				...selectedContributorDetails,
				...selectedUser,
				goalObjectiveId: goalId,
				goalStatusId: okrDetails?.goalStatusId || Enums.TWO,
				goalTypeId: okrDetails?.goalTypeId,
				krStatusId: Enums.TWO,
				krStatusName: 'Pending',
				assignmentTypeId: assignmentTypeId || Enums.TWO,
				keyResult: keyDescription || '',
				score: score || Enums.ZERO,
				startDate: startDate || '',
				dueDate: dueDate || '',
				startValue: startValue || Enums.ZERO,
				targetValue: targetValue || Enums.ZERO,
				message: '',
				metricName: '',
				currencyName: '',
				objectiveName: objectiveName || '',
				currencyId: currencyId || Enums.ZERO,
				metricId: metricId || Enums.ZERO,
				goalKeyId: goalKeyId || Enums.ZERO,
				isAddedNew: true,
			});
			setAddContributorAnchorEl(null);
			setAddContributorOpen(false);
			setOpenAddContributorDrawer(true);
		} else if (entity?.isAligned && entity?.alignStatus) {
			if (entity?.alignStatus === Enums.ONE) {
				//Pending
				enqueueSnackbar(`${t('pendingUserMessage')}`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			} else if (entity?.alignStatus === Enums.THREE) {
				//Declined
				enqueueSnackbar(`${t('declinedUserMessage')}`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			} else {
				enqueueSnackbar(`${getFullName(selectedUser)} ${t('alreadyAlign')}`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			}
		} else {
			enqueueSnackbar(`${getFullName(selectedUser)} ${t('alreadyAlign')}`, {
				variant: 'info',
				autoHideDuration: 3000,
			});
		}
	};

	const handleAddContributor = (event: any, type: String) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'close') {
			setKRAttrDateError(defaultKRDateError);
			setOpenAddContributorDrawer(false);
		}
	};

	const getCurrencyIcon = (currencyName: String) => {
		switch (currencyName) {
			case 'Dollar':
				return <DollarIcon />;
			case 'Euro':
				return <EuroIcon />;
			case 'Rupee':
				return <RupeeIcon />;
			case 'Yen':
				return <YenIcon />;
			case 'Pound':
				return <PoundIcon />;
			default:
				break;
		}
	};

	const onSaveBecomeContributorClick = async (event: any, contributorDetail: any) => {
		event.preventDefault();
		event.stopPropagation();
		setLoader(true);
		setSnackbarProps({});
		if (contributorDetail) {
			const krDetails = {
				goalKeyId: contributorDetail.goalKeyId,
				goalObjectiveId: contributorDetail.goalObjectiveId || Enums.ZERO,
				employeeId: contributorDetail.employeeId,
				startDate: contributorDetail.startDate,
				goalStatusId: contributorDetail.goalStatusId,
				goalTypeId: Enums.TWO,
				score: contributorDetail.score,
				keyDescription: contributorDetail.keyResult,
				dueDate: contributorDetail.dueDate,
				krStatusId: contributorDetail.krStatusId,
				currentValue: 0,
				targetValue: contributorDetail.targetValue,
				assignmentTypeId: contributorDetail.assignmentTypeId,
				krAssignerMessage: contributorDetail.krAssignerMessage,
				startValue: contributorDetail.startValue,
				metricId: contributorDetail.metricId,
				currencyId: contributorDetail.currencyId,
				ObjectiveCycleId: currentCycleId,
			};

			const response = await props.becomeContributor(krDetails);
			if (response && response.data && response.data.status === Enums.STATUS_SUCCESS) {
				setSnackbarProps({ show: true, message: t('addedAsContributor'), variant: 'success' });
				setLoader(false);
				setOpenAddContributorDrawer(false);
				setObjectiveKRDetails({ krDetails: null, okrDetails: null });
			}
		}
	};

	const onSaveContributorDetailClick = async (event: any, contributorDetail: any) => {
		event.preventDefault();
		event.stopPropagation();
		setLoader(true);
		setSnackbarProps({});
		if (contributorDetail) {
			let krDetails =
				objectiveKRDetails && objectiveKRDetails.krDetails
					? objectiveKRDetails.krDetails
					: objectiveKRDetails.okrDetails;
			krDetails = { ...krDetails, contributors: [contributorDetail] };
			const response = await props.updateKrAttributes(krDetails);
			if (response && response.data && response.data.status === Enums.STATUS_SUCCESS) {
				setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
				setLoader(false);
				setOpenAddContributorDrawer(false);
				setKRAttrDateError(defaultKRDateError);
				setObjectiveKRDetails({ krDetails: null, okrDetails: null });
			}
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
									{peopleMap && [
										<MenuItem
											onClick={() => {
												setAnchorEl(null);
												setOpenMenu(false);
												redirectViewOkr(okr.employeeId, 'peopleView');
											}}
										>
											<ListItemIcon>
												<ViewPeopleOkrIcon />
											</ListItemIcon>
											<ListItemText primary={t('viewOkr')} />
										</MenuItem>,
										<MenuItem
											onClick={(event: any) => {
												event.preventDefault();
												event.stopPropagation();
												setAnchorEl(null);
												setOpenMenu(false);
												setLocalStorageItem(
													'backUrl',
													JSON.stringify({
														url: ALIGNMENTMAPS,
														tabToOpen: 'peopleView',
													})
												);
												setLocalStorageItem('currentUser', JSON.stringify(okr));

												props.history.push(PEOPLEMAPS);
												props.updateRoute(PEOPLEMAPS);
											}}
										>
											<ListItemIcon>
												<AlignmentMapIcon />
											</ListItemIcon>
											<ListItemText primary={t('alignmentMap')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												openDrawer(e, 'requestOneOnOne', okr.employeeId);
											}}
										>
											<ListItemIcon>
												<RequestOneOnOneIcon />
											</ListItemIcon>
											<ListItemText primary={t('requestOnetoOne')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												setAnchorEl(null);
												setOpenMenu(false);
												nudgePerson(okr, type);
											}}
										>
											<ListItemIcon>
												<NudgeTeamIcon />
											</ListItemIcon>
											<ListItemText primary={t('nudgePerson')} />
										</MenuItem>,
									]}

									{directReports && [
										okr.objectivesCount > 0 && okr.keyResultCount > 0 && (
											<MenuItem
												onClick={(e) => {
													e.preventDefault();
													e.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													redirectViewOkr(okr.employeeId, 'directReport');
												}}
											>
												<ListItemIcon>
													<ViewPeopleOkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('viewOkr')} />
											</MenuItem>
										),
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												setAnchorEl(null);
												setOpenMenu(false);
												setLocalStorageItem(
													'backUrl',
													JSON.stringify({
														url: props.panelUsed,
														tabToOpen: 'directReport',
													})
												);
												setLocalStorageItem('currentUser', JSON.stringify(okr));

												props.history.push(PEOPLEMAPS);
												props.updateRoute(PEOPLEMAPS);
											}}
										>
											<ListItemIcon>
												<AlignmentMapIcon />
											</ListItemIcon>
											<ListItemText primary={t('alignmentMap')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												setAnchorEl(null);
												setOpenMenu(false);
												nudgePerson(okr, type);
											}}
										>
											<ListItemIcon>
												<NudgeTeamIcon />
											</ListItemIcon>
											<ListItemText primary={t('nudgePerson')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												openDrawer(e, 'askPersonalFeedback', okr.employeeId);
											}}
										>
											<ListItemIcon>
												<AskFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary={t('askFeedbackPF')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												openDrawer(e, 'givePersonalFeedback', okr.employeeId);
											}}
										>
											<ListItemIcon>
												<GiveFeedbackIcon />
											</ListItemIcon>
											<ListItemText primary={t('giveFeedbackPF')} />
										</MenuItem>,
										<MenuItem
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												openDrawer(e, 'requestOneOnOne', okr.employeeId);
											}}
										>
											<ListItemIcon>
												<RequestOneOnOneIcon />
											</ListItemIcon>
											<ListItemText primary={t('requestOnetoOne')} />
										</MenuItem>,
									]}

									{alignmentMap &&
										okr.employeeId &&
										userDetail.employeeId !== okr.employeeId && [
											<MenuItem
												key='menuItemGiveFeedback'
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
											goalType === 'kr' && (kr.teamName === '' || kr.isCollaborator) && (
												<MenuItem
													key={'become-a-contributor'}
													onClick={(e) => {
														setAnchorEl(null);
														setOpenMenu(false);
														handleBecomeAContributor(kr, okr);
													}}
												>
													<ListItemIcon>
														<RequestOneOnOneIcon />
													</ListItemIcon>
													<ListItemText primary={t('becomeAContributor')} />
												</MenuItem>
											),
										]}

									{alignmentMap &&
										okr.employeeId &&
										userDetail.employeeId === okr.employeeId && [
											!isLocked &&
												goalType === 'okr' &&
												okr.objectiveType === 1 &&
												((okr.teamId && okr.owner === userDetail.employeeId) ||
													(!okr.teamId && userDetail.employeeId === okr.employeeId)) &&
												keyData?.krStatusId !== Enums.KR_STATUS_PENDING && [
													<MenuItem
														key={'key-result-attribute'}
														onClick={() => {
															setAnchorEl(null);
															setOpenMenu(false);
															openSettingsDrawer(okr);
														}}
													>
														<ListItemIcon>
															<SettingsIcon />
														</ListItemIcon>
														<ListItemText primary={t('goalAttributeText')} />
													</MenuItem>,
												],
											((!currentUser && okr?.krStatusId === Enums.KR_STATUS_PENDING) ||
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
											],

											goalType === 'kr' &&
												!isLocked &&
												!kr?.isLastStatusDraft &&
												((kr.teamId && kr.owner === userDetail.employeeId) ||
													(!kr.teamId && userDetail.employeeId === kr.employeeId)) &&
												keyData?.krStatusId !== Enums.KR_STATUS_PENDING && [
													<MenuItem
														key={'req-feedback-okr2'}
														onClick={() => {
															setAnchorEl(null);
															if (handleKRClick) {
																handleKRClick(kr, okr);
															}
															setOpenMenu(false);
														}}
													>
														<ListItemIcon>
															<SettingsIcon />
														</ListItemIcon>
														<ListItemText primary={t('KrAttributeText')} />
													</MenuItem>,
												],

											((goalType === 'okr' && !okr?.isLastStatusDraft) ||
												(goalType === 'kr' && !kr?.isLastStatusDraft)) &&
												keyData?.krStatusId !== Enums.KR_STATUS_PENDING && [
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
													</MenuItem>,
												],
											((goalType === 'okr' && okr?.isAnyFeedback) || (goalType === 'kr' && kr.isAnyFeedback)) && [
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
												</MenuItem>,
											],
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
											!isLocked &&
												keyData?.krStatusId !== Enums.KR_STATUS_PENDING && [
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
													</MenuItem>,
												],
										]}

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
												!isLocked && okr.teamId < 1 && (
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
												!isLocked && okr.teamId > 0 && userDetail.employeeId === okr.owner && (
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

			{drawer.askPersonalFeedback && (
				<PersonalFeedbackDrawer
					{...props}
					type={'askPersonalFeedback'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.askPersonalFeedback}
					loggedInUser={false}
					currentUser={{ employeeId: drawer.employeeId }}
					showPersonalFeedback={false}
					setFeedbackData={() => {}}
				/>
			)}

			{drawer.givePersonalFeedback && (
				<PersonalFeedbackDrawer
					{...props}
					type={'givePersonalFeedback'}
					openDrawer={openDrawer}
					setDrawer={setDrawer}
					open={drawer.givePersonalFeedback}
					loggedInUser={false}
					currentUser={{ employeeId: drawer.employeeId }}
					showPersonalFeedback={false}
					setFeedbackData={() => {}}
				/>
			)}

			{drawer.requestOneOnOne && modalOpen && (
				<AlertDialog
					module='oneToOne'
					message={t('requestOnToOneMsg')}
					handleCloseModal={handleCloseModalRequestOneOnOne}
					modalOpen={modalOpen}
				/>
			)}

			{openAddContributorDrawer && (
				<OKRDrawer
					drawerClassName={'okr-right-panel add-contributor-panel'}
					open={openAddContributorDrawer}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('becomeAContributor')}
					moreButton={<></>}
					handleDrawerClose={(event: any) => handleAddContributor(event, 'close')}
					handleSaveClick={(event: any) => handleAddContributor(event, 'save')}
					handleCancelClick={(event: any) => handleAddContributor(event, 'close')}
					hideDefaultButton={true}
					loader={loader}
				>
					<Fragment>
						<AddContributorDetail
							{...props}
							type={3}
							krContributorDetailDashboard={krContributorDetailDashboard}
							setKRContributorDetailDashboard={setKRContributorDetailDashboard}
							defaultKRDashboardDateError={krAttrDateError}
							onHandleCancelClick={(event: any) => handleAddContributor(event, 'close')}
							onSaveContributorDetailClick={onSaveContributorDetailClick}
							onSaveBecomeContributorClick={onSaveBecomeContributorClick}
							selectedContributorDetails={selectedContributorDetails}
							getCurrencyIcon={getCurrencyIcon}
							objectiveDetail={objectiveKRDetails.okrDetails}
							keyAttribute={
								objectiveKRDetails && objectiveKRDetails.krDetails
									? objectiveKRDetails.krDetails
									: objectiveKRDetails.okrDetails
							}
							keyData={
								objectiveKRDetails && objectiveKRDetails.krDetails
									? objectiveKRDetails.krDetails
									: objectiveKRDetails.okrDetails
							}
						/>
					</Fragment>
				</OKRDrawer>
			)}

			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
