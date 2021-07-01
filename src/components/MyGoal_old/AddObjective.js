/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, Fragment, useEffect, useRef } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	TextField,
	InputLabel,
	ButtonGroup,
	Button,
	Select,
	MenuItem,
	Link,
	FormControlLabel,
	Checkbox,
	Collapse,
} from '@material-ui/core';
import clone from 'clone';
import { useSnackbar } from 'notistack';
import DateFnsUtils from '@date-io/date-fns';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import { AddIconSvg, CalenderIcon } from '../../config/svg/CommonSvg';
import { TopArrowIcon, RightArrowIcon } from '../../config/svg/ArrowSvg';
import AddKeyResult from './OkrkeyResults';
import { getLocalStorageItem, setLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import LinearLoader from '../Common/Loader';
import AlertDialog from '../Common/Dialog';
import { formatDate, getFullName } from '../../config/utils';
import KeyList from './keyList';
import AssignContributor from '../OkrAction/AssignContributor';
import { IS_VISIBLE } from '../../config/constant';
import { useTranslation } from 'react-i18next';

export const AddObjective = (props) => {
	const { addGoalsStatus, addKey, editGoalsStatus, open, handleDrawerClose } = props;
	const { t } = useTranslation();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const selectedYear = getLocalStorageItem('year');
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || 0;
	const cycleDuration = getLocalStorageItem('cycleDuration') || '';
	const isPrivateObjective = getLocalStorageItem('isPrivate') || false;
	const staticData = {
		year: selectedYear,
		objectiveId: 0,
		goalObjectiveId: 0,
		employeeId: userDetail ? userDetail.employeeId : '',
		isPrivate: false,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: cycleId,
		startDate: formatDate(new Date()),
		endDate: formatDate(cycleEndDate),
		importedType: 0,
		importedId: 0,
		contributors: [],
		myGoalsDetails: [],
		selectedUser: [],
	};

	const [okrLink, setOkrLink] = useState('createObjective');
	const [goal, setGoal] = useState(staticData);
	const [isFormSubmit, setIsFormSubmit] = useState(false);
	const [showKeyResult, setShowKeyResult] = useState(false);
	const [loader, setLoader] = useState(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', isCancel: false });
	const [checkSaveType, setCheckSaveType] = useState(1);
	const { enqueueSnackbar } = useSnackbar();
	const [isUpdate, setIsUpdate] = useState(false);
	const [isKeyResultAdded, setIsKeyResultAdded] = useState(false);
	const [checkUpdate, setCheckUpdate] = useState(false);
	const [isDeleteKr, setIsDeleteKr] = useState(false);
	const [checkOkrEndDate, setCheckOkrEndDate] = useState(true);
	const [checkContributorRemove, setCheckContributorRemove] = useState(false);
	const [deleteKr, setDeleteKr] = useState(false);
	const childRef = useRef();

	useEffect(() => {
		if (addGoalsStatus === 'success' || addGoalsStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				props.handleDrawerClose('', addGoalsStatus);
			}
			if (addGoalsStatus === 'success') {
				resetData();
			} else {
				props.updateStatus();
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addGoalsStatus]);

	useEffect(() => {
		if (editGoalsStatus === 'success') {
			enqueueSnackbar(t('goalUpdatedSuccess'), { variant: 'success', autoHideDuration: 5000 });
			props.updateStatus();
			props.handleDrawerClose('', editGoalsStatus);
			setLoader(false);
			resetData();
		} else if (editGoalsStatus === 'error') {
			setLoader(false);
			enqueueSnackbar(t('errorOnGoalUpdate'), { variant: 'error', autoHideDuration: 5000 });
			props.updateStatus();
		}
	}, [editGoalsStatus]);

	useEffect(() => {
		if (addKey.open) {
			const { objective } = props;
			delete objective.parent;
			delete objective.children;
			delete objective._children;
			delete objective._children_okr;
			const cloned = clone(objective);
			delete cloned.parent;
			delete cloned.children;
			delete cloned._children;
			const { myGoalsDetails, goalObjectiveId } = cloned;
			const updated = myGoalsDetails.map((item) => {
				delete item.parent;
				delete item.children;
				delete item._children;
				delete objective._children_okr;
				const newItems = { ...item };
				newItems.selectedUser = [...item.contributors];
				newItems.contributors = [...item.contributors.map((data) => data.employeeId)];
				return newItems;
			});

			setGoal({
				...cloned,
				objectiveCycleId: cycleId,
				year: selectedYear,
				selectedUser: cloned.contributors,
				contributors: [...cloned.contributors.map((item) => item.employeeId)],
				myGoalsDetails: [...updated],
			});
			if (
				addKey.type === 'addKey' ||
				addKey.type === 'editKey' ||
				addKey.type === 'assignKr' ||
				addKey.type === 'assignOkr'
			) {
				setLocalStorageItem('currentKey', goalObjectiveId);
				setIsKeyResultAdded(false);
				setShowKeyResult(true);
			} else {
				removeLocalStorageItem('currentKey');
				setShowKeyResult(false);
			}
		} else {
			removeLocalStorageItem('currentKey');
			setShowKeyResult(false);
			setGoal(staticData);
		}

		return () => {
			setGoal(staticData);
		};
	}, [addKey]);

	const handleDateChange = (date, name) => {
		setGoal({ ...goal, [name]: date ? formatDate(date) : null });
	};

	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value);
		setOkrLink(event.target.value);
	};

	const resetData = () => {
		setIsKeyResultAdded(() => false);
		setCheckUpdate(() => false);
		setIsFormSubmit(() => false);
		setShowKeyResult(() => false);
		setGoal(() => staticData);
		setIsUpdate(false);
		setCheckContributorRemove(false);
	};

	const deleteJsonKey = (data) => {
		delete data['selectedUser'];
		data.forEach((item) => {
			delete item['selectedUser'];
			item.myGoalsDetails.forEach((keys) => delete keys['selectedUser']);
		});

		return data;
	};

	useEffect(() => {
		if (isKeyResultAdded && showKeyResult && isFormSubmit) {
			if (checkValidation()) {
				setIsFormSubmit(true);
				let data = [{ ...goal }];
				data = deleteJsonKey(data);
				setLoader(true);
				if (addKey.type !== 'addObjective') {
					data[0].source = data[0].source && data[0].source > 0 ? data[0].source : data[0].goalObjectiveId;
					props.editMyGoals(data);
					resetData();
				} else {
					data[0].source = 0;
					props.addMyGoals(data);
				}
			}
		}
	}, [isKeyResultAdded]);

	const submitRequest = (e, type) => {
		e.preventDefault();
		setIsFormSubmit(true);
		let isApiCall = 0;
		if (showKeyResult && !isKeyResultAdded) {
			isApiCall = 1;
			childRef.current.callAddKeyForm(true);
		}
		setCheckSaveType(type);

		if (isApiCall === 0 && checkValidation()) {
			setLoader(true);
			let data = [{ ...goal }];
			data[0].source = 0;
			data = deleteJsonKey(data);
			props.addMyGoals(data);
		}
	};

	const submitEditRequest = (e) => {
		if (e) {
			e.preventDefault();
		}
		setIsFormSubmit(true);
		let isUpdateCheck = isUpdate;
		let isApiCall = 0;
		if (showKeyResult === true && isKeyResultAdded === false && isUpdateCheck === false && isDeleteKr === false) {
			isApiCall = 1;
			childRef.current.callAddKeyForm();
		}

		setCheckSaveType(0);
		if (checkForNewChanges() === false && showKeyResult === false) {
			isUpdateCheck = true;
			isApiCall = 0;
		}
		if (checkValidation() && isUpdateCheck && isApiCall === 0) {
			setLoader(true);
			let data = [{ ...goal }];
			data = deleteJsonKey(data);
			data[0].source = data[0].source && data[0].source > 0 ? data[0].source : data[0].goalObjectiveId;
			props.editMyGoals(data);
		}
	};

	const callUpdateKey = async (item, type) => {
		if (type === 1) {
			setShowKeyResult(true);
			setTimeout(() => {
				childRef.current.callUpdateKeyDetail(item, type);
			}, 100);
		} else {
			setDeleteKr(true);

			const data = `goalType=2&goalId=${item.goalKeyId}&employeeId=${goal.employeeId}`;
			const resp = await props.deleteObjective(data);
			if (resp.status !== 200) {
				enqueueSnackbar(t('errorOnRemovingKr'), { variant: 'error', autoHideDuration: 3000 });
			} else {
				getAndUpdateObjective();
				setIsUpdate(true);

				// updateKeyDetail('', '', 'goalKeyId', item, type);
				enqueueSnackbar(t('krRemovedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			}
		}
	};

	const checkObjectiveValidation = () => {
		if (goal.objectiveName === '') {
			enqueueSnackbar(t('objectiveRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (goal.objectiveName.length > 250) {
			enqueueSnackbar(t('objectiveMaxLengthMsg'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (!goal.startDate) {
			enqueueSnackbar(t('startDateRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (!goal.endDate) {
			enqueueSnackbar(t('endDateRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		}
		return true;
	};

	const checkValidation = () => {
		if (goal.objectiveName === '') {
			enqueueSnackbar(t('objectiveRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (goal.objectiveName.length > 250) {
			enqueueSnackbar(t('objectiveMaxLengthMsg'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (!goal.startDate) {
			enqueueSnackbar(t('startDateRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (!goal.endDate) {
			enqueueSnackbar(t('endDateRequired'), { variant: 'error', autoHideDuration: 3000 });
			return false;
		} else if (
			goal.myGoalsDetails.length === 0 ||
			goal.myGoalsDetails.find((item) => item.keyDescription === '' || !item.dueDate)
		) {
			if (!showKeyResult || isDeleteKr) {
				enqueueSnackbar(t('atLeast1KrMsg'), {
					variant: 'error',
					autoHideDuration: 3000,
				});
			} else {
				if (childRef && childRef.current) {
					childRef.current.validations();
				}
			}
			return false;
		} else if (checkOkrEndDate && checkForValidOkrEndDate()) {
			setModalProps({
				open: true,
				type: 'checkOkrEndDate',
				message: t('krEndDateLessMsg'),
				isCancel: false,
			});
			return false;
		}

		return true;
	};

	const checkForValidOkrEndDate = () => {
		if (goal.myGoalsDetails.length > 0) {
			const data = goal.myGoalsDetails.find((item) => {
				if (new Date(item.dueDate) > new Date(goal.endDate)) {
					return true;
				} else {
					return false;
				}
			});
			return data ? true : false;
		}
	};

	const checkObjAttribute = () => {
		if (goal.objectiveName === '') {
			return false;
		} else if (!goal.startDate) {
			return false;
		} else if (!goal.endDate) {
			return false;
		}
		return true;
	};

	const handleChange = (e, name) => {
		e.preventDefault();
		const { target } = e;
		if (name === 'objectiveName' && target.value.length > 250) {
			return false;
		} else {
			setGoal({ ...goal, [name]: target.value });
		}
	};

	const handleCheckChange = (event) => {
		if (goal.goalObjectiveId && goal.contributors.length > 0 && event.target.checked) {
			setModalProps({
				open: true,
				type: 'checkOkrIsPrivate',
				message: t('changeToPrivateOkrAlert'),
			});
		} else {
			setGoal(() => ({ ...goal, isPrivate: event.target.checked }));
		}
	};

	const showAddKeyResult = (showKey) => {
		if (checkObjectiveValidation()) {
			setShowKeyResult(true);
		}
	};

	const getAndUpdateObjective = async () => {
		const data = `goalObjectiveId=${goal.goalObjectiveId}&cycle=${cycleId}&year=${selectedYear}`;
		try {
			const response = await props.getGoalsDetails(data);
			if (response && response.status === 200 && response.data && response.data.entity) {
				if (response.data.entity) {
					const respData = response.data.entity;

					const cloned = respData;
					const updated = cloned.myGoalsDetails.map((item) => {
						const newItems = { ...item };
						newItems.highlight = false;
						newItems.selectedUser = [...item.contributors];
						newItems.contributors = [...item.contributors.map((data) => data.employeeId)];

						return newItems;
					});

					setGoal({
						...cloned,
						objectiveCycleId: cycleId,
						year: selectedYear,
						selectedUser: cloned.contributors,
						contributors: [...cloned.contributors.map((item) => item.employeeId)],
						myGoalsDetails: [...updated],
					});
				}
				setDeleteKr(false);
			}
		} catch (e) {
			console.log(e);
		}
	};

	const addKeyDetail = (detail, type, formSubmit) => {
		const contributors = [...new Set([...goal.contributors, ...detail.contributors])];
		const updatedKeyDetail = [...goal.myGoalsDetails, { ...detail }];
		setGoal({ ...goal, contributors, myGoalsDetails: updatedKeyDetail });
		if (detail.highlight) {
			try {
				if (type === 2 && addKey && (addKey.type === 'editOkr' || addKey.type === 'addKey')) {
					let dataToSave = [{ ...goal, contributors, myGoalsDetails: updatedKeyDetail }];
					dataToSave = deleteJsonKey(dataToSave);
					props.updateGoalDetails(dataToSave).then((resp) => {
						if (resp.status === 200) {
							getAndUpdateObjective();
						}
					});
				} else {
					if (!Boolean(formSubmit)) {
						setTimeout(() => {
							const updatedKeyDetail = [...goal.myGoalsDetails, { ...detail, highlight: false }];
							setGoal({ ...goal, contributors, myGoalsDetails: updatedKeyDetail });
						}, 3000);
					}
				}
			} catch (e) {}
		}
	};

	const updateKeyDetail = (value, name, keyToRemove, deleteKr, type, isEdit, employeeId) => {
		if (keyToRemove && deleteKr && type === 2) {
			const updatedList = goal.myGoalsDetails.filter((item) => item[keyToRemove] !== deleteKr[keyToRemove]);
			setGoal({ ...goal, myGoalsDetails: updatedList });
		} else if (keyToRemove && deleteKr && type === 1) {
			const updatedList = goal.myGoalsDetails.map((item) => {
				if (item[keyToRemove] === deleteKr[keyToRemove]) {
					item.isEdit = isEdit;
					if (name === '') {
						item.keyDescription = deleteKr.keyDescription;
						item.dueDate = deleteKr.dueDate;
						item.contributors = deleteKr.contributors;
						item.selectedUser = deleteKr.selectedUser;
					} else {
						item[name] = value;
					}
				} else {
					item.isEdit = false;
				}
				return item;
			});
			setIsUpdate(true);
			if (name === 'contributors') {
				if (employeeId) {
					const ifExistInMyGoal = goal.myGoalsDetails.find((detail) =>
						detail.contributors.find((item) => item === employeeId)
					);
					if (!ifExistInMyGoal) {
						setGoal({
							...goal,
							contributors: [...new Set([...goal.contributors.filter((item) => item !== employeeId)])],
							myGoalsDetails: updatedList,
						});
					}
				} else {
					setGoal({
						...goal,
						contributors: [...new Set([...goal.contributors, ...value])],
						myGoalsDetails: updatedList,
					});
				}
			} else {
				setGoal({
					...goal,
					myGoalsDetails: updatedList,
				});
			}
		} else {
			const updatedList = goal.myGoalsDetails.map((item) => {
				if (item.goalKeyId === addKey.id) {
					item[name] = value;
				}
				return item;
			});
			if (name === 'contributors') {
				if (employeeId) {
					const ifExistInMyGoal = goal.myGoalsDetails.find((detail) =>
						detail.contributors.find((item) => item === employeeId)
					);
					if (!ifExistInMyGoal) {
						setGoal({
							...goal,
							contributors: [...new Set([...goal.contributors.filter((item) => item !== employeeId)])],
							myGoalsDetails: updatedList,
						});
					}
				} else {
					setGoal({
						...goal,
						contributors: [...new Set([...goal.contributors, ...value])],
						myGoalsDetails: updatedList,
					});
				}
			} else {
				setGoal({ ...goal, myGoalsDetails: updatedList });
			}
			setIsUpdate(true);
		}
	};

	const handleDrawerConfirmation = () => {
		if (goal.goalObjectiveId && (!goal.myGoalsDetails || goal.myGoalsDetails.length === 0)) {
			setModalProps({
				open: true,
				type: 2,
				message: t('add1KrMsg'),
			});
		} else {
			if (JSON.stringify(goal) !== JSON.stringify(staticData) && !checkForNewChanges()) {
				setModalProps({ open: true, type: '', message: t('unSavedItemAlert'), isCancel: false });
			} else {
				const status = checkContributorRemove ? 'success' : addGoalsStatus;

				handleDrawerClose('', status);
			}
		}
	};

	useEffect(
		(e) => {
			if (!checkOkrEndDate) {
				submitEditRequest(e);
			}
		},
		[checkOkrEndDate]
	);

	const handleCloseModal = async (e, type) => {
		e.preventDefault();
		if (type === 1 && modalProps.type === 'checkOkrIsPrivate') {
			setGoal(() => ({ ...goal, isPrivate: true }));
		} else if (type === 1 && modalProps.type === 'checkOkrEndDate') {
			setCheckOkrEndDate(false);
		} else if (type === 1 && modalProps.type !== 'checkOkrEndDate' && modalProps.type !== 2) {
			const status = checkContributorRemove ? 'success' : addGoalsStatus;

			handleDrawerClose('', status);
		} else if (type === 1 && modalProps.type === 2) {
			const data = `goalType=1&goalId=${goal.goalObjectiveId}&employeeId=${userDetail.employeeId}&status=1`;
			const response = await props.deleteObjective(data);
			if (response.data.status === 200) {
				enqueueSnackbar(t('okrDeletedSuccess'), {
					variant: 'success',
					autoHideDuration: 5000,
					TransitionComponent: Collapse,
				});
			} else {
				enqueueSnackbar(t('OkrDeletedFail'), {
					variant: 'error',
					autoHideDuration: 5000,
					TransitionComponent: Collapse,
				});
			}
			handleDrawerClose('', 'success');
		}
		setModalProps({ open: false, type: '', message: '', isCancel: false });
	};

	const onSelectedUser = async (selected) => {
		const isExist = goal.selectedUser && goal.selectedUser.find((item) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const goalId = goal.goalObjectiveId ? goal.goalObjectiveId : 0;
			const sourceId = goal.source && goal.source > 0 ? goal.source : goalId;
			const apiData = `sourceType=1&sourceId=${sourceId}&employeeId=${selected[0].employeeId}`;
			const resp = await props.checkAlignStatus(apiData);
			const { entity } = resp.data;

			if (!entity) {
				const allUser = [...goal.selectedUser, { ...goal.selectedUser, ...selected[0] }];
				const allUserIds = allUser.map((item) => item.employeeId);

				setGoal(() => ({
					...goal,
					selectedUser: allUser,
					contributors: allUserIds,
					myGoalsDetails: goal.myGoalsDetails.map((item) => {
						item.contributors = [...new Set([...item.contributors, ...allUserIds])];
						item.selectedUser = [...item.selectedUser, ...allUser];
						return item;
					}),
				}));
				setIsUpdate(true);
			} else {
				enqueueSnackbar(`${getFullName(selected[0])} ${t('alreadyAlign')}`, {
					variant: 'info',
					autoHideDuration: 3000,
				});
			}
		}
	};

	const removeUser = async ({ employeeId }) => {
		setIsUpdate(true);
		const user = goal.selectedUser.filter((item) => item.employeeId !== employeeId);
		const userIds = goal.selectedUser.filter((item) => item.employeeId !== employeeId);
		const goalDetails = goal.myGoalsDetails.map((item) => {
			item.contributors = item.contributors.filter((item) => item !== employeeId);
			item.selectedUser = item.selectedUser.filter((item) => item.employeeId !== employeeId);
			return item;
		});
		setGoal({
			...goal,
			selectedUser: user,
			contributors: [...userIds.map((item) => item.employeeId)],
			myGoalsDetails: goalDetails,
		});
		if (goal.goalObjectiveId) {
			const data = `goalType=1&goalId=${goal.goalObjectiveId}&employeeId=${employeeId}`;
			const resp = await props.deleteContributor(data);
			if (resp.status === 200) {
				setCheckContributorRemove(true);
				enqueueSnackbar(t('contributorDeletedSuccess'), { variant: 'success', autoHideDuration: 3000 });
			} else {
				enqueueSnackbar(t('contributorDeletedFail'), { variant: 'error', autoHideDuration: 3000 });
			}
		}
	};

	const handleObjectiveAttribute = () => {
		if (addKey.type === 'addObjective' || addKey.type === 'editOkr') {
			if (goal.myGoalsDetails.find((item) => item.keyDescription === '' || !item.dueDate)) {
				if (childRef && childRef.current) {
					childRef.current.validations();
				}
			} else {
				const updatedList = goal.myGoalsDetails.map((item) => {
					item.isEdit = false;
					return item;
				});
				setGoal({ ...goal, myGoalsDetails: updatedList });

				setShowKeyResult(false);
			}
		} else {
			setShowKeyResult(!showKeyResult);
		}
	};

	const checkForNewChanges = () => {
		const { objective } = props;
		const {
			objectiveName,
			endDate,
			objectiveDescription,
			myGoalsDetails,
			contributors,
			startDate,
			isPrivate,
		} = objective;
		if (objectiveName !== goal.objectiveName) {
			return false;
		} else if (isPrivate !== goal.isPrivate) {
			return false;
		} else if (startDate !== goal.startDate) {
			return false;
		} else if (endDate !== goal.endDate) {
			return false;
		} else if (contributors.length !== goal.contributors.length) {
			return false;
		} else if (objectiveDescription !== goal.objectiveDescription) {
			return false;
		} else if (myGoalsDetails.length !== goal.myGoalsDetails.length) {
			return false;
		} else if (isUpdate) {
			return false;
		} else if (checkUpdate) {
			return false;
		}

		return true;
	};

	const assignContributorSubmitRef = useRef(null);
	useEffect(() => {
		if (addKey.type === 'assignOkr' || addKey.type === 'assignKr') {
			setTimeout(() => {
				if (assignContributorSubmitRef.current) {
					assignContributorSubmitRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
				}
			}, 500);
		}
	}, [addKey]);

	return (
		<Fragment>
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						{addKey.type === 'addObjective' && <Typography variant='h3'>{t('createGoalLabel')}</Typography>}
						{addKey.type === 'addKey' && <Typography variant='h3'>{t('addKeyResult')}</Typography>}
						{addKey.type === 'editKey' && <Typography variant='h3'>{t('editKeyResult')}</Typography>}
						{(addKey.type === 'assignOkr' || addKey.type === 'assignKr') && (
							<Typography variant='h3'>{t('assignContributor')}</Typography>
						)}
						{addKey.type === 'editOkr' && <Typography variant='h3'>{t('editObjective')}</Typography>}
						{addKey.type === 'addObjective' && (
							<Select value={okrLink} onChange={handleLinkChange} className='drawer-okr-links' id='okr-link-name'>
								<MenuItem value={'createObjective'}>{t('createGoalLabel')}</MenuItem>
								<MenuItem value={'alignObjective'}>{t('contributeToColleague')}</MenuItem>
								{IS_VISIBLE && <MenuItem value={'importObjective'}>{t('importGoalLabel')}</MenuItem>}
							</Select>
						)}
					</div>
					{loader && <LinearLoader data={props.addGoalStatus === 'success'} />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<div className='objective-attribute'>
										<Button
											disabled={!checkObjAttribute()}
											className='objective-attribute-btn'
											onClick={() => handleObjectiveAttribute()}
										>
											{showKeyResult && addKey.type !== 'assignOkr' && addKey.type !== 'assignKr' ? (
												<Typography>
													<TopArrowIcon /> {t('goalsDetails')}
												</Typography>
											) : (
												''
											)}
										</Button>
									</div>
									{!showKeyResult ? (
										<Fragment>
											<div className='objective-field'>
												<TextField
													className='objective-name'
													id='obj-name'
													label={t('objectiveLabel')}
													placeholder={t('objectivePlaceholder')}
													fullWidth
													InputLabelProps={{
														shrink: true,
													}}
													value={goal.objectiveName}
													onChange={(e) => handleChange(e, 'objectiveName')}
													error={isFormSubmit && goal.objectiveName === ''}
													helperText={isFormSubmit && goal.objectiveName === '' ? t('enterObjective') : ''}
												/>
												{isPrivateObjective && isPrivateObjective !== 'false' && (
													<div className='objective-label'>
														<FormControlLabel
															control={
																<Checkbox
																	id='private'
																	checked={goal.isPrivate ? true : false}
																	onChange={handleCheckChange}
																	color='primary'
																/>
															}
															label='Private'
														/>
														<Typography variant='body2'>{t('privateOrgLabel')}</Typography>
													</div>
												)}
											</div>
											<TextField
												className='objective-description'
												id='obj-description'
												name='obj-description'
												label={t('objectiveDescLabel')}
												placeholder={t('roleDescPlaceholder')}
												value={goal.objectiveDescription}
												onChange={(e) => handleChange(e, 'objectiveDescription')}
												multiline
												rows={3}
												fullWidth
												InputLabelProps={{
													shrink: true,
												}}
											/>
											<FormControl className='objective-cycle' variant='outlined' style={{ width: '100%' }}>
												<InputLabel shrink htmlFor='obj-cycle'>
													{t('objectiveCycleLabel')}
												</InputLabel>
												<ButtonGroup color='primary' aria-label='outlined primary button group'>
													<Button className='active-cycle' disabled>
														{cycleDuration}
													</Button>
												</ButtonGroup>
											</FormControl>
											<div className='due-date calender-date'>
												<MuiPickersUtilsProvider utils={DateFnsUtils}>
													<KeyboardDatePicker
														disableToolbar
														autoOk
														variant='inline'
														format='MM/dd/yyyy'
														id='start-date'
														label={t('startDateLabel')}
														value={goal.startDate ? goal.startDate : new Date()}
														onChange={(e) => handleDateChange(e, 'startDate')}
														keyboardIcon={<CalenderIcon />}
														KeyboardButtonProps={{
															'aria-label': t('CommonChangeDate'),
														}}
														disablePast
														maxDate={cycleEndDate}
														minDate={new Date()}
														invalidDateMessage={t('startDateInvalid')}
														minDateMessage={addKey.type === 'addObjective' ? t('startDateBeforeCurrent') : ''}
													/>
													<KeyboardDatePicker
														disablePast
														disableToolbar
														autoOk
														variant='inline'
														format='MM/dd/yyyy'
														id='end-date'
														label={t('MyGoalEndDate')}
														value={goal.endDate ? goal.endDate : cycleEndDate}
														onChange={(e) => handleDateChange(e, 'endDate')}
														keyboardIcon={<CalenderIcon />}
														KeyboardButtonProps={{
															'aria-label': t('CommonChangeDate'),
														}}
														minDate={goal.startDate}
														maxDate={cycleEndDate}
														invalidDateMessage={t('endDateInvalid')}
														minDateMessage={addKey.type === 'addObjective' ? t('endDateBeforeCurrent') : ''}
														maxDateMessage={t('endDateAfterCycleDate')}
													/>
												</MuiPickersUtilsProvider>
											</div>
											{!goal.isPrivate && (
												<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
													<AssignContributor
														{...props}
														goal={goal}
														onSelectedUser={onSelectedUser}
														removeUser={removeUser}
														addKey={addKey}
													/>
												</FormControl>
											)}
											{addKey.type === 'editOkr' && (
												<KeyList
													addKey={addKey}
													type='okr'
													goal={goal}
													callUpdateKey={callUpdateKey}
													setShowKeyResult={setShowKeyResult}
													onSelectedUser={onSelectedUser}
													removeUser={removeUser}
													deleteKr={deleteKr}
													setIsUpdate={setIsUpdate}
													{...props}
												/>
											)}
											{(addKey.type === 'addObjective' || addKey.type === 'addKey') && (
												<div className='add-kr-btn' role='button' onClick={showAddKeyResult}>
													<Button className='add-btn2'>
														<AddIconSvg />
													</Button>
													<Link>{t('addKeyResult')}</Link>
												</div>
											)}
										</Fragment>
									) : (
										<Fragment>
											<AddKeyResult
												handleDateChange={handleDateChange}
												onSelectedUserOkr={onSelectedUser}
												goal={goal}
												addKeyDetail={addKeyDetail}
												updateKeyDetail={updateKeyDetail}
												{...props}
												addKey={addKey}
												removeUser={removeUser}
												ref={childRef}
												setIsKeyResultAdded={setIsKeyResultAdded}
												setCheckUpdate={setCheckUpdate}
												setCheckContributorRemove={setCheckContributorRemove}
												setIsDeleteKr={setIsDeleteKr}
												getAndUpdateObjective={getAndUpdateObjective}
												setDeleteKr={setDeleteKr}
												deleteKr={deleteKr}
												setIsUpdate={setIsUpdate}
											/>
										</Fragment>
									)}

									<div className='okr-form-action'>
										{addKey.type !== 'addObjective' ? (
											<Fragment>
												<Button
													disabled={editGoalsStatus === 'pending'}
													className='btn5'
													color='primary'
													onClick={() => handleDrawerConfirmation()}
												>
													{t('cancelBtn')}
												</Button>
												<Button
													ref={assignContributorSubmitRef}
													disabled={editGoalsStatus === 'pending' || checkForNewChanges()}
													className='submitBtn btn1'
													color='primary'
													onClick={submitEditRequest}
												>
													{t('saveAndExitBtn')}
												</Button>
											</Fragment>
										) : (
											<Fragment>
												<Button
													disabled={addGoalsStatus === 'pending'}
													className='submitBtn btn1'
													color='primary'
													onClick={(e) => submitRequest(e, 1)}
												>
													{t('saveAndAddBtn')}
												</Button>
												<Button
													disabled={addGoalsStatus === 'pending'}
													className='btn5'
													color='primary'
													onClick={(e) => submitRequest(e, 2)}
												>
													{t('saveAndExitBtn')}
												</Button>
											</Fragment>
										)}
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>

			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
