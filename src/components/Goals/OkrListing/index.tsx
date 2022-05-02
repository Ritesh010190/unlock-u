import React, { Fragment, useEffect, useState } from 'react';
import { Box, Button, MenuItem, Select, Tooltip, Typography } from '@material-ui/core';
import clone from 'clone';
import { useSnackbar } from 'notistack';
import { OkrListingHead } from './OkrListHead';
import { DurationCycleDetailProps } from '../dataTypes';
import { CreateObjective } from '../../OkrAction/CreateAlignOkr/CreateObjective';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { NoListFound } from '../NoListFound';
import WelcomeImage from '../../../images/my-goal-bg.svg';
import { ObjectiveList } from './ObjectiveList';
import { StandaloneKrList } from './StandaloneKrList';
import { Enums } from '../../../config/enums';
import { KrAcceptAttributes } from '../../OkrAction/KrAcceptAttributes';
import { KrAddObjective } from './KrAddObjective';
import { SearchUserPopover } from '../SearchUserPopover';
import { DollarIcon, EuroIcon, PoundIcon, RupeeIcon, YenIcon } from '../../../config/svg/MyGoalSvg';
import AlertDialog from '../../Common/Dialog';
import { KrDeclineAttributes } from '../../OkrAction/KrDeclineAttributes';
import { getFullName, getUserDetails, getOkrProgressDetails } from '../../../config/utils';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { LockIcon, OrgChartIcon } from '../../../config/svg/CommonSvg';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import PersonalFeedbackMenu from '../../PersonalFeedback';
import { CreateAlignOkr } from '../../OkrAction/CreateAlignOkr';
import './style.scss';
import { CommonMessages } from '../CommonMessages';
import Feedback from '../../Feedback';
import { OkrListingTabs, OkrTabPanel } from './OkrListingTabs';
import { Dashboard } from '../../Dashboard';
import { OkrCard } from '../OkrCard';
import { DirectReportCard } from '../DirectReportCard';
import { HOME } from '../../../config/app-url';
import { AlignmentMapFilter } from '../../AlignmentMap/AlignmentMapFilter';
import { BecomeContributor } from '../../Common/assignment/BecomeContributor';
import { checkPermission } from '../../../config/rolePermission';
import { createOkrs } from '../../Admin/AdminConstant';
import { WeeklyCheckIns } from '../WeeklyCheckIns';
import OrganisationChart from '../OrganisationChart';

export const OkrListing: React.FC<any> = (props) => {
	const {
		durationCycleDetail,
		showAddGoal,
		showAddGoalForm,
		currentCycleEndDate,
		currentCycleId,
		year,
		t,
		fetchOkr,
		myGoalList,
		setMyGoalList,
		currentUser,
		setIsGoalCreated,
		saveAndEditObjectiveAndKr,
		setFormSubmit,
		formSubmit,
		isGoalCreated,
		keyDetailObject,
		goalDetailObject,
		acceptKr,
		deleteContributor,
		setGoalDetail,
		goalDetail,
		myArchiveGoalList,
		showArchiveList,
		showHideArchiveList,
		setArchiveMyGoalList,
		scrollTo,
		setHighlightGoalId,
		isTeamTabVisible,
		addAlignmentFilter,
		listOkrResult,
		cardDashboard,
		handleCardClick,
		setCardDashboard,
		currentDashboardTab,
		currentRoute,
		tabZeroOnTeamCreateObjecive,
		setTabZeroOnTeamCreateObjecive,
		getPermissionResult,
		readOnlyView,
	} = props;
	const { enqueueSnackbar } = useSnackbar();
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
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<any>({});
	const [openObjDrawer, setOpenObjDrawer] = useState<Boolean>(false);
	const [dataBeforeEdit, setDataBeforeEdit] = useState<any>();
	const [showEditLoader, setShowEditLoader] = useState<any>({ status: '', id: 0 });
	const [progressUpdated, setProgressUpdated] = useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [openAddContributorDrawer, setOpenAddContributorDrawer] = useState<boolean>(false);
	const [selectedContributorDetails, setSelectedContributorDetails] = useState<any>(contributorObject);
	const [objectiveKRDetails, setObjectiveKRDetails] = useState<any>({ krDetails: null, okrDetails: null });
	const [loader, setLoader] = useState<boolean>(false);
	const [standAloneKRDetail, setStandAloneKRDetail] = useState<any>({ actionType: '', okr: {}, kr: {} });
	const [selectedGoalDetail, setSelectedGoalDetail] = useState<any>(null);
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		type: '',
		message: '',
		module: '',
		isCancel: false,
	});
	const [isAcceptKRFormUpdated, setIsAcceptKRFormUpdated] = useState<boolean>(false);
	const [isExpandAll, setIsExpandAll] = useState<boolean>(false);
	const [objectiveModalProps, setObjectiveModalProps] = useState<any>({
		open: false,
		type: '',
		message: '',
		module: '',
		id: 0,
	});
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [isUnLockRequested, setIsUnLockRequested] = useState<Boolean>(false);
	//Select OKR Type
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [okrType, setOkrType] = useState<string>('0');
	const [openOkrType, setOpenOkrType] = useState<boolean>(false);
	const defaultKRDateError = { error: '', helperText: '', type: '' };
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [krContributorDetailDashboard, setKRContributorDetailDashboard] = useState<any>(selectedContributorDetails);
	const [becomeAContributor, setBecomeAContributor] = useState<boolean>(false);
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [isTabChanged, setIsTabChanged] = useState<boolean>(false);

	const userDetail: any = getUserDetails();
	const currentYear: any = getLocalStorageItem('year') || null;
	const [tabValue, setTabValue] = useState<Number>(0);
	const [openTeamDetails, setOpenTeamDetails] = useState<any>(null);
	const [saveActionType, setSaveActionType] = useState<any>(null);
	const [currentObjective, setCurrentObjective] = useState<any>({});
	const [selectedAssignmentTypeId, setAssignmentTypeId] = useState<any>(null);
	const [tabButtonFilter, setTabButtonFilter] = useState<String>('');
	const [isListOkrResult, setIsListOkrResult] = useState<boolean>(false);
	const [lastProgressUpdate, setLastProgressUpdate] = useState<any>({});
	const [directReportFilter, setDirectReportFilter] = useState<any>('');
	const [currentEditedObjective, setCurrentEditedObjective] = useState<any>({
		okr: null,
		kr: null,
		type: null,
		updatedDescription: null,
	});
	const [nextObjectToEdit, setNextEditedObjective] = useState<any>({
		okr: null,
		kr: null,
		type: null,
	});

	useEffect(() => {
		setTimeout(() => {
			checkRedirectToUrl();
		}, 2000);

		window.addEventListener('scroll', scrollList);
		addClassWelcome();

		const currentSearchedTeam = JSON.parse(getLocalStorageItem('currentSearchedTeam') || '{}');
		if (currentSearchedTeam && Object.keys(currentSearchedTeam).length > 0) {
			setTabValue(1);
			setSaveActionType(1);
			setLocalStorageItem('currentSearchedTeam', '{}');
		}

		return () => {
			const objHeadClass = document.getElementById('obj-header');
			objHeadClass?.classList.remove('sticky');
			window.removeEventListener('scroll', scrollList);
		};
	});

	useEffect(() => {
		backUrlNavigation();
	}, []);

	useEffect(() => {
		const notificationRedirection = JSON.parse(getLocalStorageItem('notificationRedirection') || '{}');
		if (notificationRedirection && notificationRedirection.url) {
			if (notificationRedirection.tabToOpen && notificationRedirection.tabToOpen === 'TEAMSOKR') {
				addAlignmentFilter([]);
				setTabValue(1);
			}
		}
	}, [props.location, addAlignmentFilter]);

	useEffect(() => {
		if (listOkrResult && listOkrResult?.myGoalOkrResponses?.length > 0) {
			setIsListOkrResult(true);
		}
	}, [listOkrResult]);

	//close progress if route not 'unlock-me'
	useEffect(() => {
		if (currentRoute !== 'unlock-me') {
			setLastProgressUpdate({});
			removeLocalStorageItem('lastSavedGoal');
		}
	}, [currentRoute]);

	useEffect(() => {
		if (tabZeroOnTeamCreateObjecive === true) {
			setTabValue(0);
			setTabZeroOnTeamCreateObjecive(false);
			setTimeout(function () {
				let element = document.getElementById('create-okr-card');
				if (element) {
					let topPos = element?.offsetTop;
					topPos = topPos ? topPos - 150 : 0;
					setTimeout(function () {
						window.scroll({ top: topPos, left: 0, behavior: 'smooth' });
					}, 200);
				}
			}, 200);
		}
	}, [tabZeroOnTeamCreateObjecive]);

	const backUrlNavigation = () => {
		const backUrl = JSON.parse(getLocalStorageItem('backUrl') || '{}');
		const cUrl = window.location.href.split('/');
		if (backUrl && backUrl.url && cUrl.indexOf(backUrl.url.substr(1)) > -1) {
			if (backUrl.tabToOpen && backUrl.tabToOpen === 'TEAMSOKR') {
				addAlignmentFilter([]);
				setTabValue(1);
				// execute when back to teams deatails view
				const teamDetails = JSON.parse(getLocalStorageItem('teamId') || '{}');
				if (backUrl.teamDetails && teamDetails) {
					setOpenTeamDetails(teamDetails);
				}
			} else if (backUrl.tabToOpen && backUrl.tabToOpen === 'directReport') {
				addAlignmentFilter([]);
				setTabValue(2);
			} else if (backUrl.tabToOpen && backUrl.tabToOpen === 'orgChart') {
				removeLocalStorageItem('backUrl');
				setTabValue(4);
			} else if (backUrl.tabToOpen && backUrl.tabToOpen === 'checkIn') {
				removeLocalStorageItem('backUrl');
				setTabValue(3);
			}
		}
	};

	const showActionButton = (e: any, goal: any, key: any) => {
		if (!showArchiveList) {
			const updatedList = myGoalList.map((item: any) => {
				if (lastProgressUpdate && lastProgressUpdate.goalObjectiveId === item.goalObjectiveId) {
					item[key] = false;
				} else if (item.goalObjectiveId === goal.goalObjectiveId) {
					if (item[key]) {
						item[key] = false;
					} else {
						item[key] = true;
					}
				}
				return item;
			});
			setMyGoalList(updatedList);
			if (lastProgressUpdate && lastProgressUpdate.goalObjectiveId) {
				setLastProgressUpdate({});
				removeLocalStorageItem('lastSavedGoal');
			}
		} else {
			const updatedList = myArchiveGoalList.map((item: any) => {
				if (item.goalObjectiveId === goal.goalObjectiveId) {
					if (item[key]) {
						item[key] = false;
					} else {
						item[key] = true;
					}
				}
				return item;
			});
			setArchiveMyGoalList(updatedList);
		}
	};

	const enableEdit = (goal: any, keyData: any, type: any) => {
		if (type === 1) {
			const updatedList = myGoalList.map((item: any) => {
				item.edit = false;
				item.expand = false;
				if (item.goalObjectiveId === goal.goalObjectiveId) {
					setDataBeforeEdit(clone(goal));
					item.edit = true;
					item.expand = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (type === 2) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === goal.goalObjectiveId) {
					item.edit = false;
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						keys.edit = false;
						keys.expand = false;
						if (keys.goalKeyId === keyData.goalKeyId) {
							setDataBeforeEdit(clone(keyData));
							keys.edit = true;
							keys.expand = true;
						}
						return keys;
					});
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (type === 3) {
			const updatedList = myGoalList.map((item: any) => {
				item.edit = false;
				item.expand = false;
				if (item.goalKeyId === goal.goalKeyId) {
					setDataBeforeEdit(clone(goal));
					item.edit = true;
					item.expand = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		}
	};

	const handleListAction = (e: any, goal: any, keyData: any, type: any) => {
		let editMode = myGoalList.filter((okr: any) => okr.edit || okr.myGoalsDetails.some((kr: any) => kr.edit));
		if (editMode.length) {
			setNextEditedObjective({
				okr: goal,
				kr: keyData,
				type,
			});
			return false;
		}

		enableEdit(goal, keyData, type);
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
	};

	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
	};

	const handleAcceptDrawerClose = async (event: any, type: String, orphanKRData: any) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'requestOneOnOne') {
			const { contributors } = openDrawer.kr;
			let sourceData = [];
			if (contributors) {
				sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			} else {
				const { contributors } = openDrawer.okr;
				sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			}
			setFeedback({
				open: true,
				reqType: 4,
				okr: openDrawer.okr,
				kr: openDrawer.kr,
				goalType: props.KRType === 'WithParent' ? 'kr' : 'okr',
				goalId: props.KRType === 'WithParent' ? openDrawer.okr.goalObjectiveId : openDrawer.kr.goalKeyId,
				sourceContributor: sourceData,
				declineMessage: '',
			});
		} else if (type === 'close') {
			if (isAcceptKRFormUpdated) {
				setModalProps({
					open: true,
					type: 'AcceptKR',
					message: t('unSavedItemAlert'),
					module: 'user',
				});
			} else {
				setIsAcceptKRFormUpdated(false);
				setOpenDrawer({ open: false });
				setModalProps({ open: false, type: '', message: '', module: '' });
			}
		} else {
			const apiRequest = {
				goalKeyId: orphanKRData?.goalKeyId || 0,
				goalObjectiveId: orphanKRData?.goalObjectiveId || 0,
				keyDescription: orphanKRData?.keyDescription || '',
				objectiveName: orphanKRData?.objectiveName || '',
				score: orphanKRData?.score || 0,
				startDate: orphanKRData?.startDate || new Date(),
				dueDate: orphanKRData?.dueDate || new Date(),
				krStatusId: Enums.KR_STATUS_ACCEPTED,
				importedType: orphanKRData?.importedType || 0,
				importedId: orphanKRData?.importedId || 0,
				progress: orphanKRData?.progress || 0,
				source: orphanKRData?.source || 0,
				startValue: orphanKRData?.startValue || 0,
				targetValue: orphanKRData?.targetValue || 0,
				assignmentTypeId: orphanKRData?.assignmentTypeId || 0,
				krAssignerMessage: orphanKRData?.krAssignerMessage || '',
				krAssigneeMessage: orphanKRData?.krAssigneeMessage || '',
				currencyId: orphanKRData?.currencyId || 0,
				currencyCode: orphanKRData?.currencyCode || '',
				goalStatusId: Enums.TWO,
				TeamId: orphanKRData?.TeamId ? orphanKRData?.TeamId : 0,
				IsSelf: true,
				Contributors: orphanKRData?.Contributors ? orphanKRData?.Contributors : [],
				GoalTypeId: orphanKRData?.GoalTypeId
					? orphanKRData?.GoalTypeId
					: orphanKRData.goalTypeId
					? orphanKRData.goalTypeId
					: 2,
				keyNotes: orphanKRData?.keyNotes,
				objectiveDescription: orphanKRData?.objectiveDescription,
			};
			if (orphanKRData?.GoalTypeId === 1) {
				apiRequest.IsSelf = false;
			}
			apiRequest.GoalTypeId = orphanKRData.goalTypeId ? orphanKRData.goalTypeId : 2;
			setLoader(true);
			setIsAcceptKRFormUpdated(false);
			const response = await acceptKr(apiRequest);
			setLoader(false);
			if (response && response.data.status === Enums.STATUS_SUCCESS) {
				setOpenDrawer({ open: false });
				setModalProps({ open: false, type: '', message: '', module: '' });
				enqueueSnackbar(response?.data?.messageList?.Result, {
					variant: 'success',
					autoHideDuration: 5000,
				});
				fetchOkr();
			} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
				const errorMessages = Object.values(response?.data?.messageList);
				if (errorMessages && errorMessages.length > 0) {
					errorMessages.forEach((item: any) =>
						enqueueSnackbar(item, {
							variant: 'error',
							autoHideDuration: 5000,
						})
					);
				}
			} else if (response && response.data.status === Enums.STATUS_SERVER_ERROR) {
				enqueueSnackbar(t('goalAddedFail'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		}
	};

	const resetDecline = () => {
		setFeedback({ type: 0, open: false });
		setOpenDrawer({ open: false });
		setModalProps({ open: false, type: '', message: '', module: '' });
	};
	/** handle drawer close */
	const handleDeclineDrawerClose = async (
		event: any,
		type: String,
		orphanKRData: any,
		declineMessage: any,
		okr: any,
		kr: any,
		goalId: any,
		goalType: any,
		sourceContributor: any
	) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'requestOneOnOne') {
			setFeedback({ open: true, reqType: 4, okr, kr, goalType, goalId, sourceContributor, declineMessage });
		} else if (type === 'close') {
			if (declineMessage) {
				setModalProps({
					open: true,
					type: 'DeclineKR',
					message: t('unSavedItemAlert'),
					module: 'user',
				});
			} else {
				setOpenDrawer({ open: false });
				setModalProps({ open: false, type: '', message: '', module: '' });
			}
		} else {
			const declineMessageValue = clone(declineMessage);
			const apiRequest = {
				goalKeyId: orphanKRData?.goalKeyId || 0,
				goalObjectiveId: orphanKRData?.goalObjectiveId || 0,
				keyDescription: orphanKRData?.keyDescription || '',
				objectiveName: orphanKRData?.objectiveName || '',
				score: orphanKRData?.score || 0,
				startDate: orphanKRData?.startDate || new Date(),
				dueDate: orphanKRData?.dueDate || new Date(),
				krStatusId: Enums.KR_STATUS_DECLINED,
				importedType: orphanKRData?.importedType || 0,
				importedId: orphanKRData?.importedId || 0,
				progress: orphanKRData?.progress || 0,
				source: orphanKRData?.source || 0,
				startValue: orphanKRData?.startValue || 0,
				targetValue: orphanKRData?.targetValue || 0,
				assignmentTypeId: orphanKRData?.assignmentTypeId || 0,
				krAssignerMessage: orphanKRData?.krAssignerMessage || '',
				krAssigneeMessage: declineMessageValue || '',
				currencyId: orphanKRData?.currencyId || 0,
				currencyCode: orphanKRData?.currencyCode || '',
				goalStatusId: Enums.TWO,
			};
			setLoader(true);
			const response = await acceptKr(apiRequest);
			setLoader(false);
			if (response && response.data.status === Enums.STATUS_SUCCESS) {
				setOpenDrawer({ open: false });
				setModalProps({ open: false, type: '', message: '', module: '' });
				showApiMsgs(response?.data?.messageList?.Result, 'success');
				fetchOkr();
			} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
				showErrorMsgWithObject(response);
			} else if (response && response.data.status === Enums.STATUS_SERVER_ERROR) {
				showApiMsgs(t('goalAddedFail'), 'error');
			}
		}
	};

	const handleDrawerObjOpen = (event: any) => {
		setOpenObjDrawer(true);
	};

	/** Start method for Add to Objective */
	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'AddToObjective') {
				setOpenObjDrawer(false);
				setSelectedGoalDetail(null);
				setLoader(false);
			} else if (modalProps.type === 'DeclineKR') {
				setOpenDrawer({ open: false });
			} else if (modalProps.type === 'AcceptKR') {
				setModalProps({ open: false, type: '', message: '', module: '' });
				setOpenDrawer({ open: false });
				setIsAcceptKRFormUpdated(false);
			} else if (modalProps.type === 'myGoal') {
				const data = {
					year: currentYear,
					cycle: currentCycleId,
					employeeId: userDetail.employeeId,
				};
				try {
					setModalProps({ open: false });
					const response = await props.unlockRequest(data);
					if (response.data.status === 200) {
						setIsUnLockRequested(true);
						enqueueSnackbar(response.data.messageList.unlockStatus, {
							variant: 'success',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar(t('unlockRequest'), {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				} catch (err) {
					enqueueSnackbar(t('unlockRequest'), {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} else if (modalProps.type === 'unsavedGoalDescription') {
				// when user click on Yes
				if (nextObjectToEdit.okr || nextObjectToEdit.kr) {
					enableEdit(nextObjectToEdit.okr, nextObjectToEdit.kr, nextObjectToEdit.type);
				}
				setModalProps({ open: false, type: '', message: '', module: '' });
			}
		} else if (type === 2) {
			// when user click on Cancel
			openInEditMode();
			setModalProps({ open: false, type: '', message: '', module: '' });
		} else {
			setModalProps({ open: false, type: '', message: '', module: '' });
		}
	};

	const handleDrawerObjClose = (event: any, type: String, keyData: any) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'close') {
			setLoader(false);
			if (selectedGoalDetail) {
				setModalProps({
					open: true,
					type: 'AddToObjective',
					message: t('unSavedItemAlert'),
					module: 'user',
				});
			} else {
				setOpenObjDrawer(false);
				setModalProps({ open: false, type: '', message: '', module: '' });
			}
		} else {
			// const selectedGoal = clone(selectedGoalDetail);
			setLoader(true);
			setSelectedGoalDetail(null);
			// setOpenObjDrawer(false);
			// setModalProps({ open: false, type: '', message: '', module: '' });
		}
	};

	const onHandleSelectGoal = (event: any, item: any) => {
		event.preventDefault();
		event.stopPropagation();
		setSelectedGoalDetail(item);
	};

	const onHandleCreateGoalWithKR = (event: any, keyData: any) => {
		event.preventDefault();
		event.stopPropagation();
	};
	/** End method for Add to Objective */

	const reorder = (list: any, startIndex: number, endIndex: number) => {
		const result = Array.from(list);
		const [removed] = result.splice(startIndex, 1);
		// setHighlightGoalId(removed.goalObjectiveId);

		// setTimeout(() => {
		// 	setHighlightGoalId(0);
		// }, 3000);
		result.splice(endIndex, 0, removed);
		return result;
	};

	const getItemStyle = (isDragging: any, draggableStyle: any) => ({
		// styles we need to apply on draggables
		...draggableStyle,

		...(isDragging && {
			background: 'rgb(235,235,235)',
		}),
	});

	const onDragEnd = (result: any) => {
		try {
			// dropped outside the list
			if (!result.destination) {
				return;
			} else if (result.source?.index === result.destination?.index) {
				return;
			}

			const items = reorder(myGoalList, result.source.index, result.destination.index);
			const data = items.map((ele: any, index: number) => {
				const goalType = ele.assignmentTypeId === 1 ? 2 : 1;
				const goalId = ele.assignmentTypeId === 1 ? ele.goalKeyId : ele.goalObjectiveId;
				return { goalId, sequence: index, goalType, goalCycleId: currentCycleId };
			});
			props.updateSequence(data);
			setMyGoalList(items);
		} catch (e) {}
	};

	const updateTextValue = (e: any, data: any, type: number, keyData: any) => {
		const { value } = e.target;
		let updatedList = [];

		if (type === 3) {
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalKeyId) {
					item.keyDescription = value;
				}
				return item;
			});
		} else if (type === 2) {
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === keyData.goalKeyId) {
							keys.keyDescription = value;
						}
						return keys;
					});
				}
				return item;
			});
		} else if (type === 1) {
			// data.objectiveName = value;
			updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					item.objectiveName = value;
				}
				return item;
			});
		}

		setMyGoalList(updatedList);
	};

	const showApiMsgs = (msg: any, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 2000,
		});
	};

	const showErrorMsgWithObject = (response: any) => {
		try {
			const errorMessages = Object.values(response?.data?.messageList);
			if (errorMessages && errorMessages.length > 0) {
				errorMessages.forEach((item: any) =>
					enqueueSnackbar(item, {
						variant: 'error',
						autoHideDuration: 5000,
					})
				);
			}
		} catch (e) {}
	};

	/** edit text for objective, key result and standalone */
	const updateName = async (e: any, okr: any, type: number, kr: any, value: any) => {
		if (value && value.trim() !== '') {
			if (type === 1) {
				setShowEditLoader({ status: 'pending', id: okr.goalObjectiveId });
				const data = { goalId: okr.goalObjectiveId, goalType: 1, description: value, dueDate: okr.dueDate };
				const resp = await props.updateGoalAndKrName(data);
				if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
					showApiMsgs(resp?.data?.messageList?.goal, 'success');
					const updatedList = myGoalList.map((item: any) => {
						if (item.goalObjectiveId === okr.goalObjectiveId) {
							item.edit = false;
							item.objectiveName = value;
						}
						return item;
					});

					setMyGoalList(updatedList);
					setShowEditLoader({ status: '', id: 0 });
				}
			} else if (type === 2) {
				setShowEditLoader({ status: 'pending', id: kr.goalKeyId });
				const data = { goalId: kr.goalKeyId, goalType: 2, description: value, dueDate: kr.dueDate };
				const resp = await props.updateGoalAndKrName(data);
				if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
					showApiMsgs(resp?.data?.messageList?.goal, 'success');
					const updatedList = myGoalList.map((item: any) => {
						if (item.goalObjectiveId === okr.goalObjectiveId) {
							item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
								if (keys.goalKeyId === kr.goalKeyId) {
									keys.edit = false;
									keys.keyDescription = value;
								}
								return keys;
							});
						}
						return item;
					});
					setMyGoalList(updatedList);
					setShowEditLoader({ status: '', id: 0 });
				}
			} else if (type === 3) {
				setShowEditLoader({ status: 'pending', id: okr.goalKeyId });
				const data = { goalId: okr.goalKeyId, goalType: 2, description: value, dueDate: okr.dueDate };
				const resp = await props.updateGoalAndKrName(data);
				if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
					showApiMsgs(resp?.data?.messageList?.goal, 'success');
					const updatedList = myGoalList.map((item: any) => {
						if (item.goalKeyId === okr.goalKeyId) {
							item.edit = false;
							item.keyDescription = value;
						}
						return item;
					});

					setMyGoalList(updatedList);
					setShowEditLoader({ status: '', id: 0 });
				}
			}
		} else {
			showApiMsgs(t('blankValueText'), 'error');
		}
	};

	const updateProgress = async (
		goalKeyId: number,
		assignmentTypeId: number,
		value: number,
		year: number,
		okr?: any
	) => {
		const selectedYear = getLocalStorageItem('year') || year;
		setShowEditLoader({ status: 'pending', id: goalKeyId });
		const data = { goalKeyId: goalKeyId, currentValue: value, year: selectedYear };
		const resp = await props.updateKrProgressValue(data);
		if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
			// if (okr?.expand) {
			// 	setLocalStorageItem('lastSavedGoal', JSON.stringify(okr));
			// 	setLastProgressUpdate(okr);
			// }
			const respData = resp?.data?.entity;
			const { employeeId, score, updatedOn, currentValue, metricId, currencyId } = respData;
			let newScore = 0;
			if (respData?.score) {
				newScore = respData.score < 0 ? 0 : respData.score > 100 ? 100 : respData.score;
			}
			//==== update Progress
			let goalData = { goalObjectiveId: 0, myGoalsDetails: [] };
			let updatedList = [];
			if (assignmentTypeId === 1) {
				updatedList = myGoalList.map((item: any) => {
					if (item.goalKeyId === goalKeyId) {
						goalData = item;
						item.currentValue = value;
						item.krStatusId = Enums.KR_STATUS_ACCEPTED;
						item.keyProgressTime = Boolean(respData.updatedOn) ? respData.updatedOn : item.keyProgressTime;
						item.score = newScore;
						// item.goalStatusId = respData.goalStatusId;
						// item.okrProgress = 4;
						item.contributors =
							item?.contributors && item?.contributors.length > 0
								? item.contributors.map((member: any) => {
										if (member.employeeId === employeeId) {
											member.contributorsContribution = score;
											member.updatedOn = updatedOn;
										}
										return member;
								  })
								: [];
					}
					return item;
				});
			} else {
				const updatedKrList = myGoalList.map((item: any) => {
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === goalKeyId) {
							goalData = item;
							keys.currentValue = value;
							item.krStatusId = Enums.KR_STATUS_ACCEPTED;
							keys.keyProgressTime = Boolean(respData.updatedOn) ? respData.updatedOn : keys.keyProgressTime;
							keys.score = newScore;
							// item.goalStatusId = respData.goalStatusId;
							keys.contributors =
								keys?.contributors && keys?.contributors.length > 0
									? keys.contributors.map((member: any) => {
											if (member.employeeId === employeeId) {
												member.contributorsContribution = score;
												member.updatedOn = updatedOn;
												member.currentValue = currentValue;
												member.metricId = metricId;
												member.currencyId = currencyId;
											}
											return member;
									  })
									: [];
						}
						return keys;
					});
					return item;
				});
				const getKeyPercentage = goalData.myGoalsDetails.map((keys: any) => keys.score);
				const percentageKeys = getKeyPercentage.reduce((sum, keys) => sum + keys);
				const progressionScore = parseInt(percentageKeys) / goalData.myGoalsDetails.length;

				updatedList = updatedKrList.map((item: any) => {
					if (item.goalObjectiveId === goalData.goalObjectiveId) {
						item.score = Math.round(progressionScore);
						let { okrProgress } = getOkrProgressDetails({
							value: item.score,
							dueDate: item.dueDate,
						});
						item.okrProgress = okrProgress;
						item.goalProgressTime = Boolean(respData.updatedOn) ? respData.updatedOn : item.goalProgressTime;
					}
					return item;
				});
			}

			props.filterMyOkr(updatedList);
			setShowEditLoader({ status: '', id: 0 });

			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getDashboardProgress(data, true);
			props.getDeltaScore(data, false);
			setProgressUpdated(true);
		} else {
			setShowEditLoader({ status: '', id: 0 });
		}
	};

	const openInEditMode = (closeMode: boolean = false) => {
		let okr = currentEditedObjective.okr;
		let kr = currentEditedObjective.kr;
		let objType = currentEditedObjective.type;
		let updatedDescription = currentEditedObjective.updatedDescription;
		if (objType === 1) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === dataBeforeEdit.goalObjectiveId) {
					item.objectiveName = (!closeMode && updatedDescription) || dataBeforeEdit.objectiveName;
					item.edit = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (objType === 2) {
			const updatedList = myGoalList.map((item: any) => {
				if (okr && item.goalObjectiveId === okr.goalObjectiveId) {
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === kr.goalKeyId) {
							keys.keyDescription = updatedDescription || dataBeforeEdit.keyDescription;
							keys.edit = true;
						}
						// setDataBeforeEdit({ ...keys });
						return keys;
					});
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (objType === 3) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalKeyId === dataBeforeEdit.goalKeyId) {
					item.keyDescription = (!closeMode && updatedDescription) || dataBeforeEdit.keyDescription;
					item.edit = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		}
	};

	const handleClickInputAway = (e: any, okr: any, type: number, kr: any, textValue: any, showAlert: boolean = true) => {
		if (
			showAlert &&
			((type === 1 && textValue !== dataBeforeEdit.objectiveName) ||
				(type === 2 && textValue !== dataBeforeEdit.keyDescription))
		) {
			setCurrentEditedObjective({ okr, kr, type, updatedDescription: textValue });
			setModalProps({
				open: true,
				type: 'unsavedGoalDescription',
				message: t('unSavedItemAlert'),
				module: 'user',
			});
			setNextEditedObjective({
				okr: null,
				kr: null,
				type: null,
			});
		}
		if (nextObjectToEdit.okr || nextObjectToEdit.kr) {
			enableEdit(nextObjectToEdit.okr, nextObjectToEdit.kr, nextObjectToEdit.type);
			// return;
		}
		if (type === 1) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === dataBeforeEdit.goalObjectiveId) {
					item.objectiveName = dataBeforeEdit.objectiveName;
					item.edit = false;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else if (type === 2) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalObjectiveId === okr.goalObjectiveId) {
					item.myGoalsDetails = item.myGoalsDetails.map((keys: any) => {
						if (keys.goalKeyId === kr.goalKeyId) {
							keys.keyDescription = dataBeforeEdit.keyDescription;
							keys.edit = false;
						}
						return keys;
					});
				}
				return item;
			});

			setMyGoalList(updatedList);
		} else if (type === 3) {
			const updatedList = myGoalList.map((item: any) => {
				if (item.goalKeyId === dataBeforeEdit.goalKeyId) {
					item.keyDescription = dataBeforeEdit.keyDescription;
					item.edit = false;
				}
				return item;
			});
			setMyGoalList(updatedList);
		}
	};

	const showGoalAndKrAttribute = (e: any, okr: any, kr: any, type: any, key: number) => {
		showAddGoalForm(false);
		if (type === 1) {
			const updatedOkr =
				okr && okr?.contributors && okr?.myGoalsDetails
					? {
							...okr,
							contributors: okr.contributors.filter(
								(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
							),
							myGoalsDetails:
								okr?.myGoalsDetails.length > 0
									? okr?.myGoalsDetails.map((item: any) => {
											let isContributor = false;
											if (item.contributors && item.contributors.length > 0) {
												item.contributors.forEach((item: any) => {
													if (item.employeeId === userDetail?.employeeId) {
														isContributor = true;
													}
												});
											}
											return {
												...item,
												isContributorOnly:
													okr.owner !== userDetail?.employeeId && okr.goalTypeId === 1 && isContributor,
												contributors: item.contributors.filter(
													(items: any) => !items.isSource && items.employeeId !== userDetail.employeeId
												),
											};
									  })
									: [],
					  }
					: okr;
			setGoalDetail({ actionType: 'editGoal', okr: updatedOkr, showAttributeDrawer: true });
		} else {
			const updatedOkr =
				okr && okr?.contributors && okr?.myGoalsDetails
					? {
							...okr,
							contributors: okr.contributors.filter(
								(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
							),
							myGoalsDetails:
								okr?.myGoalsDetails.length > 0
									? okr?.myGoalsDetails.map((item: any) => {
											let isContributor = false;
											if (item.contributors && item.contributors.length > 0) {
												item.contributors.forEach((item: any) => {
													if (item.employeeId === userDetail?.employeeId) {
														isContributor = true;
													}
												});
											}
											return {
												...item,
												isContributorOnly:
													okr.owner !== userDetail?.employeeId && okr.goalTypeId === 1 && isContributor,
												contributors: item.contributors.filter(
													(items: any) => !items.isSource && items.employeeId !== userDetail.employeeId
												),
											};
									  })
									: [],
					  }
					: okr;

			let isContributor = false;
			if (kr && kr.contributors && kr.contributors.length > 0) {
				kr.contributors.forEach((item: any) => {
					if (item.employeeId === userDetail?.employeeId) {
						isContributor = true;
					}
				});
			}
			const updatedKr =
				kr && kr?.contributors && kr?.contributors.length
					? {
							...kr,
							isContributorOnly: okr.owner !== userDetail?.employeeId && isContributor,
							contributors: kr.contributors.filter(
								(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
							),
					  }
					: kr;
			setGoalDetail({
				actionType: key === 1 ? 'addNewKr' : 'editKR',
				okr: updatedOkr,
				kr: updatedKr,
				showAttributeDrawer: true,
			});
		}
	};

	const showAddToObjective = (e: any, okr: any, kr: any, type: any) => {
		setStandAloneKRDetail({ actionType: 'assignGoal', okr, kr });
		handleDrawerObjOpen(e);
	};

	const handleBecomeAContributorClick = async (event: any, krDetails: any, okrDetails: any) => {
		setObjectiveKRDetails({ krDetails: krDetails || null, okrDetails: okrDetails || null });
		setCustomStyle(false);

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
			setBecomeAContributor(true);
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

	const handleAddUserClick = (event: any, krDetails: any, okrDetails: any) => {
		setObjectiveKRDetails({ krDetails: krDetails || null, okrDetails: okrDetails || null });
		setCustomStyle(false);
		setAddContributorAnchorEl(addContributorAnchorEl ? null : event.currentTarget);
		setAddContributorOpen(true);
		setBecomeAContributor(false);
		setCurrentObjective(krDetails);
	};

	const getListing = () => {
		return (
			<>
				{(props.listOkrResult &&
					props.listOkrResult.myGoalOkrResponses &&
					props.listOkrResult.myGoalOkrResponses.length > 0) ||
				(showArchiveList && myArchiveGoalList && myArchiveGoalList.length > 0) ? (
					<Fragment>
						{showArchiveList && myArchiveGoalList.length > 0
							? getListHeader()
							: props.listOkrSuccess === 'success' || props.listOkrSuccess === 'pending'
							? getListHeader()
							: ''}
						<DragDropContext onDragEnd={onDragEnd}>
							<Droppable droppableId='list'>
								{(provided: any) => (
									<div ref={provided.innerRef} {...provided.droppableProps}>
										<Box className='my-obj-listing'>
											{showArchiveList && myArchiveGoalList && myArchiveGoalList.length > 0 ? (
												myArchiveGoalList.map((okr: any, index: number) => (
													<Draggable
														key={okr.assignmentTypeId === 1 ? okr.goalKeyId : okr.goalObjectiveId}
														draggableId={`draggable_${okr.goalObjectiveId}`}
														index={index}
														isDragDisabled={currentUser ? true : false}
													>
														{(provided: any, snapshot: any) => (
															<Fragment>
																{okr.assignmentTypeId === 1 ? (
																	<StandaloneKrList
																		provided={provided}
																		showActionButton={showActionButton}
																		getItemStyle={getItemStyle}
																		snapshot={snapshot}
																		okr={okr}
																		handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																		handleDateChange={handleDateChange}
																		handleKeyboardButtonClick={handleKeyboardButtonClick}
																		openCalender={openCalender}
																		updateTextValue={updateTextValue}
																		openDrawer={openDrawer}
																		setOpenDrawer={setOpenDrawer}
																		showEditLoader={showEditLoader}
																		t={t}
																		progressUpdated={progressUpdated}
																		setProgressUpdated={setProgressUpdated}
																		updateProgress={updateProgress}
																		handleAddUserClick={handleAddUserClick}
																		handleBecomeAContributorClick={handleBecomeAContributorClick}
																		{...props}
																		showAddToObjective={showAddToObjective}
																		handleDeleteOkr={handleDeleteOkr}
																		showGoalAndKrAttribute={showGoalAndKrAttribute}
																		handleListAction={handleListAction}
																		updateName={updateName}
																		handleClickInputAway={handleClickInputAway}
																		isLocked={props.listOkrResult && props.listOkrResult.isLocked}
																		currentUser={currentUser}
																		highlightGoalId={props.highlightGoalId}
																		setHighlightGoalId={setHighlightGoalId}
																		currentCycleEndDate={currentCycleEndDate}
																	/>
																) : (
																	<ObjectiveList
																		provided={provided}
																		showActionButton={showActionButton}
																		getItemStyle={getItemStyle}
																		snapshot={snapshot}
																		okr={okr}
																		handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																		handleDateChange={handleDateChange}
																		handleKeyboardButtonClick={handleKeyboardButtonClick}
																		openCalender={openCalender}
																		updateTextValue={updateTextValue}
																		handleClickInputAway={handleClickInputAway}
																		handleListAction={handleListAction}
																		updateName={updateName}
																		showGoalAndKrAttribute={showGoalAndKrAttribute}
																		showEditLoader={showEditLoader}
																		t={t}
																		updateProgress={updateProgress}
																		handleAddUserClick={handleAddUserClick}
																		handleBecomeAContributorClick={handleBecomeAContributorClick}
																		maxObjectiveId={props.maxObjectiveId}
																		highlightGoalId={props.highlightGoalId}
																		setHighlightGoalId={setHighlightGoalId}
																		addNewKeyResult={addNewKeyResult}
																		saveChanges={saveChanges}
																		handleDeleteOkr={handleDeleteOkr}
																		openDrawer={openDrawer}
																		setOpenDrawer={setOpenDrawer}
																		isLocked={props.listOkrResult && props.listOkrResult.isLocked}
																		showArchiveList={showArchiveList}
																		ObjectiveList={ObjectiveList}
																		currentCycleEndDate={currentCycleEndDate}
																		{...props}
																	/>
																)}
															</Fragment>
														)}
													</Draggable>
												))
											) : (
												<Fragment>{showArchiveList && <NoListFound showSkeleton={false} />}</Fragment>
											)}
											{!showArchiveList && myGoalList && myGoalList.length > 0 ? (
												myGoalList.map((okr: any, index: number) => (
													<Draggable
														key={okr.assignmentTypeId === 1 ? okr.goalKeyId : okr.goalObjectiveId}
														draggableId={`draggable_${okr.goalObjectiveId}`}
														index={index}
														isDragDisabled={currentUser ? true : false}
													>
														{(provided: any, snapshot: any) => (
															<Fragment>
																{okr.assignmentTypeId === 1 ? (
																	<StandaloneKrList
																		provided={provided}
																		showActionButton={showActionButton}
																		getItemStyle={getItemStyle}
																		snapshot={snapshot}
																		okr={okr}
																		handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																		handleDateChange={handleDateChange}
																		handleKeyboardButtonClick={handleKeyboardButtonClick}
																		openCalender={openCalender}
																		updateTextValue={updateTextValue}
																		openDrawer={openDrawer}
																		setOpenDrawer={setOpenDrawer}
																		showEditLoader={showEditLoader}
																		t={t}
																		updateProgress={updateProgress}
																		handleAddUserClick={handleAddUserClick}
																		handleBecomeAContributorClick={handleBecomeAContributorClick}
																		{...props}
																		showAddToObjective={showAddToObjective}
																		handleDeleteOkr={handleDeleteOkr}
																		showGoalAndKrAttribute={showGoalAndKrAttribute}
																		handleListAction={handleListAction}
																		updateName={updateName}
																		handleClickInputAway={handleClickInputAway}
																		isLocked={props.listOkrResult && props.listOkrResult.isLocked}
																		currentUser={currentUser}
																		currentCycleEndDate={currentCycleEndDate}
																	/>
																) : (
																	<ObjectiveList
																		provided={provided}
																		showActionButton={showActionButton}
																		getItemStyle={getItemStyle}
																		snapshot={snapshot}
																		okr={okr}
																		handleKREndOfMonthDateSelection={handleKREndOfMonthDateSelection}
																		handleDateChange={handleDateChange}
																		handleKeyboardButtonClick={handleKeyboardButtonClick}
																		openCalender={openCalender}
																		updateTextValue={updateTextValue}
																		handleClickInputAway={handleClickInputAway}
																		handleListAction={handleListAction}
																		updateName={updateName}
																		showGoalAndKrAttribute={showGoalAndKrAttribute}
																		showEditLoader={showEditLoader}
																		t={t}
																		progressUpdated={progressUpdated}
																		setProgressUpdated={setProgressUpdated}
																		updateProgress={updateProgress}
																		handleAddUserClick={handleAddUserClick}
																		handleBecomeAContributorClick={handleBecomeAContributorClick}
																		maxObjectiveId={props.maxObjectiveId}
																		highlightGoalId={props.highlightGoalId}
																		addNewKeyResult={addNewKeyResult}
																		saveChanges={saveChanges}
																		handleDeleteOkr={handleDeleteOkr}
																		openDrawer={openDrawer}
																		setOpenDrawer={setOpenDrawer}
																		isLocked={props.listOkrResult && props.listOkrResult.isLocked}
																		keyDetailObject={keyDetailObject}
																		setObjectiveModalProps={setObjectiveModalProps}
																		goalDetail={goalDetail}
																		setGoalDetail={setGoalDetail}
																		showApiMsgs={showApiMsgs}
																		currentUser={currentUser}
																		currentCycleEndDate={currentCycleEndDate}
																		{...props}
																		lastProgressUpdate={lastProgressUpdate}
																		setLastProgressUpdate={setLastProgressUpdate}
																	/>
																)}
															</Fragment>
														)}
													</Draggable>
												))
											) : (
												<Fragment>{!showArchiveList && <NoListFound showSkeleton={false} />}</Fragment>
											)}
										</Box>
									</div>
								)}
							</Droppable>
						</DragDropContext>
					</Fragment>
				) : props.listOkrSuccess === 'success' ? (
					<Box className='welcome-content dashboard' id='welcome-id'>
						{showAddGoal ? (
							<Fragment>
								<OkrListingHead showAddGoal={showAddGoal} />
								<NoListFound showSkeleton={true} />
							</Fragment>
						) : currentUser ? (
							<Box textAlign='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('usersGoalNoDataMsg1')}</Typography>
								<Typography>{t('usersGoalNoDataMsg2')}</Typography>
							</Box>
						) : (
							<Box textAlign='center'>
								<AnimatedIcon
									className=''
									width='516'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={WelcomeImage}
								/>
								<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
								<Typography>{t('myGoalNoDataMsg2')}</Typography>
							</Box>
						)}
					</Box>
				) : (
					<></>
				)}
			</>
		);
	};
	const onSelectedUser = async (selected: any) => {
		if (Boolean(selected) && selected.length) {
			const { objectiveName } = objectiveKRDetails && objectiveKRDetails.okrDetails;
			const { assignmentTypeId, startDate, dueDate, keyDescription, score, startValue, targetValue } =
				objectiveKRDetails && objectiveKRDetails.krDetails
					? objectiveKRDetails.krDetails
					: objectiveKRDetails.okrDetails;
			const { contributors } =
				objectiveKRDetails && objectiveKRDetails.krDetails ? objectiveKRDetails.krDetails : { contributors: [] };
			const selectedUser = selected[0];
			const isExist =
				contributors && contributors.length
					? contributors.find((item: any) => item.employeeId === selectedUser.employeeId)
					: false;
			if (isExist) {
				setSelectedContributorDetails(contributorObject);
				setAddContributorAnchorEl(null);
				setAddContributorOpen(false);
				if (isExist.krStatusId === Enums.ONE) {
					//Pending
					enqueueSnackbar(`${t('pendingUserMessage')}`, {
						variant: 'info',
						autoHideDuration: 3000,
					});
				} else if (isExist.krStatusId === Enums.THREE) {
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
				const { okrDetails, krDetails } = objectiveKRDetails;
				let sourceType = Enums.TWO;
				const details = krDetails ? krDetails : okrDetails;
				const goalKeyId = details?.goalKeyId ? details?.goalKeyId : 0;
				const sourceId = details?.source && details?.source > 0 ? details?.source : goalKeyId;
				const apiData = `sourceType=${sourceType}&sourceId=${sourceId}&employeeId=${selectedUser.employeeId}`;
				const resp = await props.checkAlignStatus(apiData);
				const { entity } = resp.data;
				if (entity && entity?.isAligned === false) {
					setSelectedContributorDetails({
						...selectedContributorDetails,
						...selectedUser,
						goalStatusId: okrDetails?.goalStatusId || Enums.TWO,
						goalTypeId: okrDetails?.goalTypeId,
						krStatusId: Enums.ONE,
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
						isAddedNew: true,
					});
					setAddContributorAnchorEl(null);
					setAddContributorOpen(false);
					setOpenAddContributorDrawer(true);
					setKRAttrDateError(defaultKRDateError);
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
			}
		} else {
			setSelectedContributorDetails(contributorObject);
		}
	};

	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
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
				goalTypeId: contributorDetail.goalTypeId ? contributorDetail.goalTypeId : Enums.TWO,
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
				objectiveName: contributorDetail.objectiveName,
				TeamId: contributorDetail?.TeamId ? contributorDetail?.TeamId : 0,
				IsSelf: true,
				Contributors: contributorDetail?.Contributors ? contributorDetail?.Contributors : [],
				GoalTypeId: contributorDetail?.GoalTypeId
					? contributorDetail?.GoalTypeId
					: contributorDetail.goalTypeId
					? contributorDetail.goalTypeId
					: 2,
			};
			if (contributorDetail.GoalTypeId === 1) {
				krDetails.IsSelf = false;
			}
			krDetails.GoalTypeId = contributorDetail.goalTypeId ? contributorDetail.goalTypeId : 2;
			const response = await props.becomeContributor(krDetails);
			if (response && response.data && response.data.status === Enums.STATUS_SUCCESS) {
				setSnackbarProps({ show: true, message: t('addedAsContributor'), variant: 'success' });
				setLoader(false);
				setOpenAddContributorDrawer(false);
				setBecomeAContributor(false);
				setObjectiveKRDetails({ krDetails: null, okrDetails: null });
				props.fetchOkr();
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
			if (selectedAssignmentTypeId !== null) {
				krDetails = { ...krDetails, assignmentTypeId: selectedAssignmentTypeId };
				if (krDetails && krDetails.contributors.length > 0) {
					krDetails.contributors[0].assignmentTypeId = selectedAssignmentTypeId;
				}
			}
			const response = await props.updateKrAttributes(krDetails);
			if (response && response.data && response.data.status === Enums.STATUS_SUCCESS) {
				setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
				setLoader(false);
				setOpenAddContributorDrawer(false);
				setKRAttrDateError(defaultKRDateError);
				setObjectiveKRDetails({ krDetails: null, okrDetails: null });
				props.fetchOkr();
			}
		}
	};

	const addNewKeyResult = (event: any, okr: any) => {
		const newList = [...myGoalList];
		const goalListIndex = myGoalList.findIndex((item: any) => item.goalObjectiveId === okr.goalObjectiveId);
		newList[goalListIndex] = { ...newList[goalListIndex], isNewKey: !newList[goalListIndex].isNewKey };
		setMyGoalList(newList);
	};

	const saveChanges = (event: any, okr: any, saveType: number) => {
		const data = okr;
		const updatedOkr =
			data && data?.contributors && data?.myGoalsDetails
				? {
						...data,
						contributors: data.contributors.filter(
							(item: any) => !item.isSource && item.employeeId !== userDetail.employeeId
						),
						myGoalsDetails:
							data?.myGoalsDetails.length > 0
								? data?.myGoalsDetails.map((item: any) => {
										return {
											...item,
											contributors: item.contributors.filter(
												(items: any) => !items.isSource && items.employeeId !== userDetail.employeeId
											),
										};
								  })
								: [],
				  }
				: data;
		updatedOkr.objectiveCycleId = currentCycleId;
		if (saveType === 2) {
			if (updatedOkr.myGoalsDetails && updatedOkr.myGoalsDetails.length > 0) {
				saveAndEditObjectiveAndKr(updatedOkr, saveType, false);
			} else {
				showApiMsgs(t('atLeast1KrMsg'), 'error');
			}
		} else if (saveType === 3) {
			saveAndEditObjectiveAndKr(updatedOkr, saveType, false);
		} else if (saveType === 1) {
			if (okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE) {
				const newList = [...myArchiveGoalList];
				const goalListIndex = myArchiveGoalList.findIndex((item: any) => item.goalObjectiveId === okr.goalObjectiveId);
				newList[goalListIndex] = { ...newList[goalListIndex], expand: !newList[goalListIndex].expand };
				setArchiveMyGoalList(newList);
			} else {
				const newList = [...myGoalList];
				const goalListIndex = myGoalList.findIndex((item: any) => item.goalObjectiveId === okr.goalObjectiveId);
				newList[goalListIndex] = { ...newList[goalListIndex], expand: !newList[goalListIndex].expand };
				setMyGoalList(newList);
			}
		}
	};

	const handleDeleteOkr = (e: any, okr: any, kr: any, type: any) => {
		const keyData = type === 2 ? kr : okr;
		const id = type === 1 || type === 5 ? okr.goalObjectiveId : keyData.goalKeyId;
		let goalType = type === 1 || type === 5 ? 1 : 2;

		let module = '';
		let message = t('deleteConfirmationForAlignment', {
			type: `${type === 5 ? t('draft') : t('keyResult')}`,
		});
		if (type === 1) {
			message = t('deleteOkrAlertMessage');
			module = 'deleteMyObjective';
		}
		if (type === 1 && okr.myGoalsDetails?.length > 0) {
			message = t('deleteOkrAlertMessageNew');
			module = 'deleteMyObjective';
		}

		if (goalType === 2) {
			const findKrLength = okr && okr.myGoalsDetails ? okr.myGoalsDetails?.length : 0;
			let hasContributor = keyData?.contributors.filter((item: any) => item.employeeId !== userDetail.employeeId);
			if (findKrLength === 1) {
				message = t('keyAlignedObjective');
			} else if (Boolean(hasContributor) && hasContributor.length > 0) {
				message = t('deleteConfirmationWithKr');
			}
		}

		setObjectiveModalProps({
			open: true,
			type: goalType,
			id,
			message,
			module: module,
		});
	};

	const fetchDashboardProgress = () => {
		const selectedYear = getLocalStorageItem('year') || year;
		if (userDetail.employeeId && currentCycleId && selectedYear) {
			const data = `empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${selectedYear}`;
			props.getDashboardProgress(data);
		}
	};

	/** Delete objective and kr api call */
	const handleCloseObjectiveModal = async (event: any, type: Number) => {
		const userDetail: any = getUserDetails();
		const dataProps = objectiveModalProps;
		const { id } = dataProps;
		const { employeeId } = userDetail;
		let message = '';
		if (type === 1) {
			if (dataProps.type !== 1) {
				message = 'Key Result';
				const data = `goalKeyId=${id}&employeeId=${employeeId}`;
				const response = await deleteContributor(data);
				if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
					showApiMsgs(t('deletedMessage', { message: `${message}` }), 'success');
					// fetchOkr();

					// get objetiveId of kr which is being deleted
					let cokr = myGoalList
						.map((okr: any) => {
							return {
								...okr,
								myGoalsDetails: okr.myGoalsDetails.filter((kr: any) => kr.goalKeyId === id),
							};
						})
						.filter((i: any) => i.myGoalsDetails.length);

					// createing object for okr / kr to extract new scores from
					let okrObj: any = {};
					const qstring = `goalObjectiveId=${cokr[0].goalObjectiveId}&goalType=1`;
					props.getObjectiveDetails(qstring).then((res: any) => {
						if (res.data.entity) {
							okrObj[res.data.entity.goalObjectiveId] = {
								objectiveName: res.data.entity.objectiveName,
								progress: res.data.entity.progress,
								score: res.data.entity.score,
								krData: {},
							};
							res.data.entity.keyDetails.forEach((kr: any) => {
								okrObj[res.data.entity.goalObjectiveId].krData[kr.goalKeyId] = kr;
							});

							// update new score in existing data and rerender
							let updatedOkr = myGoalList.map((okr: any) => {
								if (okrObj[okr.goalObjectiveId]) {
									return {
										...okr,
										score: okrObj[okr.goalObjectiveId]?.score || okr.score,
										progress: okrObj[okr.goalObjectiveId]?.progress || okr.progress,
										myGoalsDetails: okr.myGoalsDetails.filter((kr: any) => {
											if (okrObj[okr.goalObjectiveId] && okrObj[okr.goalObjectiveId].krData[kr.goalKeyId]) {
												return {
													...kr,
													score: okrObj[okr.goalObjectiveId].krData[kr.goalKeyId]?.score,
													progress: okrObj[okr.goalObjectiveId].krData[kr.goalKeyId]?.score,
												};
											}
										}),
									};
								} else {
									return {
										...okr,
									};
								}
							});
							setMyGoalList(updatedOkr);
						} else {
							// case : when there is only single kr to delete
							let updatedOkr = myGoalList.filter((okrData: any) => okrData.goalObjectiveId !== cokr[0].goalObjectiveId);
							setMyGoalList(updatedOkr);
						}
						const data = `empId=${userDetail.employeeId}&cycle=${currentCycleId}&year=${currentYear}`;
						props.getDashboardProgress(data, true);
					});
				} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
					showErrorMsgWithObject(response);
				}
			}
		} else if (type === 2) {
			if (dataProps.type === 1) {
				message = 'Objective';
				const data = `employeeId=${employeeId}&goalObjectiveId=${id}&goalType=${dataProps.type}`;
				const response = await props.deleteObjective(data);
				if (response.data.status === 200) {
					fetchDashboardProgress();
					let updatedOkr = myGoalList.filter((okr: any) => okr.goalObjectiveId !== id);
					setMyGoalList(updatedOkr);
					showApiMsgs(response?.data?.messageList?.Result, 'success');
				} else {
					showApiMsgs(t('deletedMessageFail', { message: `${message}` }), 'error');
				}
			}
		}
		setObjectiveModalProps({ open: false, type: '', message: '', module: '' });
	};

	const expandCollapseAll = (type: number) => {
		if (type === 1) {
			setIsExpandAll(!isExpandAll);
			const updatedList = myGoalList.map((item: any) => {
				if (isExpandAll) {
					item.expand = false;
				} else {
					item.expand = true;
				}
				return item;
			});
			setMyGoalList(updatedList);
		} else {
			setIsExpandAll(!isExpandAll);
			const updatedList = myArchiveGoalList.map((item: any) => {
				if (isExpandAll) {
					item.expand = false;
				} else {
					item.expand = true;
				}
				return item;
			});
			setArchiveMyGoalList(updatedList);
		}
	};
	const addClassWelcome = () => {
		const welcomeDiv = document.getElementById('welcome-id');
		let welcomeContainer = document.getElementById('wrap-container');
		if (welcomeDiv?.classList.contains('welcome-content')) {
			welcomeContainer?.classList.add('welcome-wrap-content');
		} else {
			welcomeContainer?.classList.remove('welcome-wrap-content');
		}
	};
	const scrollList = (e: any) => {
		let wrapperContainer = document.getElementById('wrap-container');
		let objElement = document.getElementById('obj-header');
		let topPos = objElement?.offsetTop;
		topPos = topPos ? topPos - 70 : 0;
		if (topPos > 58) {
			if (window.pageYOffset > topPos) {
				objElement?.classList.add('sticky');
				wrapperContainer?.classList.add('sticky-obj-shadow');
			} else {
				objElement?.classList.remove('sticky');
				wrapperContainer?.classList.remove('sticky-obj-shadow');
			}
		} else {
			wrapperContainer?.classList.remove('sticky-obj-shadow');
		}
	};
	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: isUnLockRequested ? t('request4AlreadyRaised') : t('request4Editing', { emailID: userDetail.emailId }),
			unlockRequest: true,
			module: 'myGoal',
		});
	};

	useEffect(() => {
		if (showArchiveList) {
			setOkrType('0');
		} else {
			setOkrType('1');
		}
	}, [showArchiveList]);

	const handleOkrTypeChange = (event: any) => {
		setTabValue(0);
		setOkrType(event.target.value);
		currentDashboardTab(event.target.value);
	};

	const handleOkrTypeClose = () => {
		setOpenOkrType(false);
	};

	const handleOkrTypeOpen = () => {
		setOpenOkrType(true);
	};

	useEffect(() => {
		if (tabValue === 0) {
			setTabButtonFilter('okrView');
		} else if (tabValue === 1) {
			setTabButtonFilter('teamView');
		} else {
			setTabButtonFilter('directReport');
		}
	}, [tabValue]);

	const addDirectReportSortBy = (value: any) => {
		setDirectReportFilter(value);
	};

	const getFilter = () => {
		if (props.alignmentFilterData) {
			return (
				<Box className='goal-okr-filter alignment-map-filter'>
					{tabValue !== 3 && tabValue !== 4 && (
						<AlignmentMapFilter
							setCardDashboard={setCardDashboard}
							viewName={tabButtonFilter}
							{...props}
							addDirectReportSortBy={addDirectReportSortBy}
						/>
					)}
				</Box>
			);
		}
	};

	const getListHeader = () => (
		<OkrListingHead
			sortGoalList={props.sortGoalList}
			sortingColumn={props.sortingColumn}
			sortOrder={props.sortOrder}
			showArchiveList={showArchiveList}
			expandCollapseAll={expandCollapseAll}
			isExpandAll={isExpandAll}
		/>
	);

	const checkRedirectToUrl = async () => {
		let redirectUrl: any = getLocalStorageItem('redirectUrl');
		if (Boolean(redirectUrl)) {
			removeLocalStorageItem('redirectUrl');
			redirectUrl = JSON.parse(redirectUrl);
			if (redirectUrl.url && redirectUrl.url.includes('krAssignmentOpenDrawer')) {
				const itemArray = redirectUrl.url.split('/');
				const krId = itemArray[1] ? parseInt(itemArray[1]) : 0;
				const okrId = itemArray[2] ? parseInt(itemArray[2]) : 0;
				const acceptDecline = itemArray[3] ? itemArray[3] : 0;
				if (okrId > 0) {
					Promise.allSettled([props.getOkrDetail(okrId), props.getKrDetail(krId)]).then((response: any) => {
						if (response) {
							let getOKRDetail =
								Boolean(response) && response.length && response[0] && response[0].value ? response[0].value : '';
							let getKRDetail =
								Boolean(response) && response.length && response[1] && response[1].value ? response[1].value : '';
							if (getOKRDetail.status === 200 && getKRDetail.status === 200) {
								if (getKRDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
									setOpenDrawer({
										open: true,
										okr: getOKRDetail.data.entity,
										kr: getKRDetail.data.entity,
										type: acceptDecline,
										KRType: 'WithParent',
									});
								} else {
									setModalProps({
										open: true,
										type: 'AcceptKR',
										message: t('actionAlreadyTaken'),
										module: 'user',
										isCancel: true,
									});
								}
							}
						}
					});
				} else {
					const krDetail = await props.getKrDetail(krId);
					if (krDetail.status === 200) {
						if (krDetail.data.entity.krStatusId === Enums.KR_STATUS_PENDING) {
							setOpenDrawer({
								open: true,
								okr: krDetail.data.entity,
								kr: {},
								type: acceptDecline,
								KRType: 'Standalone',
							});
						} else {
							setModalProps({
								open: true,
								type: 'AcceptKR',
								message: t('actionAlreadyTaken'),
								module: 'user',
								isCancel: true,
							});
						}
					}
				}
			}
		}
	};

	useEffect(() => {
		if (currentDashboardTab) {
			currentDashboardTab(tabValue);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [tabValue]);

	const handleTabChange = (event: any, newValue: Number) => {
		setLastProgressUpdate({});
		removeLocalStorageItem('lastSavedGoal');
		removeLocalStorageItem('teamId');
		setOpenTeamDetails(null);
		setTabValue(newValue);
		addAlignmentFilter([]);
		setIsTabChanged(true);
		showAddGoalForm(false);
		setCardDashboard({});
		if (newValue === 0) {
			fetchOkr();
			props.updateGoalType('goal');
		} else if (newValue === 1) {
			window.scrollTo({ top: 0 });
			props.updateGoalType('team');
		} else if (newValue === 2) {
			window.scrollTo({ top: 0 });
			props.resetAlignment();
		}
		const tabToOpen =
			newValue === 2
				? 'directReport'
				: newValue === 1
				? 'TEAMSOKR'
				: newValue === 3
				? 'checkIn'
				: newValue === 4
				? 'orgChart'
				: newValue === 0;
		setLocalStorageItem(
			'globalBackUrl',
			JSON.stringify({
				url: HOME,
				tabToOpen,
			})
		);
	};

	// based on save action type calling okrTeamDetails api
	const addObjectiveCallback = (type: any) => {
		setSaveActionType(type);
	};

	const showAddGoalFormAndUpdateList = (type: boolean) => {
		if (tabValue !== 0) {
			setTabValue(0);
			setIsTabChanged(true);
			setLastProgressUpdate({});
			removeLocalStorageItem('lastSavedGoal');
			removeLocalStorageItem('teamId');
			setOpenTeamDetails(null);
			currentDashboardTab(0);
		}
		showAddGoalForm(type);
	};

	return (
		<Fragment>
			{snackbarProps.show && <CommonMessages snackbarProps={snackbarProps} setSnackbarProps={setSnackbarProps} />}
			{addContributorOpen && (
				<SearchUserPopover
					{...props}
					addContributorAnchorEl={addContributorAnchorEl}
					addContributorOpen={addContributorOpen}
					setAddContributorOpen={setAddContributorOpen}
					setAddContributorAnchorEl={setAddContributorAnchorEl}
					isCustomStyle={customStyle}
					onSelectedUser={onSelectedUser}
					handleSearchUserInputChange={handleSearchUserInputChange}
					currentObjective={currentObjective}
				/>
			)}

			{openAddContributorDrawer && (
				<BecomeContributor
					{...props}
					type={becomeAContributor ? 3 : 1}
					becomeAContributor={becomeAContributor}
					myGoalList={myGoalList}
					krContributorDetailDashboard={krContributorDetailDashboard}
					setKRContributorDetailDashboard={setKRContributorDetailDashboard}
					krAttrDateError={krAttrDateError}
					handleAddContributor={handleAddContributor}
					onSaveContributorDetailClick={onSaveContributorDetailClick}
					onSaveBecomeContributorClick={onSaveBecomeContributorClick}
					getCurrencyIcon={getCurrencyIcon}
					selectedContributorDetails={selectedContributorDetails}
					objectiveKRDetails={objectiveKRDetails}
					setAssignmentTypeId={setAssignmentTypeId}
					t={t}
					setKRAttrDateError={setKRAttrDateError}
					defaultKRDateError={defaultKRDateError}
					okrMasterData={props.okrMasterData}
					openDrawer={openAddContributorDrawer}
					loader={loader}
				/>
			)}
			{/* {!currentUser && props.listOkrSuccess === 'success' && ( */}
			{/* <Box
				className='my-obj-title'
				id='obj-header'
				style={{
					visibility:
						readOnlyView === true
							? 'hidden'
							: !currentUser && props.listOkrSuccess === 'success'
							? 'visible'
							: 'hidden',
				}}
			> */}
			<Box
				className='page-subheader'
				id='obj-header'
				style={{
					visibility:
						readOnlyView === true
							? 'hidden'
							: !currentUser && props.listOkrSuccess === 'success'
							? 'visible'
							: 'hidden',
				}}
			>
				<Box className='page-subheader-inner'>
					<Box className='obj-title-wrap'>
						<Select
							className='okr-type-select'
							displayEmpty={true}
							value={showArchiveList ? 1 : 0}
							open={openOkrType}
							onClose={handleOkrTypeClose}
							onOpen={handleOkrTypeOpen}
							onChange={handleOkrTypeChange}
							MenuProps={{
								anchorOrigin: {
									vertical: 'bottom',
									horizontal: 'left',
								},
								transformOrigin: {
									vertical: 'top',
									horizontal: 'left',
								},
								PopoverClasses: { paper: 'okr-default-dropdown' },
								getContentAnchorEl: null,
							}}
						>
							<MenuItem
								value={0}
								onClick={() => {
									showHideArchiveList(0);
								}}
							>
								{t('myGoals')}
							</MenuItem>
							<MenuItem
								value={1}
								onClick={() => {
									showHideArchiveList(1);
									scrollTo();
								}}
							>
								{t('archive')}
							</MenuItem>
						</Select>
						<OkrListingTabs
							t={t}
							okrType={okrType}
							handleTabChange={handleTabChange}
							isTeamTabVisible={isTeamTabVisible}
							tabValue={tabValue}
							userDetail={userDetail}
							{...props}
						/>
						{!showAddGoal && (
							<Box className='goal-okr-filter'>
								{showArchiveList && myArchiveGoalList.length > 0 ? getFilter() : !showArchiveList && getFilter()}
							</Box>
						)}
					</Box>
					<Box className='my-obj-title-right'>
						{props.listOkrResult && props.listOkrResult.isLocked && !currentUser && (
							<Button
								disabled={currentUser ? true : false}
								className='download-btn lockPurple'
								onClick={() => sendUnlockRequest()}
							>
								<LockIcon />
							</Button>
						)}

						<PersonalFeedbackMenu {...props} loggedInUser={!currentUser} userDetail={userDetail} />
						{checkPermission(getPermissionResult.employeePermissions, createOkrs) ? (
							<CreateAlignOkr {...props} showAddGoalForm={showAddGoalFormAndUpdateList} panelOpenFrom={HOME} />
						) : (
							<></>
						)}
					</Box>
				</Box>
			</Box>
			{/* )} */}
			{props.dashboardProgressData &&
				props.dashboardProgressData.hasOwnProperty('avgScore') &&
				// props.dashboardProgressData.myGoalOkrResponses &&
				// props.dashboardProgressData.myGoalOkrResponses.length > 0 &&
				!currentUser &&
				!showArchiveList &&
				tabValue === 0 && <Dashboard cardDashboard={cardDashboard} handleCardClick={handleCardClick} {...props} />}
			{!goalDetail.showAttributeDrawer &&
				props.listOkrSuccess !== 'pending' &&
				(tabValue === 0 || tabValue === 2) &&
				showAddGoal && (
					<Fragment>
						{props.okrMasterData && (
							<CreateObjective
								{...props}
								showAddGoalForm={showAddGoalForm}
								showAddGoal={showAddGoal}
								durationCycleDetail={durationCycleDetail}
								currentCycleEndDate={currentCycleEndDate}
								currentCycleId={currentCycleId}
								year={year}
								t={t}
								fetchOkr={fetchOkr}
								setGoalDetail={setGoalDetail}
								setIsGoalCreated={setIsGoalCreated}
								saveAndEditObjectiveAndKr={saveAndEditObjectiveAndKr}
								setFormSubmit={setFormSubmit}
								formSubmit={formSubmit}
								isGoalCreated={isGoalCreated}
								keyDetailObject={keyDetailObject}
								goalDetailObject={goalDetailObject}
								showApiMsgs={showApiMsgs}
								isTabChanged={isTabChanged}
								setIsTabChanged={setIsTabChanged}
								addObjectiveCallback={addObjectiveCallback}
								isNewOkr={true}
							/>
						)}
					</Fragment>
				)}

			{goalDetail.showAttributeDrawer && props.listOkrSuccess !== 'pending' && (
				<Fragment>
					{props.okrMasterData && (
						<CreateObjective
							{...props}
							durationCycleDetail={durationCycleDetail}
							currentCycleEndDate={currentCycleEndDate}
							currentCycleId={currentCycleId}
							year={year}
							t={t}
							fetchOkr={fetchOkr}
							goalDetail={goalDetail}
							setGoalDetail={setGoalDetail}
							setIsGoalCreated={setIsGoalCreated}
							saveAndEditObjectiveAndKr={saveAndEditObjectiveAndKr}
							setFormSubmit={setFormSubmit}
							formSubmit={formSubmit}
							isGoalCreated={isGoalCreated}
							keyDetailObject={keyDetailObject}
							goalDetailObject={goalDetailObject}
						/>
					)}
				</Fragment>
			)}
			<Box className='okr-tab-panel'>
				{currentUser ? (
					getListing()
				) : (
					<>
						<OkrTabPanel value={tabValue} index={0}>
							{getListing()}
						</OkrTabPanel>
						<OkrTabPanel value={tabValue} index={1}>
							<OkrCard
								{...props}
								userDetail={userDetail}
								showApiMsgs={showApiMsgs}
								fetchOkr={fetchOkr}
								openTeamDetails={openTeamDetails}
								saveActionType={saveActionType}
								setSaveActionType={setSaveActionType}
								tabValue={tabValue}
								isListOkrResult={listOkrResult}
								goalDetail={goalDetail}
								showAddGoalForm={showAddGoalForm}
								setGoalDetail={setGoalDetail}
								setIsGoalCreated={setIsGoalCreated}
								saveAndEditObjectiveAndKr={saveAndEditObjectiveAndKr}
								setFormSubmit={setFormSubmit}
								formSubmit={formSubmit}
								isGoalCreated={isGoalCreated}
								keyDetailObject={keyDetailObject}
								goalDetailObject={goalDetailObject}
								isTabChanged={isTabChanged}
								setIsTabChanged={setIsTabChanged}
								addObjectiveCallback={addObjectiveCallback}
								cardDashboard={cardDashboard}
							/>
						</OkrTabPanel>
						<OkrTabPanel value={tabValue} index={2}>
							<DirectReportCard
								directReportFilter={directReportFilter}
								userDetail={userDetail}
								year={year}
								cycleId={currentCycleId}
								{...props}
							/>
						</OkrTabPanel>
						<OkrTabPanel value={tabValue} index={3}>
							<WeeklyCheckIns
								{...props}
								userDetail={userDetail}
								year={year}
								cycleId={currentCycleId}
								showApiMsgs={showApiMsgs}
							/>
						</OkrTabPanel>
						<OkrTabPanel value={tabValue} index={4}>
							<OrganisationChart {...props} isOrgDashboard={true} />
						</OkrTabPanel>
					</>
				)}
			</Box>
			{openDrawer.open && openDrawer.type === 'accept' && (
				<KrAcceptAttributes
					{...props}
					loader={loader}
					goalList={myGoalList}
					open={openDrawer.open}
					okr={openDrawer.okr}
					KRType={openDrawer?.KRType || 'Standalone'}
					kr={openDrawer?.kr || {}}
					handleDrawerClose={handleAcceptDrawerClose}
					isAcceptKRFormUpdated={isAcceptKRFormUpdated}
					setIsAcceptKRFormUpdated={setIsAcceptKRFormUpdated}
				/>
			)}
			{openDrawer.open && openDrawer.type === 'decline' && (
				<KrDeclineAttributes
					{...props}
					loader={loader}
					goalList={myGoalList}
					open={openDrawer.open}
					okr={openDrawer.okr}
					KRType={openDrawer?.KRType || 'Standalone'}
					kr={openDrawer?.kr || {}}
					handleDeclineDrawerClose={handleDeclineDrawerClose}
				/>
			)}
			{openObjDrawer && (
				<KrAddObjective
					goalList={myGoalList}
					open={openObjDrawer}
					handleDrawerObjClose={handleDrawerObjClose}
					standAloneKRDetail={standAloneKRDetail}
					loader={loader}
					selectedGoalDetail={selectedGoalDetail}
					setSelectedGoalDetail={setSelectedGoalDetail}
					onHandleSelectGoal={onHandleSelectGoal}
					onHandleCreateGoalWithKR={onHandleCreateGoalWithKR}
					{...props}
				/>
			)}
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={modalProps.isCancel || false}
				/>
			)}

			{objectiveModalProps.open && (
				<AlertDialog
					module={objectiveModalProps.module ? objectiveModalProps.module : 'goals'}
					message={objectiveModalProps.message}
					handleCloseModal={handleCloseObjectiveModal}
					modalOpen={objectiveModalProps.open}
				/>
			)}
			{feedback.open && (
				<Feedback
					feedbackOld={true}
					openFeedbackType={feedback.reqType}
					objective={feedback.okr}
					objId={feedback.goalId}
					setFeedback={setFeedback}
					userDetail={userDetail}
					currentUser={feedback.sourceContributor}
					sourceDetails={feedback.sourceContributor}
					resetDecline={resetDecline}
					{...{ ...props, type: feedback.goalType }}
				/>
			)}
		</Fragment>
	);
};
