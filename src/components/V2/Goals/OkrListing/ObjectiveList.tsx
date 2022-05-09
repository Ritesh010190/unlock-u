import React, { Fragment, useState, useCallback, useEffect } from 'react';
import { Box, Chip, Collapse, List, ListItem, TextField, Typography, Tooltip, Avatar } from '@material-ui/core';
import {
	DragIndicator,
	DeleteIcon,
	InfoIcon,
	AddIconSvg,
	ContributorIcon,
	LinkIcon,
	AlignedAsContributor,
	ConversationIcon,
} from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { OkrFieldActions } from '../OkrFieldAction';
import { Conversation } from '../Conversation';
import {
	createUUID,
	getMonthDate,
	getUserDetails,
	getRandomBackgroundColor,
	getRandomColor,
	formatDate,
	getMinDate,
	getUserName,
} from '../../../../config/utils';
import { OkrProgressBar } from '../../../OkrAction/OkrProgressBar';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { OkrTextEdit } from './OkrTextEdit';
import { OkrPopperMenu } from '../../../OkrAction/OkrPopperMenu';
import { Enums } from '../../../../config/enums';
import { SaveAsDraft, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import AlertDialog from '../../../Common/Dialog';
import { ListTooltip } from '../../../OkrAction/ListTooltip';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../../services/StorageService';
import DeltaKrPopper from '../../../Common/DeltaKrPopper';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import { VirtualAlignment } from '../../../Common/VirtualAlignment';
import _ from 'lodash';
import { AvatarGroup, Skeleton } from '@material-ui/lab';
import DatePicker from '../../../Common/DatePicker';
import { useSnackbar } from 'notistack';
import { checkPermission } from '../../../../config/rolePermission';
import { createOkrs } from '../../../Admin/AdminConstant';
import { Cfr } from '../Cfr';

export const ObjectiveList: React.FC<any> = (props) => {
	const {
		provided,
		showActionButton,
		getItemStyle,
		snapshot,
		okr,
		t,
		updateTextValue,
		updateName,
		handleClickInputAway,
		handleListAction,
		showGoalAndKrAttribute,
		showEditLoader,
		handleAddUserClick,
		maxObjectiveId,
		saveChanges,
		handleDeleteOkr,
		setOpenDrawer,
		isLocked,
		updateProgress,
		showArchiveList,
		keyDetailObject,
		goalDetail,
		setGoalDetail,
		showApiMsgs,
		currentUser,
		handleBecomeAContributorClick,
		okrMasterData,
		highlightGoalId,
		highlightTeamsOkrId,
		listOkrResult,
		virtualAlignment,
		currentCycleEndDate,
		highlightKR,
	} = props;

	const [newKeyList, setNewKeyList] = useState<any>([]);
	const [isAddClicked, setIsAddClicked] = useState<boolean>(false);
	const [isTaskModified, setIsTaskModified] = useState<boolean>(false);
	const [krModalProps, setKrModalProps] = useState<any>({
		open: false,
		type: '',
		message: '',
		module: '',
		id: 0,
	});
	const [showDialog, setShowDialog] = React.useState<boolean>(false);
	const userDetail: any = getUserDetails();
	const [krFocus, setKrFocus] = useState(false);
	const handleKRFocus = () => setKrFocus(true);
	const handleKRBlur = () => setKrFocus(false);

	const { enqueueSnackbar } = useSnackbar();
	const [modalPropsOKR, setModalPropsOKR] = useState<any>({ open: false, type: '', message: '' });
	const loginUserAvatar = getUserDetails();
	const [finalSubmitted, setFinalSubmitted] = useState<boolean>(false);
	const [openCFR, setOpenCFR] = useState<boolean>(false);
	const [currentTab, setCurrentTab] = useState<string>('');
	const [isCfrUpdated, setIsCfrUpdated] = useState<boolean>(false);
	const [modalCfrData, setModalCfrData] = useState<any>({ type: 1, okr: {}, kr: {} });

	const handleCfrOpen = (event: any, type: number, kr: any, okr: any, tabToOpen?: string) => {
		if (Boolean(okr) || Boolean(kr)) {
			setOpenCFR(true);
			if (tabToOpen) {
				setCurrentTab(tabToOpen);
			}
			setModalCfrData({
				type: type,
				okr: okr,
				kr: kr,
			});
		}
	};

	const handleCfrDrawerClose = (event: any) => {
		if (isTaskModified) {
			setShowDialog(true);
		} else {
			event.preventDefault();
			setOpenCFR(false);
			if (modalCfrData.type === 1 && modalCfrData?.okr?.isUnreadConversation === true) {
				modalCfrData.okr.isUnreadConversation = false;
			} else if (modalCfrData.type === 2 && modalCfrData?.kr?.isUnreadConversation === true) {
				modalCfrData.kr.isUnreadConversation = false;
			}
			props.resetConversation();
			props.resetNotes();
		}
	};

	useEffect(() => {
		if (!openCFR && isCfrUpdated) {
			props.fetchOkr();
			setIsCfrUpdated(false);
		}
	}, [openCFR]);

	useEffect(() => {
		let isConversationRedirection = getLocalStorageItem('isConversationRedirection');
		if (currentUser) {
			if (props.listOkrSuccess === 'success' &&
				listOkrResult.myGoalOkrResponses?.length &&
				!isConversationRedirection &&
				listOkrResult.myGoalOkrResponses[0].employeeId !== userDetail?.employeeId
			) {
				if (getLocalStorageItem('conversationHighlight')) {
					setLocalStorageItem('isConversationRedirection', 'true');
					getConversationById();
				}
			}
		} else {
			if (props.listOkrSuccess === 'success' &&
				listOkrResult.myGoalOkrResponses?.length &&
				!isConversationRedirection
			) {
				if (getLocalStorageItem('conversationHighlight')) {
					setLocalStorageItem('isConversationRedirection', 'true');
					getConversationById();
				}
			}
		}
	}, [props.listOkrSuccess]);

	useEffect(() => {
		let isNoteRedirection = getLocalStorageItem('isNoteRedirection');
		if (
			props.listOkrSuccess === 'success' &&
			listOkrResult.myGoalOkrResponses?.length &&
			listOkrResult.myGoalOkrResponses[0].employeeId !== userDetail?.employeeId &&
			!isNoteRedirection
		) {
			if (getLocalStorageItem('notesHighlight')) {
				setLocalStorageItem('isNoteRedirection', 'true');
				getNotesByNoteId();
			}
		}
	}, [props.listOkrSuccess]);

	const getNotesByNoteId = async () => {
		if (!openCFR) {
			let hightLightNote: any = getLocalStorageItem('notesHighlight');
			if (Boolean(hightLightNote)) {
				hightLightNote = JSON.parse(hightLightNote);
				if (hightLightNote && hightLightNote.noteId && listOkrResult.myGoalOkrResponses?.length) {
					const getNoteResponse = await props.getNoteById(`noteId=${hightLightNote.noteId}`);
					if (getNoteResponse && getNoteResponse.data && getNoteResponse.data.status === 200) {
						if (getNoteResponse.data.entity) {
							if (hightLightNote.goalType === 2) {
								// setLocalStorageItem('highlightGoalKey', hightLightNote.goalId);
								let selectedKR = {};
								let newData = listOkrResult.myGoalOkrResponses.map((obj: any) => {
									obj.myGoalsDetails.map((goals: any) => {
										if (goals.goalKeyId === parseInt(hightLightNote.goalId)) {
											selectedKR = goals;
										}
									});
								});
								if (Boolean(selectedKR)) {
									handleCfrOpen('', hightLightNote.goalType, selectedKR, selectedKR, 'notes');
									removeLocalStorageItem('isNoteRedirection');
								} else {
									removeLocalStorageItem('isNoteRedirection');
									removeLocalStorageItem('notesHighlight');
								}
							} else {
								let findGoal = listOkrResult.myGoalOkrResponses.filter(
									(item: any) => item.goalObjectiveId === parseInt(hightLightNote.goalId)
								);
								if (findGoal.length) {
									handleCfrOpen('', hightLightNote.goalType, findGoal[0], findGoal[0], 'notes');
									removeLocalStorageItem('isNoteRedirection');
								} else {
									removeLocalStorageItem('notesHighlight');
									removeLocalStorageItem('isNoteRedirection');
								}
							}
						} else {
							showApiMsgs(t('noteNotFound'), 'error');
							removeLocalStorageItem('notesHighlight');
							removeLocalStorageItem('isNoteRedirection');
						}
					}
				} else {
					removeLocalStorageItem('isNoteRedirection');
					removeLocalStorageItem('notesHighlight');
				}
			}
		}
	};

	const getConversationById = async () => {
		if (!openCFR) {
			let hightLightConversation: any = getLocalStorageItem('conversationHighlight');

			if (Boolean(hightLightConversation)) {
				hightLightConversation = JSON.parse(hightLightConversation);
				if (
					hightLightConversation &&
					hightLightConversation.conversationId &&
					listOkrResult.myGoalOkrResponses?.length
				) {
					const getConversationResponse = await props.getConversationById(
						`conversationId=${hightLightConversation.conversationId}`
					);
					if (getConversationResponse && getConversationResponse.data && getConversationResponse.data.status === 200) {
						if (getConversationResponse.data.entity) {
							if (hightLightConversation.goalType === 2) {
								// setLocalStorageItem('highlightGoalKey', hightLightConversation.goalId);
								let selectedKR: any = {};
								let filterKr = listOkrResult.myGoalOkrResponses.map((obj: any) => {
									obj.myGoalsDetails.map((goals: any) => {
										if (
											goals.goalKeyId === parseInt(hightLightConversation.goalId) ||
											goals.source === parseInt(hightLightConversation.goalId)
										) {
											selectedKR = goals;
										}
									});
								});
								if (selectedKR.goalKeyId || selectedKR.source) {
									filterKr = [];
									handleCfrOpen('', hightLightConversation.goalType, selectedKR, selectedKR, 'conversation');
									removeLocalStorageItem('isConversationRedirection');
								} else {
									removeLocalStorageItem('isConversationRedirection');
									removeLocalStorageItem('conversationHighlight');
								}
							} else {
								let findObjective = listOkrResult.myGoalOkrResponses.filter(
									(item: any) =>
										item.goalObjectiveId === parseInt(hightLightConversation.goalId) ||
										item.source === parseInt(hightLightConversation.goalId)
								);
								if (findObjective.length) {
									handleCfrOpen(
										'',
										hightLightConversation.goalType,
										findObjective[0],
										findObjective[0],
										'conversation'
									);
									removeLocalStorageItem('isConversationRedirection');
								} else {
									removeLocalStorageItem('isConversationRedirection');
									removeLocalStorageItem('conversationHighlight');
								}
							}
						} else {
							showApiMsgs(t('noteNotFound'), 'error');
							removeLocalStorageItem('conversationHighlight');
							removeLocalStorageItem('isConversationRedirection');
						}
					} else {
						removeLocalStorageItem('isConversationRedirection');
						removeLocalStorageItem('conversationHighlight');
					}
				}
			}
		}
	};

	useEffect(() => {
		if (props.teamsOkrProgressStatus === 'success') {
			setTimeout(() => {
				const element = document.getElementById(`myGoal${highlightTeamsOkrId}`);
				if (element) {
					element.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' });
				}
			}, 1000);
		}
	}, [highlightTeamsOkrId, props.teamsOkrProgressStatus]);

	useEffect(() => {
		const { saved } = goalDetail;
		if (goalDetail && goalDetail.actionType === 'addNewKr' && saved) {
			const detail = goalDetail;
			updateDataBasedOnNewChanges(detail);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [goalDetail]);

	const updateDataBasedOnNewChanges = useCallback(
		(detail: any) => {
			setNewKeyList((prevList: any) => {
				const list = [...prevList];
				const index = list.findIndex((ele: any) => ele.id === detail?.kr?.id);
				list[index] = { ...goalDetail.kr };
				return list;
			});
			setGoalDetail({});
		},
		[goalDetail.kr, setGoalDetail]
	);

	const addNewKeyResult = (e: any, okr: any) => {
		setFinalSubmitted(false);
		handleUserClickOnCard(e);
		setIsAddClicked(true);
		setNewKeyList([
			...newKeyList,
			{
				...keyDetailObject,
				id: createUUID(),
				dueDate: okr.dueDate,
				isNewKey: false,
				owner: okr.isCoach === true ? okr.owner : userDetail?.employeeId,
			},
		]);
	};

	const handleNewKeyResultChange = useCallback((value: any, key: any, item: any) => {
		if (key.trim()) {
			setNewKeyList((prevList: any) => {
				const list = [...prevList];
				const index = list.findIndex((ele: any) => ele.id === item.id);
				list[index][key] = value;
				return list;
			});
		}
	}, []);

	const deleteNewKeyResult = (okr: any, item: any) => {
		if (item.keyDescription && item.keyDescription.trim() !== '') {
			setKrModalProps({
				open: true,
				type: '',
				message: t('deleteKeyResultConfirmation'),
				module: '',
				id: item.id,
			});
		} else {
			filterKeyList(item.id);
		}
	};

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};

	const filterKeyList = (id: any) => {
		let newList = newKeyList.filter((ele: any) => ele.id !== id);
		if (newList.length === 0) {
			setIsAddClicked(false);
		}
		setNewKeyList(newList);
	};

	const handleCloseKrModal = (event: any, type: Number) => {
		if (type === 1) {
			filterKeyList(krModalProps.id);
		}
		setKrModalProps({
			open: false,
			type: '',
			message: '',
			module: '',
		});
	};

const hasEmptyKr = () => {
	let isError: boolean = false;
	if (okr.myGoalsDetails && okr.myGoalsDetails.length > 0) {
		isError = false;
	} else if (newKeyList.find((ele: any) => ele.keyDescription === '' || ele.keyDescription?.trim() === '')) {
		isError = true;
	} else if (okr.myGoalsDetails && okr.myGoalsDetails.length === 0 && newKeyList.length === 0){
		isError = true;
	}
	return isError
	};
	const checkNewKrChanges = (event: any, okr: any, saveType: number) => {
		if (saveType !== 3) {
			setFinalSubmitted(true);
		}
		if (newKeyList && newKeyList.length > 0) {
			let isError: boolean = false;
			if (okr.myGoalsDetails && okr.myGoalsDetails.length > 0) {
				isError = false;
			} else if (newKeyList.find((ele: any) => ele.keyDescription === '' || ele.keyDescription?.trim() === '')) {
				isError = true;
			}
			let isInvalid = false;
			if (!checkMandatoryFieldforObjective(okr) && saveType !== 3) {
				isInvalid = true;
				setModalPropsOKR({
					open: true,
					type: 'validateForm',
					message: t('confirmMandatoryObjectiveField'),
					module: 'validateForm',
					data: {},
				});
			} else if (
				saveType !== 3 &&
				(newKeyList.find(
					(ele: any) => !checkMandatoryFieldforKR(ele) && ele.keyDescription !== '' && ele.keyDescription?.trim() !== ''
				) ||
					okr.myGoalsDetails.find(
						(ele: any) =>
							!checkMandatoryFieldforKR(ele) && ele.keyDescription !== '' && ele.keyDescription?.trim() !== ''
					))
			) {
				isInvalid = true;
				setModalPropsOKR({
					open: true,
					type: 'validateForm',
					message: t('confirmMandatoryOkrField'),
					module: 'validateForm',
					data: {},
				});
			}

			if (isError === true) {
				showApiMsgs(t('Please enter Key Result description'), 'error');
			} else if (!isInvalid) {
				let newKeyListFiltered = newKeyList.filter((keyL: any) => keyL.keyDescription?.trim() !== '');
				const newList =
					newKeyListFiltered && newKeyListFiltered.length > 0
						? newKeyListFiltered.map((element: any, index: number) => {
								element.contributors.map((ele: any) => {
									ele.krStatusId = Enums.KR_STATUS_PENDING;
									return ele;
								});
								return element;
						  })
						: [];
				const updatedDetails = { ...okr, myGoalsDetails: [...okr.myGoalsDetails, ...newList] };
				if (
					updatedDetails.linkedObjective &&
					updatedDetails.linkedObjective.objectiveId &&
					!updatedDetails.linkedObjectiveId
				) {
					updatedDetails.linkedObjectiveId = updatedDetails.linkedObjective.objectiveId;
				}
				saveChanges(event, updatedDetails, saveType);
				setNewKeyList([]);
				setIsAddClicked(false);
			} else if (saveType !== 3) {
				setModalPropsOKR({
					open: true,
					type: 'validateForm',
					message: t('confirmMandatoryOkrField'),
					module: 'validateForm',
					data: {},
				});
			}
		} else {
			if (okr.goalStatusId === Enums.GOAL_STATUS_ARCHIVE) {
				okr.goalStatusId = Enums.GOAL_STATUS_PUBLIC;
			}
			if (okr.linkedObjective && okr.linkedObjective.objectiveId && !okr.linkedObjectiveId) {
				okr.linkedObjectiveId = okr.linkedObjective.objectiveId;
			}
			let isInvalid = false;
			if (saveType !== 3 && !checkMandatoryFieldforObjective(okr)) {
				isInvalid = true;
				setModalPropsOKR({
					open: true,
					type: 'validateForm',
					message: t('confirmMandatoryObjectiveField'),
					module: 'validateForm',
					data: {},
				});
			} else if (
				saveType !== 3 &&
				okr.myGoalsDetails.find(
					(ele: any) => !checkMandatoryFieldforKR(ele) && ele.keyDescription !== '' && ele.keyDescription?.trim() !== ''
				)
			) {
				isInvalid = true;
				setModalPropsOKR({
					open: true,
					type: 'validateForm',
					message: t('confirmMandatoryOkrField'),
					module: 'validateForm',
					data: {},
				});
			}
			if (!isInvalid) {
				saveChanges(event, okr, saveType);
				setNewKeyList([]);
				setIsAddClicked(false);
			}
		}
	};

	/**
	 * Method to stop event bubbling
	 * @param e HTMLEvent
	 */
	const handleUserClickOnCard = (e: any, okr: any = null) => {
		if ((okr && okr.edit) || !okr) {
			e.preventDefault();
			e.stopPropagation();
		}
	};

	const expandKeyResult = (e: any, okr: any, expand: any) => {
		if (e) {
			e.preventDefault();
			e.stopPropagation();
		}
		if (newKeyList && newKeyList.length > 0) {
			let newKeyListFiltered = newKeyList.filter((keyL: any) => keyL.keyDescription?.trim() !== '');
			setNewKeyList(newKeyListFiltered);
		}
		// setNewKeyList([]);
		// setIsAddClicked(false);
		showActionButton(e, okr, expand);
	};

	const expendKeyResult = (goal: any) => {
		let hightLghtKr: any = getLocalStorageItem('highlightGoalKey') || 0;

		if (
			getLocalStorageItem('goalType') &&
			getLocalStorageItem('goalType') === '1' &&
			goal.myGoalsDetails.length > 0 &&
			goal.myGoalsDetails.find((item: any) => item.goalKeyId === parseInt(hightLghtKr))
		) {
			expandKeyResult(null, goal, 'expand');
			return true;
		} else if (props.lastProgressUpdate && props.lastProgressUpdate.goalObjectiveId === goal.goalObjectiveId) {
			// this is handled form showActionButton function in parent file
			//expandKeyResult(null, goal, 'expand');
			return true;
		} else if (localStorage.getItem('lastSavedGoal') !== null) {
			let currentOpened = JSON.parse(localStorage.getItem('lastSavedGoal') || '{}');
			if (currentOpened.goalObjectiveId === goal.goalObjectiveId) {
				expandKeyResult(null, goal, 'expand');
				setTimeout(() => {
					removeLocalStorageItem('lastSavedGoal');
				}, 5000);
				return true;
			}
		} else if (
			//checking if request 1:1
			parseInt(hightLghtKr) === okr.goalObjectiveId ||
			(goal.myGoalsDetails.find((item: any) => item.goalKeyId === parseInt(hightLghtKr)) &&
				props.listOkrSuccess === 'success')
		) {
			expandKeyResult(null, goal, 'expand');
			return true;
		} else {
			return false;
		}
	};

	const getActionRequiredOkr = () => {
		return (
			<Box className='action-message-wrap'>
				<Box className='action-message'>
					<InfoIcon />
					<Typography variant='body2'>{t('actionRequired')}</Typography>
				</Box>
				<Tooltip
					title={`This item will be available till ${getMonthDate(
						listOkrResult.goalSubmitDate
					)}. Submit it, if you want to keep it.`}
					arrow
				>
					<Box className='draft-action-message'>
						<InfoIcon />
						<Typography variant='body2' className='drafted-alert'>
							{t('savedAsDraft')}
						</Typography>
					</Box>
				</Tooltip>
			</Box>
		);
	};

	/**
	 * Check if teams Objective
	 * @param objective Object //Can be OKR or KR
	 * @returns
	 */
	const checkIfTeam = (objective: any) => {
		if (objective.teamId > 0) {
			if (objective.owner === userDetail.employeeId) {
				return true;
			}
			return false;
		}
		return true;
	};

	/**
	 * added to check if a user can add KR
	 * @param objective
	 * @returns
	 */

	const hasPendingKr = (objective: any, kr: any, addbtn = false) => {
		let isPending = false;
		let hasApprovedKr = false;
		if (objective.myGoalsDetails && objective.myGoalsDetails.length > 0) {
			objective.myGoalsDetails.forEach((objectiveKr: any) => {
				if (objectiveKr.contributors && objectiveKr.contributors.length > 0) {
					objectiveKr.contributors.forEach((contributor: any) => {
						if (
							addbtn === true &&
							contributor.employeeId === userDetail.employeeId &&
							contributor.krStatusId === Enums.KR_STATUS_ACCEPTED
						) {
							isPending = false;
							hasApprovedKr = true;
						} else if (
							contributor.employeeId === userDetail.employeeId &&
							contributor.krStatusId === Enums.KR_STATUS_PENDING && 
							hasApprovedKr === false &&
							(kr === null || (kr !== null && kr.goalKeyId === objectiveKr.goalKeyId))
						) {
							isPending = true;
						}
					});
				}
			});
		}
		return !isPending;
	};
	const checkCanAddKr = (objective: any, kr: any, addbtn = false) => {
		if (objective.teamId > 0) {
			if (
				(objective.importedId === 0 &&
					(objective.owner === userDetail.employeeId || objective.createdBy === userDetail.employeeId)) ||
				(addbtn === false && !props.teamsOkr && isKrContributor(objective, kr)) ||
				(addbtn === true && objective.owner === userDetail.employeeId)
			) {
				return hasPendingKr(objective, kr, addbtn);
			}
		} else if (
			objective.goalTypeId === 2 &&
			(objective.owner === userDetail.employeeId || objective.createdBy === userDetail.employeeId)
		) {
			return hasPendingKr(objective, kr, addbtn);
		} else if (objective.goalTypeId === 2) {
			return hasPendingKr(objective, kr, addbtn);
		}
		return false;
	};

	const [open, setOpen] = useState<boolean>(false);

	const handleViewAllVirtualAlignments = () => {
		setOpen(true);
	};

	const handleDrawerClose = (event: any) => {
		event.preventDefault();
		setOpen(false);
	};

	const [virtualAlignmentList, setVirtualAlignmentList] = useState<any>([]);
	const [virtualAlignmentListPopUp, setVirtualAlignmentListPopUp] = useState<any>([]);

	const getVirtuals = async () => {
		const data = `goalObjectiveId=${okr.goalObjectiveId}`;
		const resp = await virtualAlignment(data);

		if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
			let non_duplicated_data = _.uniqBy(resp?.data?.entity?.virtualDetails, 'employeeId');
			setVirtualAlignmentListPopUp(non_duplicated_data);
			setVirtualAlignmentList(resp.data?.entity);
		}
	};
	const [sortOrder, setSortOrder] = useState('asc');
	const [sortingColumn, setSortingColumn] = useState('');

	/**
	 * Handle sorting for virtual alignment list in drawer
	 * @param e HTML Event
	 * @param column String
	 */

	const sortVirtualAlignmentList = (e: any, column: string) => {
		let sortClass = 'desc';
		if (column === sortingColumn) {
			sortClass = sortOrder === 'asc' ? 'desc' : 'asc';
		}
		let alignList = virtualAlignmentList.virtualDetails;
		// @ts-ignore: Unreachable code error
		let list = _.orderBy(alignList, column, sortClass);
		setVirtualAlignmentList({
			...virtualAlignmentList,
			virtualDetails: list,
		});
		setSortOrder(sortClass);
		setSortingColumn(column);
	};

	const isCollaboratorOkr = (objective: any) => {
		let isColaborator = false;
		if (objective.myGoalsDetails && objective.myGoalsDetails.length > 0) {
			objective.myGoalsDetails.forEach((objectiveKr: any) => {
				if (objectiveKr.isCollaborator === true) {
					isColaborator = true;
				}
			});
		}
		return isColaborator;
	};

	const isKrContributor = (objective: any, kr: any) => {
		let isContributor = false;
		if (objective.myGoalsDetails && objective.myGoalsDetails.length > 0) {
			objective.myGoalsDetails.forEach((objectiveKr: any) => {
				if (objectiveKr.contributors && objectiveKr.contributors.length > 0) {
					objectiveKr.contributors.forEach((contributor: any) => {
						if (
							contributor.employeeId === userDetail.employeeId &&
							(kr === null || (kr !== null && kr.goalKeyId === objectiveKr.goalKeyId))
						) {
							isContributor = true;
						}
					});
				}
			});
		}
		return isContributor;
	};
	const canEditDescription = (objective: any, kr: any) => {
		if (objective.teamId > 0) {
			if (
				objective.owner === userDetail.employeeId ||
				objective.createdBy === userDetail.employeeId ||
				isKrContributor(objective, kr)
			) {
				return hasPendingKr(objective, kr);
			}
		}
		return false;
	};
	const handleCloseModal = async (event: any, type: Number) => {
		if (type === 1) {
			if (modalPropsOKR.type === 'updateDateForOKR') {
				setModalPropsOKR({ open: false, type: '', message: '', module: '', data: {} });
				updateDashboardDueDate(modalPropsOKR.data.date, modalPropsOKR.data.okr, 1);
			} else if (modalPropsOKR.type === 'updateDateForKR') {
				setModalPropsOKR({ open: false, type: '', message: '', module: '', data: {} });
				updateDashboardDueDate(modalPropsOKR.data.date, modalPropsOKR.data.okr, 2);
			} else if (modalPropsOKR.type === 'updateDateForKRNew') {
				handleNewKeyResultChange(modalPropsOKR.data.date, 'dueDate', modalPropsOKR.data.okr);
			}
		}
		setModalPropsOKR({ open: false, type: '', message: '', module: '' });
	};

	const updateDashboardDueDate = async (dueDate: any, okr: any, type: Number) => {
		const data = {
			goalType: type,
			goalId: okr.goalObjectiveId || okr.goalKeyId || 0,
			endDate: formatDate(dueDate),
			startDate: formatDate(okr.startDate),
		};
		const response = await props.updateObjetciveDueDate(data);
		if (response && response.data && response.data.status === 200) {
			//fetch OKR
			props.fetchOkr();
		} else if (response && response.data && response.data.status === 400) {
			const responseAPI = response.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
		}
	};

	const checkMandatoryFieldforKR = (krData: any) => {
		if (krData?.metricId === Enums.ONE || krData?.metricId === Enums.TWO || krData?.metricId === Enums.THREE) {
			krData.startValue = !krData.startValue ? 0 : krData.startValue;
			krData.targetValue = !krData.targetValue ? 0 : krData.targetValue;
			if (krData.startValue === krData.targetValue) {
				return true;
			}
		}
		return Boolean(krData) && krData.keyDescription.length >= Enums.DEFAULT_TYPE_CHAR && krData.metricId;
	};

	const checkMandatoryFieldforObjective = (okr: any) => {
		return (
			Boolean(okr) &&
			okr?.objectiveName &&
			okr?.objectiveName.length >= Enums.DEFAULT_TYPE_CHAR &&
			okr?.goalNatureId &&
			okr?.goalTypeId
		);
	};

	const handleCoversationClick = () => {
		setOpenCFR((prev) => !prev);
	};

	return (
		<Fragment>
			<Box
				ref={provided.innerRef}
				{...provided.draggableProps}
				{...provided.dragHandleProps}
				className={
					(getLocalStorageItem('goalType') && okr.goalObjectiveId === highlightGoalId) ||
					okr.goalObjectiveId === highlightTeamsOkrId
						? 'my-obj-listing-content drafted-okr-content newly-highlighted'
						: maxObjectiveId && okr.goalObjectiveId > maxObjectiveId
						? 'newly-highlighted my-obj-listing-content drafted-okr-content'
						: 'my-obj-listing-content drafted-okr-content'
				}
				key={`okr${okr.goalObjectiveId}`}
				id={`myGoal${okr.goalObjectiveId}`}
				name={'ObjectiveTitle'}
				style={getItemStyle(snapshot.isDragging, provided.draggableProps?.style)}
			>
				<Box className='my-obj-listing-inner' onClick={(e) => expandKeyResult(e, okr, 'expand')}>
					<Box className='okr-head'>
						<DragIndicator />
						<List component='ul'>
							<ListItem className='okr-col1 okr-drag-wrap'>
								<Box className='okr-col1-left'>
									<Box className='okr-status-info'>
										{!isLocked && okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ? (
											<Tooltip
												title={`This item will be available till ${getMonthDate(
													listOkrResult.goalSubmitDate
												)}. Submit it, if you want to keep it.`}
												arrow
											>
												<Chip className='draft-chip' label={t('draft')} />
											</Tooltip>
										) : !isLocked && okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft ? (
											<Tooltip
												title={`This item will be available till ${getMonthDate(
													listOkrResult.goalSubmitDate
												)}. Submit it, if you want to keep it.`}
												arrow
											>
												<Chip className='draft-chip' label={t('draft')} />
											</Tooltip>
										) : (
											<></>
										)}
										{okrMasterData &&
											okrMasterData?.okrNature &&
											okrMasterData?.okrNature.length &&
											okrMasterData?.okrNature.map((item: any, index: number) => (
												<Box className='okr-nature-type-tag' key={index}>
													{okr?.goalNatureId === item.okrNatureId && (
														<Typography className='operational'>{item.name}</Typography>
													)}
												</Box>
											))}
									</Box>
									<Box className='okr-objective' onClick={(e) => handleUserClickOnCard(e, okr)}>
										<Box
											onClick={(e) => {
												e.stopPropagation();
											}}
										>
											{!okr.edit ? (
												<Box className='okr-after-edit'>
													<ListTooltip
														{...props}
														type={1}
														okr={okr}
														objName={okr?.objectiveName || ''}
														description={okr?.objectiveDescription || ''}
														showTasks={okr.totalTask > 0 ? true : false}
													/>
												</Box>
											) : (
												<Fragment>
													<OkrTextEdit
														updateName={updateName}
														updateTextValue={updateTextValue}
														handleClickInputAway={handleClickInputAway}
														okr={okr}
														goalType={1}
													/>
												</Fragment>
											)}
										</Box>
									</Box>
									<Box className='okr-keys card-toggle' onClick={handleUserClickOnCard}>
										<OKRButton
											className={okr.expand ? 'button-blue-kr expand' : 'button-blue-kr collapse'}
											icon={<RightArrowIcon />}
											text={`${okr?.myGoalsDetails?.length} ${t('keyResults')}`}
											handleClick={(e) => expandKeyResult(e, okr, 'expand')}
										/>
										{okr.teamName && okr.teamName.length > 0 && !props.teamsOkr && (
											<Box className='teams-chips'>
												<Tooltip title={okr.teamName} arrow>
													<Chip
														style={{
															backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
															color: getRandomColor(okr?.colorCode),
														}}
														//label={okr.teamName}
														label={getUserName({
															firstName: '',
															lastName: '',
															fullName: okr.teamName || '',
														})}
													/>
												</Tooltip>
												{okr.parentTeamDetail && okr.parentTeamDetail.teamName && (
													<Tooltip title={okr.parentTeamDetail.teamName} arrow>
														<Chip
															style={{
																backgroundColor: getRandomBackgroundColor(okr.parentTeamDetail.backGroundColorCode),
																color: getRandomColor(okr.parentTeamDetail.colorCode),
															}}
															icon={
																<svg
																	width='11'
																	height='11'
																	viewBox='0 0 11 11'
																	fill='none'
																	xmlns='http://www.w3.org/2000/svg'
																>
																	<path
																		d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																		fill={getRandomColor(okr.parentTeamDetail.colorCode)}
																		stroke={getRandomColor(okr.parentTeamDetail.colorCode)}
																		strokeWidth='0.5'
																	/>
																	<path
																		d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																		fill={getRandomColor(okr.parentTeamDetail.colorCode)}
																		stroke={getRandomColor(okr.parentTeamDetail.colorCode)}
																		strokeWidth='0.5'
																	/>
																	<path
																		d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																		fill={getRandomColor(okr.parentTeamDetail.colorCode)}
																		stroke={getRandomColor(okr.parentTeamDetail.colorCode)}
																		strokeWidth='0.5'
																	/>
																</svg>
															}
															//label={okr.parentTeamDetail.teamName}
															//title={okr.parentTeamDetail.teamName}
															label={getUserName({
																firstName: '',
																lastName: '',
																fullName: okr.parentTeamDetail.teamName || '',
															})}
														/>
													</Tooltip>
												)}
											</Box>
										)}
										{/* {!isLocked && okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ? (
											getActionRequiredOkr()
										) : !isLocked && okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft ? (
											getActionRequiredOkr()
										) : (
											<></>
										)} */}
										{!showArchiveList &&
										!isLocked &&
										!currentUser &&
										(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
											(okr.myGoalsDetails &&
												okr.myGoalsDetails.find((item: any) => item.krStatusId !== Enums.KR_STATUS_PENDING))) &&
										((okr.teamId === Enums.ZERO && okr?.employeeId === userDetail?.employeeId) ||
											(okr.teamId !== Enums.ZERO && okr?.owner === userDetail?.employeeId) ||
											(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
												okr.teamId !== Enums.ZERO &&
												okr?.createdBy === userDetail?.employeeId)) ? (
											<OkrFieldActions
												handleListAction={handleListAction}
												showGoalAndKrAttribute={showGoalAndKrAttribute}
												showEditLoader={showEditLoader}
												okr={okr}
												openCFR={openCFR}
												setOpenCFR={setOpenCFR}
												handleCfrOpen={handleCfrOpen}
												type={1}
												settingBtnclassName={
													!checkMandatoryFieldforObjective(okr) && finalSubmitted
														? 'settings-btn settings-btn-error'
														: 'settings-btn'
												}
												{...props}
											/>
										) : (
											!showArchiveList &&
											!isLocked &&
											!currentUser &&
											(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
												(okr.myGoalsDetails &&
													okr.myGoalsDetails.find((item: any) => item.krStatusId !== Enums.KR_STATUS_PENDING))) &&
											((okr.teamId === Enums.ZERO && okr?.employeeId === userDetail?.employeeId) ||
												(okr.teamId !== Enums.ZERO && okr?.owner === userDetail?.employeeId) ||
												(okr.teamId !== Enums.ZERO && checkCanAddKr(okr, null)) ||
												(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
													okr.teamId !== Enums.ZERO &&
													okr?.createdBy === userDetail?.employeeId)) && (
												<OkrFieldActions
													handleListAction={handleListAction}
													showGoalAndKrAttribute={showGoalAndKrAttribute}
													showEditLoader={showEditLoader}
													okr={okr}
													type={1}
													settingBtnclassName={
														!checkMandatoryFieldforObjective(okr) && finalSubmitted
															? 'settings-btn settings-btn-error'
															: 'settings-btn'
													}
													{...props}
													openCFR={openCFR}
													setOpenCFR={setOpenCFR}
													handleCfrOpen={handleCfrOpen}
												/>
											)
										)}

										{currentUser && (
											<OkrFieldActions
												peopleViewActions={true}
												handleListAction={handleListAction}
												showGoalAndKrAttribute={showGoalAndKrAttribute}
												showEditLoader={showEditLoader}
												okr={okr}
												type={1}
												settingBtnclassName={
													!checkMandatoryFieldforObjective(okr) && finalSubmitted
														? 'settings-btn settings-btn-error'
														: 'settings-btn'
												}
												{...props}
												openCFR={openCFR}
												setOpenCFR={setOpenCFR}
												handleCfrOpen={handleCfrOpen}
											/>
										)}
									</Box>
								</Box>
								{props.readOnlyView === true ? (
									<></>
								) : (
									<Box className='okr-col1-right' onClick={(e) => handleUserClickOnCard(e)}>
										<Conversation
											selectTab={'conversation'}
											handleCfrOpen={handleCfrOpen}
											modalCfrData={modalCfrData}
											type={1}
											okr={okr}
											{...props}
										/>
									</Box>
								)}
							</ListItem>
							<ListItem className='okr-col2' onClick={handleUserClickOnCard}>
								<UserAvatarGroup
									{...props}
									contributorDetails={
										okr.contributors && okr.contributors.length && !okr.isCoach
											? okr.contributors
													.slice(1, okr.contributors.length)
													.filter((items: any) => items.goalStatusId === Enums.KR_STATUS_ACCEPTED)
											: okr.isCoach
											? okr.contributors
											: []
									}
									okr={okr}
									addButtonClassName='add-btn'
									avatarClassName=''
									isCoach={okr.isCoach}
									isButtonVisible={false}
									max={3}
									loginUserAvatar={okr.isCoach ? false : okr}
									currentUser={currentUser}
									contributorDetailsType={true}
									isOnHoverVisible={!currentUser && !props.teamsOkr}
									viewType='okrList'
									handleViewAllVirtualAlignments={handleViewAllVirtualAlignments}
									virtualAlignmentList={virtualAlignmentList}
									virtualAlignmentListPopUp={virtualAlignmentListPopUp}
									getVirtuals={getVirtuals}
								/>
							</ListItem>
							<ListItem className='okr-col3'>
								<Box className='date-settings'>
									<Box className='calender-date' onClick={handleUserClickOnCard}>
										{!showArchiveList &&
										!isLocked &&
										!currentUser &&
										(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
											(okr.myGoalsDetails &&
												okr.myGoalsDetails.find((item: any) => item.krStatusId !== Enums.KR_STATUS_PENDING))) &&
										((okr.teamId === Enums.ZERO && okr?.employeeId === userDetail?.employeeId) ||
											(okr.teamId !== Enums.ZERO && okr?.owner === userDetail?.employeeId) ||
											(okr.teamId !== Enums.ZERO && checkCanAddKr(okr, null)) ||
											(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
												okr.teamId !== Enums.ZERO &&
												okr?.createdBy === userDetail?.employeeId)) ? (
											<DatePicker
												currentCycleEndDate={currentCycleEndDate}
												durationCycleDetail={props.durationCycleDetail}
												value={okr.dueDate}
												handleDateChange={(date: any) => {
													setModalPropsOKR({
														open: true,
														type: 'updateDateForOKR',
														message:
															okr?.contributors?.length > 1
																? t('updateObjectiveAttribute')
																: t('updateObjAttrNoContributor'),
														module: 'user',
														data: { date: date, okr: okr },
													});
												}}
												name={''}
												showLabel={false}
												minDate={getMinDate(
													okr?.importedId > 0 && okr.parentStartDate ? okr.parentStartDate : okr?.startDate
												)}
												maxDate={
													okr?.importedId > 0 && okr.parentDueDate ? okr.parentDueDate : new Date(currentCycleEndDate)
												}
												error={''}
												helperText={''}
												format='MMM d'
												handleKeyboardButtonClick={() => {}}
												disableToolbar={false}
												handleEndOfMonthDateSelection={null}
											/>
										) : (
											getMonthDate(okr.dueDate)
										)}
									</Box>
									<Typography variant='body2'>{okr.dueCycle ? `${t('cycle')}: ${okr.dueCycle}` : ''}</Typography>
								</Box>
							</ListItem>
							<ListItem className='okr-col4'>
								<OkrProgressBar
									{...props}
									parentOkr={[]}
									okr={okr}
									type={'okr'}
									t={t}
									showArchiveList={showArchiveList}
									updateProgress={updateProgress}
									showEditLoader={showEditLoader}
									currentUser={currentUser}
									okrMasterData={okrMasterData}
									isScoreLocked={listOkrResult.isScoreLocked}
									enqueueSnackbar={enqueueSnackbar}
								/>
								<Box onClick={handleUserClickOnCard}>
									{(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
										(okr.myGoalsDetails &&
											okr.myGoalsDetails.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2))) && (
										<OkrPopperMenu
											okr={okr}
											type={1}
											t={t}
											currentUser={currentUser}
											handleDeleteOkr={handleDeleteOkr}
											{...props}
											isDeleteBtnVisible={props.teamsOkr && userDetail.employeeId === okr.owner ? false : true}
										/>
									)}
								</Box>
							</ListItem>
						</List>
					</Box>
					<Collapse className='okr-keys-listing' in={okr.expand || expendKeyResult(okr)}>
						{okr.myGoalsDetails &&
							okr.myGoalsDetails.map((kr: any) => (
								<Box
									className={
										highlightKR === kr.goalKeyId
											? 'show-highlighted my-obj-listing-content kr-listing-content orphen-kr-content'
											: 'my-obj-listing-content kr-listing-content orphen-kr-content'
									}
									key={'kr_list' + kr.goalKeyId}
									onClick={(e) => handleUserClickOnCard(e)}
								>
									<Box className='my-obj-listing-inner'>
										<List component='ul'>
											<ListItem className='okr-col1 okr-drag-wrap'>
												<Box className='okr-col1-left'>
													<Box className='okr-objective'>
														<Box
															onClick={(e) => {
																e.stopPropagation();
															}}
														>
															{!kr.edit ? (
																<Box className='okr-after-edit'>
																	<ListTooltip
																		{...props}
																		type={2}
																		kr={kr}
																		objName={kr?.keyDescription || ''}
																		description={kr?.keyNotes || ''}
																		showTasks={kr.totalTask > 0 ? true : false}
																	/>
																</Box>
															) : (
																<OkrTextEdit
																	updateName={updateName}
																	updateTextValue={updateTextValue}
																	handleClickInputAway={handleClickInputAway}
																	showEditLoader={showEditLoader}
																	okr={okr}
																	kr={kr}
																	goalType={2}
																/>
															)}
														</Box>
													</Box>
													<Box className='okr-keys card-toggle'>
														<OKRButton
															className='button-gray-kr'
															icon={kr?.importedId ? <LinkIcon /> : ''}
															text={'Key Result'}
														/>
														{kr.teamName && kr.teamName.length > 0 && (
															<Box className='teams-chips'>
																<Tooltip title={kr.teamName} arrow>
																	<Chip
																		style={{
																			backgroundColor: getRandomBackgroundColor(kr?.backGroundColorCode),
																			color: getRandomColor(kr?.colorCode),
																		}}
																		//label={kr.teamName}
																		label={getUserName({
																			firstName: '',
																			lastName: '',
																			fullName: kr.teamName || '',
																		})}
																	/>
																</Tooltip>
																{kr.parentTeamDetail && kr.parentTeamDetail.teamName && (
																	<Tooltip title={kr.parentTeamDetail.teamName} arrow>
																		<Chip
																			style={{
																				backgroundColor: getRandomBackgroundColor(
																					kr.parentTeamDetail.backGroundColorCode
																				),
																				color: getRandomColor(kr.parentTeamDetail.colorCode),
																			}}
																			icon={
																				<svg
																					width='11'
																					height='11'
																					viewBox='0 0 11 11'
																					fill='none'
																					xmlns='http://www.w3.org/2000/svg'
																				>
																					<path
																						d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																						fill={getRandomColor(kr.parentTeamDetail.colorCode)}
																						stroke={getRandomColor(kr.parentTeamDetail.colorCode)}
																						strokeWidth='0.5'
																					/>
																					<path
																						d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																						fill={getRandomColor(kr.parentTeamDetail.colorCode)}
																						stroke={getRandomColor(kr.parentTeamDetail.colorCode)}
																						strokeWidth='0.5'
																					/>
																					<path
																						d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																						fill={getRandomColor(kr.parentTeamDetail.colorCode)}
																						stroke={getRandomColor(kr.parentTeamDetail.colorCode)}
																						strokeWidth='0.5'
																					/>
																				</svg>
																			}
																			//label={kr.parentTeamDetail.teamName}
																			//title={okr.parentTeamDetail.teamName}
																			label={getUserName({
																				firstName: '',
																				lastName: '',
																				fullName: kr.parentTeamDetail.teamName || '',
																			})}
																		/>
																	</Tooltip>
																)}
															</Box>
														)}
														{(currentUser || kr.isCollaborator) && !kr.isContributor && !isLocked ? (
															<Fragment>
																<OKRButton
																	className='alignment-btn'
																	icon={<ContributorIcon />}
																	title={t('becomeAContributor')}
																	//text={t('becomeAContributor')}
																	handleClick={(event: any) => handleBecomeAContributorClick(event, kr, okr)}
																/>
															</Fragment>
														) : kr.isContributor &&
														  userDetail &&
														  kr.contributors[0].employeeId !== userDetail.employeeId ? (
															<Fragment>
																<OKRButton
																	className='alignment-btn'
																	icon={<AlignedAsContributor />}
																	title={t('alignedAsContributor')}
																	//text={t('alignedAsContributor')}
																/>
															</Fragment>
														) : (
															''
														)}
														{!isLocked && kr.krStatusId === Enums.KR_STATUS_PENDING ? (
															<Box className='action-message-wrap'>
																<Box className='action-message'>
																	<InfoIcon />
																	<Typography variant='body2'>{t('actionRequired')}</Typography>
																</Box>

																<Box className='orphen-action-btn'>
																	<OKRButton
																		className='button-accept'
																		text={'Accept'}
																		handleClick={() =>
																			setOpenDrawer({ open: true, okr, kr, type: 'accept', KRType: 'WithParent' })
																		}
																	/>
																	<OKRButton
																		className='button-decline'
																		text={'Decline'}
																		handleClick={() =>
																			setOpenDrawer({ open: true, okr, kr, type: 'decline', KRType: 'WithParent' })
																		}
																	/>
																</Box>
															</Box>
														) : (
															!isLocked &&
															!showArchiveList &&
															!currentUser &&
															// kr.teamId !== Enums.ZERO &&
															(kr?.owner === userDetail?.employeeId ||
																(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
																	okr.teamId !== Enums.ZERO &&
																	okr?.createdBy === userDetail?.employeeId) ||
																checkCanAddKr(okr, kr)) && (
																<OkrFieldActions
																	openCFR={openCFR}
																	setOpenCFR={setOpenCFR}
																	handleCfrOpen={handleCfrOpen}
																	handleListAction={handleListAction}
																	showGoalAndKrAttribute={showGoalAndKrAttribute}
																	showEditLoader={showEditLoader}
																	okr={okr}
																	kr={kr}
																	type={2}
																	{...props}
																	settingBtnclassName={
																		!checkMandatoryFieldforKR(kr) && finalSubmitted
																			? 'settings-btn settings-btn-error'
																			: 'settings-btn'
																	}
																/>
															)
														)}

														{currentUser && (
															<OkrFieldActions
																peopleViewActions={true}
																openCFR={openCFR}
																setOpenCFR={setOpenCFR}
																handleCfrOpen={handleCfrOpen}
																handleListAction={handleListAction}
																showGoalAndKrAttribute={showGoalAndKrAttribute}
																showEditLoader={showEditLoader}
																okr={okr}
																kr={kr}
																type={2}
																{...props}
																settingBtnclassName={
																	!checkMandatoryFieldforKR(kr) && finalSubmitted
																		? 'settings-btn settings-btn-error'
																		: 'settings-btn'
																}
															/>
														)}
													</Box>
												</Box>
												{props.readOnlyView === true ? (
													<></>
												) : (
													<Box className='okr-col1-right' onClick={(e) => handleUserClickOnCard(e)}>
														<Conversation
															selectTab={'conversation'}
															handleCfrOpen={handleCfrOpen}
															modalCfrData={modalCfrData}
															kr={kr}
															type={2}
															{...props}
														/>
													</Box>
												)}
											</ListItem>
											<ListItem className='okr-col2'>
												{props.teamsOkr ? (
													<UserAvatarGroup
														{...props}
														contributorDetails={
															kr.contributors && kr.contributors.length
																? kr.contributors.filter((itemKR: any) => !itemKR.isSource)
																: []
														}
														addButtonClassName='add-btn'
														avatarClassName=''
														isButtonVisible={
															!isLocked &&
															!showArchiveList &&
															kr.krStatusId === Enums.KR_STATUS_ACCEPTED &&
															userDetail?.employeeId === okr?.owner
														}
														max={3}
														handleAddUserClick={(event: any) => handleAddUserClick(event, kr, okr)}
														loginUserAvatar={
															kr.contributors && kr.contributors.length
																? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	: okr
																: okr
														}
														currentUser={currentUser}
														contributorDetailsType={true}
														showTarget={true}
													/>
												) : (
													<UserAvatarGroup
														{...props}
														contributorDetails={
															kr.contributors && kr.contributors.length && okr.goalStatusId === Enums.GOAL_STATUS_PUBLIC
																? kr.contributors.filter((itemKR: any) => !itemKR.isSource)
																: okr.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
																  okr.goalStatusId === Enums.GOAL_STATUS_ARCHIVE
																? kr.contributors.filter((itemKR: any) => !itemKR.isSource)
																: []
														}
														addButtonClassName='add-btn'
														avatarClassName=''
														isButtonVisible={
															!isLocked &&
															!showArchiveList &&
															!okr.isPrivate &&
															kr.krStatusId === Enums.KR_STATUS_ACCEPTED &&
															isKrContributor(okr, kr)
														}
														max={3}
														handleAddUserClick={(event: any) => handleAddUserClick(event, kr, okr)}
														loginUserAvatar={
															kr.contributors && kr.contributors.length
																? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	? kr.contributors.find((itemKR: any) => itemKR.isSource)
																	: okr
																: okr
														}
														currentUser={currentUser}
														contributorDetailsType={true}
														showTarget={true}
													/>
												)}
											</ListItem>
											<ListItem className='okr-col3'>
												<Box className='date-settings'>
													<Box className='calender-date'>
														{!isLocked &&
														!showArchiveList &&
														!currentUser &&
														kr.keyDescription &&
														kr.keyDescription.trim() !== '' &&
														// kr.teamId !== Enums.ZERO &&
														(kr?.owner === userDetail?.employeeId ||
															(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
																okr.teamId !== Enums.ZERO &&
																okr?.createdBy === userDetail?.employeeId) ||
															checkCanAddKr(okr, kr)) ? (
															<DatePicker
																id={'kr-due-date'}
																value={kr.dueDate}
																handleDateChange={(date: any) => {
																	if (kr.contributors.length > 1) {
																		setModalPropsOKR({
																			open: true,
																			type: 'updateDateForKR',
																			message: t('updateKRAttribute'),
																			module: 'user',
																			data: { date: date, okr: kr },
																		});
																	} else {
																		updateDashboardDueDate(date, kr, 2);
																	}
																}}
																name={''}
																showLabel={true}
																minDate={new Date(kr.startDate || new Date())}
																maxDate={new Date(kr.dueDate || new Date())}
																error={''}
																helperText={''}
																format='MMM d'
																disableToolbar={false}
																durationCycleDetail={props.durationCycleDetail}
																handleEndOfMonthDateSelection={(details: any) => {}}
															/>
														) : (
															getMonthDate(kr.dueDate)
														)}
													</Box>
													<Typography variant='body2'>
														{okr.dueCycle ? `${t('cycle')}: ${okr.dueCycle}` : ''}
													</Typography>
												</Box>
											</ListItem>
											<ListItem className='okr-col4'>
												{kr.hasRecent === true &&
													!isLocked &&
													!showArchiveList &&
													!currentUser &&
													kr.contributors.length > 0 &&
													(okr?.owner === userDetail?.employeeId ||
														(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
															okr.teamId !== Enums.ZERO &&
															okr?.createdBy === userDetail?.employeeId) ||
														(okr.goalTypeId !== 1 &&
															okr.myGoalsDetails &&
															kr.krStatusId !== Enums.KR_STATUS_PENDING)) && (
														<DeltaKrPopper {...props} recentContribution={kr.recentContributorData} kr={kr} />
													)}
												<OkrProgressBar
													{...props}
													parentOkr={okr}
													okr={kr}
													type={'kr'}
													t={t}
													updateProgress={updateProgress}
													showEditLoader={showEditLoader}
													currentUser={currentUser}
													okrMasterData={okrMasterData}
													teamsOkr={props.teamsOkr}
													showArchiveList={showArchiveList}
													isScoreLocked={listOkrResult.isScoreLocked}
													enqueueSnackbar={enqueueSnackbar}
												/>
												{!isLocked &&
													(kr.krStatusId === Enums.KR_STATUS_PENDING ? (
														<OkrPopperMenu
															okr={okr}
															kr={kr}
															type={4}
															t={t}
															handleDeleteOkr={handleDeleteOkr}
															KRType={'WithParent'}
															handleAcceptDeclineClick={handleAcceptDeclineClick}
															{...props}
															currentUser={currentUser}
														/>
													) : (
														<OkrPopperMenu
															okr={okr}
															kr={kr}
															type={2}
															t={t}
															handleDeleteOkr={handleDeleteOkr}
															{...props}
															currentUser={currentUser}
															isDeleteBtnVisible={props.teamsOkr && userDetail.employeeId === okr.owner ? false : true}
														/>
													))}
											</ListItem>
										</List>
									</Box>
								</Box>
							))}
						{newKeyList &&
							newKeyList.length > 0 &&
							newKeyList.map((item: any) => (
								<Box className=''>
									<Box
										className='my-obj-listing-content kr-listing-content orphen-kr-content'
										key={`newly_added_key_${item.id}`}
										onClick={(e) => handleUserClickOnCard(e)}
									>
										<Box className='my-obj-listing-inner'>
											<List component='ul'>
												<ListItem className='okr-col1'>
													<Box
														className='add-kr-textfield'
														key={`newly_added_key_${item.id}`}
														onClick={handleUserClickOnCard}
													>
														<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
															<TextField
																value={item.keyDescription}
																className='add-kr'
																multiline
																rows={2}
																placeholder={t('addKeyRes')}
																InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
																onChange={(e: any) => handleNewKeyResultChange(e.target.value, 'keyDescription', item)}
																error={isAddClicked && !Boolean(item.keyDescription)}
																autoFocus
																onFocus={handleKRFocus}
																onBlur={handleKRBlur}
															/>
														</Box>
														{item.keyDescription && item.keyDescription.trim() !== '' && (
															<Box className='okr-field-actions'>
																<OKRButton
																	title={t('KrAttributeText')}
																	className={
																		!checkMandatoryFieldforKR(item) && finalSubmitted
																			? 'settings-btn settings-btn-error'
																			: 'settings-btn'
																	}
																	handleClick={(e: any) => {
																		props.updateCalloutPanel && props.updateCalloutPanel('');
																		setTimeout(() => {
																			props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
																		}, 500);

																		showGoalAndKrAttribute(e, okr, item, 2, 1, setNewKeyList);
																		removeLocalStorageItem('showCallouts');
																	}}
																	icon={<SettingsIcon />}
																/>

																<OKRButton
																	title={t('delete')}
																	handleClick={() => deleteNewKeyResult(okr, item)}
																	className='delete-btn'
																	icon={<DeleteIcon />}
																	//text={t('delete')}
																/>
															</Box>
														)}
													</Box>
												</ListItem>

												{(item.keyDescription && item.keyDescription.trim() !== '') || krFocus ? (
													<Fragment>
														<ListItem className='okr-col2 contributors newKrList'>
															<Box className='okr-col2'>
																<Box className='contributors-avatar-group'>
																	<UserAvatarGroup
																		{...props}
																		contributorDetails={item?.contributors}
																		avatarClassName=''
																		isButtonVisible={false}
																		max={3}
																		handleAddUserClick={() => {}}
																		loginUserAvatar={
																			okr?.isCoach === true
																				? {
																						firstName: okr?.ownerFirstName,
																						lastName: okr?.ownerLastName,
																						imagePath: okr?.ownerImagePath,
																						employeeId: okr?.employeeId,
																				  }
																				: loginUserAvatar
																		}
																		currentUser={false}
																		contributorDetailsType={true}
																	/>
																	{item?.contributors.length <= 0 && (
																		<AvatarGroup max={3} className='contributor-list'>
																			<Skeleton variant='circle' animation={false}>
																				<Avatar />
																			</Skeleton>
																			<Skeleton variant='circle' animation={false}>
																				<Avatar />
																			</Skeleton>
																		</AvatarGroup>
																	)}
																</Box>
															</Box>
														</ListItem>

														<ListItem className='okr-col3 newKrList'>
															<Box className='date-settings'>
																<Box className='calender-date'>
																	{!isLocked &&
																	!showArchiveList &&
																	!currentUser &&
																	item.keyDescription &&
																	item.keyDescription.trim() !== '' &&
																	(item?.owner === userDetail?.employeeId ||
																		(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT &&
																			okr.teamId !== Enums.ZERO &&
																			okr?.createdBy === userDetail?.employeeId) ||
																		checkCanAddKr(okr, item)) ? (
																		<DatePicker
																			id={'kr-due-date'}
																			value={item.dueDate}
																			handleDateChange={(date: any) => {
																				if (item.contributors.length > 0) {
																					setModalPropsOKR({
																						open: true,
																						type: 'updateDateForKRNew',
																						message: t('updateKRAttribute'),
																						module: 'user',
																						data: { date: date, okr: item },
																					});
																				} else {
																					handleNewKeyResultChange(date, 'dueDate', item);
																				}
																			}}
																			name={''}
																			showLabel={true}
																			minDate={new Date(item.startDate || new Date())}
																			maxDate={new Date(item.dueDate || new Date())}
																			error={''}
																			helperText={''}
																			format='MMM d'
																			disableToolbar={false}
																			durationCycleDetail={props.durationCycleDetail}
																			handleEndOfMonthDateSelection={(details: any) => {}}
																		/>
																	) : (
																		getMonthDate(item.dueDate)
																	)}
																</Box>
																<Typography variant='body2'>
																	{okr.dueCycle ? `${t('cycle')}: ${okr.dueCycle}` : ''}
																</Typography>
															</Box>
														</ListItem>
														<ListItem className='okr-col4 newKrList'>
															<OkrProgressBar
																{...props}
																parentOkr={okr}
																okr={okr}
																type={'kr'}
																t={t}
																updateProgress={updateProgress}
																showEditLoader={showEditLoader}
																currentUser={currentUser}
																okrMasterData={okrMasterData}
																teamsOkr={props.teamsOkr}
																showArchiveList={showArchiveList}
																newKr={true}
																isScoreLocked={listOkrResult.isScoreLocked}
																enqueueSnackbar={enqueueSnackbar}
															/>
														</ListItem>
													</Fragment>
												) : (
													''
												)}
											</List>
										</Box>
									</Box>
								</Box>
							))}
						{checkPermission(props.getPermissionResult?.employeePermissions, createOkrs) ? (
							<Box className='key-result-action'>
								{!showArchiveList &&
									!isLocked &&
									!currentUser &&
									!isCollaboratorOkr(okr) &&
									checkCanAddKr(okr, null, true) && (
										<Fragment>
											<OKRButton
												className='add-key-btn'
												handleClick={(e: any) => addNewKeyResult(e, okr)}
												icon={<AddIconSvg />}
												text={'Add Key Result'}
											/>
										</Fragment>
									)}
							</Box>
						) : (
							<></>
						)}
					</Collapse>
					{okr.expand && (
						<Box className='drafted-okr-actions' onClick={handleUserClickOnCard}>
							{/* <Box> */}
							{!showArchiveList && okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT && !isLocked ? (
								<Fragment>
									<OKRButton
										className='button-blue-text draft-btn'
										//icon={<SaveAsDraft />}
										text={t('saveAsDraft')}
										handleClick={(e: any) => checkNewKrChanges(e, okr, 3)}
									/>
									{/* <OKRButton
											handleClick={(e: any) => handleDeleteOkr(e, okr, '', 5)}
											className='button-gray-text draft-delete-btn'
											icon={<DeleteIcon />}
											text={t('deleteDraft')}
										/> */}
									<Typography>{t('orLabel')}</Typography>
								</Fragment>
							) : showArchiveList &&
							  okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE &&
							  okr?.isLastStatusDraft &&
							  !isLocked ? (
								<Fragment>
									<OKRButton
										className='button-blue-text draft-btn'
										icon={<SaveAsDraft />}
										text={t('saveAsDraft')}
										handleClick={(e: any) => checkNewKrChanges(e, okr, 3)}
									/>
									{/* <OKRButton
											handleClick={(e: any) => handleDeleteOkr(e, okr, '', 5)}
											className='button-gray-text draft-delete-btn'
											icon={<DeleteIcon />}
											text={'Delete Draft'}
										/> */}
									<Typography>{t('orLabel')}</Typography>
								</Fragment>
							) : (
								<></>
							)}
							{/* </Box> */}
							{!isLocked &&
								((okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.myGoalsDetails.length) ||
									(okr?.goalStatusId !== Enums.GOAL_STATUS_ARCHIVE &&
										(okr?.goalStatusId === Enums.GOAL_STATUS_DRAFT ||
											isAddClicked ||
											(okr?.goalStatusId === Enums.GOAL_STATUS_ARCHIVE && okr?.isLastStatusDraft)))) && (
									<Box onClick={handleUserClickOnCard}>
										{/* <OKRButton
											className='button-blue-text'
											text={'Cancel'}
											handleClick={(e: any) => saveChanges(e, okr, 1)}
										/> */}
										<OKRButton
											className='button-blue-filled'
											text={t('createObjective')}
											disabled={
												hasEmptyKr()
											}
											handleClick={(e: any) => checkNewKrChanges(e, okr, 2)}
										/>
									</Box>
								)}
						</Box>
					)}
				</Box>
			</Box>
			{krModalProps.open && (
				<AlertDialog
					module={krModalProps.module ? krModalProps.module : 'goals'}
					message={krModalProps.message}
					handleCloseModal={handleCloseKrModal}
					modalOpen={krModalProps.open}
				/>
			)}

			<OKRDrawer
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t('virtuallylinked', { count: okr.virtualAlignmentCount })}
				// loader={loader}
				children={
					<VirtualAlignment
						t={t}
						okr={okr}
						virtualAlignmentList={virtualAlignmentList}
						sortVirtualAlignmentList={sortVirtualAlignmentList}
						sortOrder={sortOrder}
						sortingColumn={sortingColumn}
					/>
				}
				moreButton={false}
				handleDrawerClose={(event: any) => handleDrawerClose(event)}
				handleSaveClick={(event: any) => handleDrawerClose(event)}
				handleCancelClick={(event: any) => handleDrawerClose(event)}
				hideDefaultButton={true}
				// isSaveButtonDisabled={isGoalAttributeUpdated()}
			/>
			{modalPropsOKR.open && (
				<AlertDialog
					module={modalPropsOKR.module ? modalPropsOKR.module : 'user'}
					message={modalPropsOKR.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalPropsOKR.open}
					isCancel={modalPropsOKR.module === 'validateForm' ? true : false}
				/>
			)}
			{
				<OKRDrawer
					open={openCFR}
					drawerClassName='okr-right-panel ok-cfr-panel'
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={''}
					drawerHead={false}
					// loader={loader}
					children={
						<Cfr
							isCfrUpdated={isCfrUpdated}
							setIsCfrUpdated={setIsCfrUpdated}
							selectTab={currentTab}
							{...props}
							kr={modalCfrData.kr}
							okr={modalCfrData.okr}
							type={modalCfrData.type}
							setIsTaskModified={setIsTaskModified}
							setShowDialog={setShowDialog}
							showDialog={showDialog}
						/>
					}
					moreButton={false}
					handleDrawerClose={(event: any) => handleCfrDrawerClose(event)}
					handleSaveClick={(event: any) => handleCfrDrawerClose(event)}
					handleCancelClick={(event: any) => handleCfrDrawerClose(event)}
					hideDefaultButton={true}
				/>
			}
		</Fragment>
	);
};
