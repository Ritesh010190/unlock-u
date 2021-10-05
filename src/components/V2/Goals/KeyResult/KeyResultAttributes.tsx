/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment, useCallback, useRef } from 'react';
import {
	Avatar,
	Box,
	Button,
	ClickAwayListener,
	Collapse,
	FormLabel,
	Grow,
	InputAdornment,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
	TextField,
	Typography,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import moment from 'moment';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import DatePicker from '../../../Common/DatePicker';
import {
	formatDate,
	getFullName,
	getRandomBackgroundColor,
	getRandomColor,
	getUserDetails,
	getUserName,
} from '../../../../config/utils';
import { Enums } from '../../../../config/enums';
import { OKRButton } from '../../../Common/OKRButton';
import '../style.scss';
import {
	DollarIcon,
	EuroIcon,
	PoundIcon,
	RupeeIcon,
	YenIcon,
	PercentageIcon,
	NumbersIcon,
} from '../../../../config/svg/MyGoalSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import AlertDialog from '../../../Common/Dialog';
import { SearchUserPopover } from '../SearchUserPopover';
import { getLocalStorageItem } from '../../../../services/StorageService';
import { OKRCKEditor } from '../../../Common/OKRCKEditor';
import { AddIconSvg, DashIcon, EditIcon } from '../../../../config/svg/CommonSvg';
import { TeamsKr } from '../../../V2/Goals/TeamsKr/TeamsKr';
import { NumberFormatComponent } from '../../../Common/NumberFormat';
import { ManageContributorList } from '../TeamsKr/ManageContributorList';
import { AddEditContributorDetail } from '../TeamsKr/AddEditContributorDetail';
import { CallOutTooltip } from '../../../OkrAction/CallOutTooltip';

export const KeyResultAttributes: React.FC<any> = (props) => {
	const {
		currentUser,
		open,
		durationCycleDetail,
		handleDrawerClose,
		okrMasterData,
		keyData,
		objectiveStartDate,
		objectiveEndDate,
		setIsUpdated,
		krAttrDateError,
		setKeyAttribute,
		keyAttribute,
		objectiveDetail,
		setKRAttrDateError,
		loader,
		t,
		deleteContributor,
		goalDetail,
		year,
	} = props;
	const contributorObject = {
		employeeId: Enums.ZERO,
		designation: '',
		firstName: '',
		lastName: '',
		fullName: '',
		imagePath: '',
		krStatusId: Enums.ONE,
		krStatusName: 'Pending',
		assignmentTypeId: Enums.ONE,
		goalStatusId: Enums.TWO,
		keyResult: keyData?.keyDescription || keyAttribute?.keyDescription || '',
		score: Enums.ZERO,
		startDate: keyData.startDate || keyAttribute?.startDate,
		dueDate: keyData.dueDate || keyAttribute?.dueDate,
		startValue: Enums.ZERO,
		targetValue: Enums.ZERO,
		krAssignerMessage: '',
		metricName: '',
		currencyName: '',
		objectiveName: objectiveDetail?.objectiveName,
		cycleId: getLocalStorageItem('currentCycleId') || 0,
		year,
	};
	const { enqueueSnackbar } = useSnackbar();
	const [metricData, setMetricData] = useState<any>([]);
	const [openCalender, setOpenCalender] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [selectedCurrency, setSelectedCurrency] = useState<any>(null);
	const [isNoUnitOrBoolean, setIsNoUnitOrBoolean] = useState<any>(null);
	const [isBoolean, setIsBoolean] = useState<any>(null);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [selectedContributorDetails, setSelectedContributorDetails] = useState<any>(contributorObject);
	const [contributorDetails, setContributorDetails] = useState<any>([]);
	const [hideDefaultButton, setHideDefaultButton] = useState<boolean>(false);
	const [isButtonDisable, setIsButtonDisable] = useState<boolean>(false);
	const [isListEnabled, setIsListEnabled] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [isTargetValueUpdated, setIsTargetValueUpdated] = useState<Boolean>(false);
	const [isStartValueUpdated, setIsStartValueUpdated] = useState<Boolean>(false);
	const [isContributorUpdated, setIsContributorUpdated] = useState<Boolean>(false);
	const [krDesc, setKrDesc] = useState<boolean>(false);
	const loggedInUserDetail = getUserDetails();

	const [teamDetails, setTeamDetails] = useState<any>(null);
	const [selectedValues, setSelectedValues] = React.useState<any>([]);
	const [treeNodesData, setTreeNodesData] = React.useState<any>(null);
	const [completeOrgData, setCompleteOrgData] = React.useState<any>([]);
	const [teamsLoading, setTeamsLoading] = useState<boolean>(true);
	const [showTeamsOkr, setShowTeamsOkr] = useState<boolean>(false);
	const [totalCount, setTotalCount] = useState<number>(0);
	const [disabledNodes, setDisabledNodes] = React.useState<any>([]);

	const staticModalProps = {
		open: false,
		type: '',
		message: '',
		module: '',
		event: null,
		data: { metricId: '', type: '', date: '' },
	};
	const [modalProps, setModalProps] = useState(staticModalProps);
	const [selectedMetricDetail, setSelectedMetricDetail] = useState<any>({});

	useEffect(() => {
		const { showAttributeDrawer, actionType, okr } = goalDetail || {};
		if (showAttributeDrawer && actionType === 'editKR') {
			setSelectedContributorDetails({
				...selectedContributorDetails,
				objectiveName: okr.objectiveName,
				goalStatusId: okr.goalStatusId || 2,
				cycleId: getLocalStorageItem('currentCycleId') || 0,
			});
		}
	}, [goalDetail]);

	useEffect(() => {
		if (keyAttribute && keyAttribute.contributors) {
			setContributorDetails(keyAttribute.contributors);
		} else if (keyData && keyData.contributors) {
			setContributorDetails(keyData.contributors);
		}
		const { metricId } = keyAttribute;
		const { metricMasters } = okrMasterData;
		const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
		const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
		let selectedCurrencyDetail: any = {};
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;
		if (selectedMetric && selectedMetric?.name === 'Currency') {
			const { metricDataMaster } = selectedMetric;
			const selectedCurrency =
				metricDataMaster && metricDataMaster.length
					? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
					: null;
			selectedCurrencyDetail = selectedCurrency;
		}
		setSelectedMetricDetail({ selectedMetric, selectedCurrencyDetail });
	}, [keyAttribute, keyData]);

	useEffect(() => {
		if (Boolean(okrMasterData)) {
			setMasterData();
			const { metricMasters } = okrMasterData;
			if (keyData.metricId === 2 || keyAttribute.metricId === 4) {
				const metricData =
					Boolean(metricMasters) && metricMasters.length
						? metricMasters.find((item: any) => item.metricId === keyData.metricId || keyAttribute.metricId)
						: '';
				const { metricDataMaster } = metricData;
				const currencyDetail =
					Boolean(metricDataMaster) && metricDataMaster.length
						? metricDataMaster.find((item: any) => item.dataId === keyData.currencyId || keyAttribute.currencyId)
						: '';
				handleCurrencySelection(currencyDetail);
			}
			if ([1, 2, 3].includes(keyData.metricId || keyAttribute.metricId)) {
				setIsNoUnitOrBoolean(
					metricMasters.find((item: any) => item.metricId === keyData.metricId || keyAttribute.metricId)
				);
				setIsBoolean(null);
			} else if (keyData.metricId === 4 || keyAttribute.metricId === 4) {
				setIsBoolean(metricMasters.find((item: any) => item.metricId === keyData.metricId || keyAttribute.metricId));
			} else {
				setIsNoUnitOrBoolean(null);
				setIsBoolean(null);
			}
		}
	}, [keyData, okrMasterData]);

	useEffect(() => {
		keyData.keyDescription && updateKeyAttrDetail('keyDescription', keyData.keyDescription);
	}, [keyData]);

	const setMasterData = async () => {
		try {
			const { metricMasters } = okrMasterData || {};
			const updatedData =
				Boolean(metricMasters) && metricMasters.length
					? metricMasters.map(async (item: any, index: number) => {
							let SvgIcon: any = `${item.name}Icon`;
							let Icon: any = await import(`../../../../config/svg/MyGoalSvg`);
							item.Component = Icon[SvgIcon];
							item.activeButton = '';
							if (item.isDefault && keyData.metricId === Enums.ZERO && keyAttribute.metricId === Enums.ZERO) {
								item.activeButton = Enums.ACTIVE;
								item.isDisabled = true;
								updateKeyAttrDetail('metricId', item.metricId);
							}
							return item;
					  })
					: [];
			setMetricData(await Promise.all(updatedData));
		} catch (e) {}
	};

	const handleCloseModal = (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'AddKRContributor') {
				if (contributorDetails && contributorDetails.length) {
					const metricId =
						modalProps && modalProps?.data && modalProps?.data?.metricId ? modalProps.data.metricId : { metricId: '' };
					const { metricMasters } = okrMasterData;
					const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
					const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
					let selectedCurrencyDetail: any = {};
					const selectedMetric =
						metricMasters && metricMasters.length
							? metricMasters.find((item: any) => item.metricId === selectedMetricId)
							: null;
					if (selectedMetric && selectedMetric?.name === 'Currency') {
						const { metricDataMaster } = selectedMetric;
						const selectedCurrency =
							metricDataMaster && metricDataMaster.length
								? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
								: null;
						selectedCurrencyDetail = selectedCurrency;
					}
					const updatedContributorDetails = contributorDetails.map((item: any) => ({
						...item,
						startValue: Enums.ZERO,
						targetValue: Enums.ZERO,
						metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
						currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
					}));
					setContributorDetails(updatedContributorDetails);
					updateKeyAttrDetail('contributors', updatedContributorDetails);
				}
				const target: HTMLElement | null = document.querySelector('.currency-btn');
				setAnchorEl(target);
				updateMetricDetails(target, modalProps.data, 2);
			} else if (modalProps.type === 'DeleteKRContributor') {
				deleteContributorFromKR(modalProps.data);
			} else if (modalProps.type === 'updateDateForKR') {
				setKRAttrDateError({ error: '', helperText: '', type: '' });
				if (modalProps.data.type === 'startDate') {
					updateKeyAttrDetail('startDate', formatDate(new Date(modalProps.data.date)));
				} else if (modalProps.data.type === 'dueDate') {
					updateKeyAttrDetail('dueDate', formatDate(new Date(modalProps.data.date)));
				}
			}
		}
		setModalProps(staticModalProps);
	};

	const handleMetricValidation = (contributorDetails: any, selectedContributorDetails: any) => {
		if (
			(contributorDetails && contributorDetails.length) ||
			(selectedContributorDetails && selectedContributorDetails.employeeId)
		) {
			return true;
		}
		return false;
	};

	const updateMetricDetails = (event: any, data: any, type: Number) => {
		updateKeyAttrDetail('startValue', Enums.ZERO);
		updateKeyAttrDetail('targetValue', Enums.ZERO);
		const { metricMasters } = okrMasterData;
		const updatedData =
			Boolean(metricMasters) && metricMasters.length
				? metricMasters.map((item: any) => {
						item.activeButton = '';
						item.isDisabled = false;
						if (item.metricId === data.metricId) {
							item.activeButton = 'active';
						}
						return item;
				  })
				: [];

		if (data.metricId === 2) {
			type === 1 ? setAnchorEl(event.currentTarget) : setAnchorEl(event);
			setOpenMenu(anchorEl ? false : true);
			const currencyList = Boolean(data) && data.metricDataMaster;
			const selectedCurrencyDetails = currencyList && currencyList.length > 0 ? currencyList[0] : null;
			setSelectedCurrency(selectedCurrencyDetails);
			setIsNoUnitOrBoolean(selectedCurrencyDetails);
			setIsBoolean(null);
			updateKeyAttrDetail('currencyId', selectedCurrencyDetails?.dataId);
		} else {
			setAnchorEl(null);
			setOpenMenu(false);
		}
		setMetricData(updatedData);
		updateKeyAttrDetail('metricId', data.metricId);
		setSelectedCurrency(null);
		if ([Enums.ONE, Enums.THREE].includes(data.metricId)) {
			setIsNoUnitOrBoolean(data);
			setIsBoolean(null);
		} else if (data.metricId === Enums.FOUR) {
			setIsBoolean(data);
		} else if (data.metricId === Enums.FIVE) {
			setIsNoUnitOrBoolean(null);
			setIsBoolean(null);
		}
		setIsUpdated(true);
	};
	/**
	 *
	 * @param _event
	 * @param data
	 */
	const handleMetric = (event: any, data: any) => {
		try {
			if (handleMetricValidation(contributorDetails, selectedContributorDetails)) {
				setModalProps({
					open: true,
					type: 'AddKRContributor',
					message: t('metricChangeAlert'),
					module: 'user',
					event,
					data,
				});
			} else {
				setModalProps(staticModalProps);
				updateMetricDetails(event, data, 1);
			}
		} catch (e) {
			console.error(e);
		}
	};

	const handleClose = () => {
		setAnchorEl(null);
		setOpenMenu(false);
	};

	const checkNumber = (value: any, keyName: String) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (Boolean(selectedCurrency)) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				updateKeyAttrDetail(keyName, value);
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				updateKeyAttrDetail(keyName, value);
			}
		}
	};

	const handelCurrentValueChange = (event: any) => {
		const { value } = event.target;
		checkNumber(value, 'startValue');
		setIsUpdated(true);
		setIsStartValueUpdated(true);
	};

	const handelTargetValueChange = (event: any) => {
		const { value } = event.target;
		checkNumber(value, 'targetValue');
		setIsUpdated(true);
		setIsTargetValueUpdated(true);
		setKRAttrDateError({ error: '', helperText: '', type: '' });
	};

	const handleCurrencySelection = (selectedCurrency: any) => {
		if (Boolean(selectedCurrency)) {
			setSelectedCurrency(selectedCurrency);
			setIsNoUnitOrBoolean(selectedCurrency);
			setIsBoolean(null);
			updateKeyAttrDetail('currencyId', selectedCurrency.dataId);
			setAnchorEl(null);
			setOpenMenu(false);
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

	const setActiveMetric = (item: any) => {
		let metricId = keyData.metricId;
		if (keyAttribute.metricId) {
			metricId = keyAttribute.metricId;
		}
		if (metricId === item.metricId) {
			return 'active';
		} else if (metricId === Enums.ZERO && item.metricId === Enums.FIVE) {
			return 'active';
		}

		return item.activeButton;
	};

	const CurrencyList: React.FC<any> = ({ open }) => {
		const { metricMasters } = okrMasterData;
		const currencyMetric =
			Boolean(metricMasters) && metricMasters.length && metricMasters.find((item: any) => item.metricId === 2);
		const currencyList = Boolean(currencyMetric) && currencyMetric.metricDataMaster;

		return (
			<MenuList autoFocusItem={open}>
				{Boolean(currencyList) && currencyList.length ? (
					currencyList.map((item: any) => (
						<MenuItem onClick={() => handleCurrencySelection(item)}>
							{getCurrencyIcon(item.name)}
							{item.name}
						</MenuItem>
					))
				) : (
					<></>
				)}
			</MenuList>
		);
	};

	const onHandleAddUserClick = (event: any) => {
		let goalTypeID = 2;
		if (goalDetail && goalDetail?.okr?.goalTypeId) {
			goalTypeID = goalDetail.okr.goalTypeId;
		} else {
			goalTypeID = objectiveDetail.goalTypeId;
		}
		if (goalTypeID === 2 || goalDetail?.kr?.isContributorOnly === true) {
			setCustomStyle(false);
			setAddContributorAnchorEl(addContributorAnchorEl ? null : event.currentTarget);
			setAddContributorOpen(true);
		} else {
			setShowTeamsOkr(true);
			callTreeNodes(event);
		}
	};

	const onSelectedUser = async (selected: any) => {
		if (Boolean(selected) && selected.length) {
			const selectedUser = selected[0];
			const isExist =
				contributorDetails && contributorDetails.length
					? contributorDetails.find((item: any) => item.employeeId === selectedUser.employeeId)
					: false;

			if (goalDetail?.kr?.isContributorOnly === true) {
				selectedUser.assignmentTypeId = 2;
				contributorObject.assignmentTypeId = 2;
			}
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
				const selectedUser = Boolean(selected) && selected.length ? selected[0] : null;
				const { showAttributeDrawer, actionType, okr, kr } = goalDetail || {};
				if (showAttributeDrawer && (actionType === 'editKR' || actionType === 'addNewKr')) {
					const details = kr ? kr : okr;
					const goalKeyId = details?.goalKeyId ? details?.goalKeyId : 0;
					let sourceType = Enums.TWO;
					const sourceId = details?.source && details?.source > 0 ? details?.source : goalKeyId;
					const apiData = `sourceType=${sourceType}&sourceId=${sourceId}&employeeId=${selected[0].employeeId}`;
					const resp = await props.checkAlignStatus(apiData);
					const { entity } = resp.data;
					if (entity && entity?.isAligned === false) {
						updateSelectedContributor(selectedUser, true);
						setAddContributorAnchorEl(null);
						setAddContributorOpen(false);
						setHideDefaultButton(true);
						setIsButtonDisable(false);
						setIsListEnabled(false);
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
						enqueueSnackbar(`${getFullName(selected[0])} ${t('alreadyAlign')}`, {
							variant: 'info',
							autoHideDuration: 3000,
						});
					}
				} else {
					updateSelectedContributor(selectedUser, true);
					setAddContributorAnchorEl(null);
					setAddContributorOpen(false);
					setHideDefaultButton(true);
					setIsButtonDisable(false);
					setIsListEnabled(false);
				}
			}
		} else {
			setSelectedContributorDetails(contributorObject);
		}
	};

	const updateSelectedContributor = (selectedUser: any, isAddedNew: boolean) => {
		if (Boolean(isNoUnitOrBoolean) && !Boolean(isBoolean)) {
			setSelectedContributorDetails({
				...selectedContributorDetails,
				...selectedUser,
				isAddedNew: isAddedNew,
				startDate: getMinDate(
					keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
					goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate
				),
				dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || objectiveEndDate,
				startValue: keyAttribute.startValue
					? keyAttribute.startValue
					: isStartValueUpdated
					? keyAttribute.startValue
						? keyAttribute.startValue
						: 0
					: keyData.startValue || 0,
				targetValue: keyAttribute.targetValue
					? keyAttribute.targetValue
					: isTargetValueUpdated
					? keyAttribute.targetValue
						? keyAttribute.targetValue
						: 0
					: keyData.targetValue || 0,
			});
		} else {
			setSelectedContributorDetails({
				...selectedContributorDetails,
				...selectedUser,
				isAddedNew: isAddedNew,
				startDate: getMinDate(
					keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
					goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate
				),
				dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || objectiveEndDate,
			});
		}
	};

	const onSaveContributorDetailClick = (_event: any, contributorDetail: any) => {
		if (Boolean(selectedContributorDetails)) {
			const isExist =
				contributorDetails && contributorDetails.length
					? contributorDetails.find((item: any) => item.employeeId === contributorDetail.employeeId)
					: null;
			const updateContributors =
				contributorDetails && contributorDetails.length
					? isExist
						? contributorDetails.map((item: any) => {
								if (isExist && item.employeeId === contributorDetail.employeeId) {
									item = contributorDetail;
								}
								return item;
						  })
						: [...contributorDetails, contributorDetail]
					: [...contributorDetails, contributorDetail];
			setContributorDetails(updateContributors);
			updateKeyAttrDetail('contributors', updateContributors);
			setHideDefaultButton(false);
			setIsButtonDisable(false);
			contributorObject.objectiveName = selectedContributorDetails.objectiveName;
			setSelectedContributorDetails(contributorObject);
			setIsContributorUpdated(true);
		}
	};

	const onSaveTeamContributorsDetailClick = (
		_event: any,
		contributorDetail: any,
		selectedTeams: any,
		isParent: boolean
	) => {
		let updateContributors: any = [];
		selectedTeams.forEach((selectedTeam: any) => {
			if (
				selectedContributorDetails &&
				selectedContributorDetails.krAssignerMessage &&
				selectedContributorDetails.krAssignerMessage != ''
			) {
				setSelectedContributorDetails({
					...selectedContributorDetails,
					krAssignerMessage: contributorDetail.krAssignerMessage,
				});
			}
			let idVal = selectedTeam.id;
			if (!selectedTeam.isParent) {
				idVal = selectedTeam.id.split('_')[1];
			}
			let existingContributor = [];
			if (!selectedTeam.isParent) {
				existingContributor = contributorDetails.filter((contri: any) => contri.employeeId == idVal);
			}
			let contData = {
				employeeId: selectedTeam.isParent ? 0 : idVal,
				assignmentTypeId: 2,
				isExternal: selectedTeam.isExternal === true ? true : false,
				objectiveName: contributorDetail.objectiveName,
				fullName: selectedTeam.fullName,
				firstName: selectedTeam.firstName,
				lastName: selectedTeam.lastName,
				designation: selectedTeam.secondaryText,
				keyResult: contributorDetail.keyResult,
				krStatusId: existingContributor.length > 0 ? existingContributor[0].krStatusId : Enums.ONE,
				krStatusName: existingContributor.length > 0 ? existingContributor[0].krStatusName : 'Pending',
				score: 0,
				startDate: isParent === true ? contributorDetail.startDate : selectedTeam.startDate,
				dueDate: isParent === true ? contributorDetail.dueDate : selectedTeam.dueDate,
				startValue: isParent === true ? contributorDetail.startValue : selectedTeam.startValue,
				targetValue: isParent === true ? contributorDetail.targetValue : selectedTeam.targetValue,
				krAssignerMessage: contributorDetail.krAssignerMessage,
				imagePath: selectedTeam.imagePath,
				goalStatusId: 2,
				cycleId: getLocalStorageItem('currentCycleId') || 0,
				year: year,
				teamId: selectedTeam.isParent ? selectedTeam.id : selectedTeam.parentID,
				teamName: selectedTeam.teamName,
				backGroundColorCode: selectedTeam.teambackGroundColorCode,
				colorCode: selectedTeam.teamcolorCode,
				isTeamSelected: selectedTeam.isParent ? true : false,
				selectedMetric: selectedMetricDetail,
			};
			contData.startValue = contData.startValue === '' ? 0 : contData.startValue;
			contData.targetValue = contData.targetValue === '' ? 0 : contData.targetValue;
			updateContributors.push(contData);
		});
		setContributorDetails(updateContributors);
		setShowTeamsOkr(false);
		updateKeyAttrDetail('contributors', updateContributors);
		setIsButtonDisable(false);
		setIsContributorUpdated(true);
	};

	const onHandleCancelClick = (_event: any) => {
		setHideDefaultButton(false);
		setIsButtonDisable(false);
		setSelectedContributorDetails(contributorObject);
	};

	const updateKeyAttrDetail = useCallback((key: any, data: any) => {
		setOpenCalender(() => false);
		setKeyAttribute((attr: any) => {
			return { ...attr, [key]: data };
		});
	}, []);

	const onHandleShowAllContributors = (_event: any) => {
		setIsButtonDisable(false);
		setHideDefaultButton(false);
		setIsListEnabled((prev) => !prev);
	};
	const onDeleteContributor = (event: any, contributor: any, type: String) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'Delete') {
			setModalProps({
				open: true,
				type: 'DeleteKRContributor',
				message: t('deleteKRContributor'),
				module: 'user',
				event,
				data: contributor,
			});
		} else if (type === 'Edit') {
			let goalTypeID = 2;
			if (goalDetail && goalDetail?.okr?.goalTypeId) {
				goalTypeID = goalDetail.okr.goalTypeId;
			} else {
				goalTypeID = objectiveDetail.goalTypeId;
			}
			if (goalTypeID === 2) {
				setSelectedContributorDetails({ ...contributor });
				setAddContributorAnchorEl(null);
				setAddContributorOpen(false);
				setHideDefaultButton(true);
				setIsButtonDisable(true);
				setIsListEnabled((prev) => !prev);
			} else {
				setSelectedContributorDetails({ ...contributor });
				setIsListEnabled((prev) => !prev);
				setShowTeamsOkr(true);
				setTreeNodesData(null);
				callTreeNodes(event, contributor.employeeId);
			}
		}
	};
	const deleteContributorFromKR = async (
		contributor: any,
		updateContributor: boolean = true,
		showMessage: boolean = true
	) => {
		const { isAddedNew, employeeId, goalId } = contributor;
		if (isAddedNew) {
			if (updateContributor) {
				const updatedContributorDetails =
					contributorDetails && contributorDetails.length
						? contributorDetails.filter((item: any) => item.employeeId !== employeeId)
						: [];
				setContributorDetails(updatedContributorDetails);
				updateKeyAttrDetail('contributors', updatedContributorDetails);
				if (updatedContributorDetails.length === 0) {
					setIsListEnabled(false);
				}
			}
		} else {
			const data = `goalKeyId=${goalId || 0}&employeeId=${employeeId}`;
			const response = await deleteContributor(data);
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				/** Remove Contributor from List */
				if (updateContributor) {
					const updatedContributorDetails =
						contributorDetails && contributorDetails.length
							? contributorDetails.filter((item: any) => item.employeeId !== employeeId)
							: [];
					setContributorDetails(updatedContributorDetails);
					updateKeyAttrDetail('contributors', updatedContributorDetails);
					if (updatedContributorDetails.length === 0) {
						setIsListEnabled(false);
					}
				}
				if (showMessage) {
					enqueueSnackbar(response?.data?.messageList?.Result, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				}
				// fetchOkr();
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
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};
	const checkObjectiveIsPrivate = () => {
		if (goalDetail.actionType === 'editKR' && goalDetail?.okr.isPrivate) {
			return true;
		}
		if (goalDetail?.okr?.goalTypeId == 1 || objectiveDetail.goalTypeId === 1) {
			let ownerId = null;
			let isCoach = false;
			if (goalDetail && goalDetail?.okr?.goalTypeId) {
				ownerId = goalDetail.okr.owner;
				isCoach = goalDetail.okr.isCoach;
			} else {
				ownerId = objectiveDetail.owner;
				isCoach = objectiveDetail.isCoach;
			}
			if (
				ownerId !== null &&
				ownerId != loggedInUserDetail.employeeId &&
				goalDetail?.kr?.isContributorOnly !== true &&
				isCoach !== true
			) {
				return true;
			}
		}
		if (objectiveDetail?.isPrivate) {
			return true;
		}
		return false;
	};
	const getMinDate = (date: any, okrDate: any) => {
		const datesDifferenceInDays = moment(new Date(okrDate)).isAfter(new Date(formatDate(date) || new Date()), 'days');
		return datesDifferenceInDays ? okrDate : date;
	};
	const handleDescChange = () => {
		setKrDesc((prev) => !prev);
	};

	const callTreeNodes = (event: any, scrollerId = '') => {
		getUserTeams(event, scrollerId);
	};

	const getUserTeams = async (event: any, scrollerId = '') => {
		scrollTo('custom-scroll');
		let teamId = keyAttribute.teamId ? keyAttribute.teamId : objectiveDetail.teamId;
		if (completeOrgData.length === 0) {
			const apiRes = await props.getOwnerTeamsData('?teamId=' + teamId);
			setTreeNodesData(null);
			if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
				setTeamsLoading(false);
				setTeamDetails(apiRes?.data?.entity || []);
				prepareTeamData(apiRes?.data?.entity || []);
				scrollTo('custom-scroll');
			}
		} else {
			prepareTeamData(teamDetails);
			setTeamsLoading(false);
			scrollTo('custom-scroll');
		}
		if (scrollerId !== '') {
			scrollTo('custom-scroll-id-' + teamId + '_' + scrollerId);
		}
	};

	const prepareTreeChild = (orgData: any, childData: any) => {
		return {
			id: childData.employeeId,
			employeeId: childData.employeeId,
			backGroundColorCode: childData.backGroundColorCode,
			colorCode: childData.colorCode,
			teamName: childData.teamName,
			designation: childData.designation,
			employeeCode: childData.employeeId,
			firstName: childData.firstName,
			lastName: childData.lastName,
			imagePath: childData.imagePath,
			organisationId: orgData.organisationId,
			isExternal: true,
		};
	};

	const prepareTeamData = (data: any) => {
		let completeOrgData: any = [];
		let selValParent: string[] = [];
		let selValChild: string[] = [];
		let selVal: string[] = [];
		let nodesData: any = {};
		let parentCounter: any = {};
		let contributor = [];
		if (keyAttribute.contributors && keyAttribute.contributors.length > 0) {
			contributor = keyAttribute.contributors;
		} else if (contributorDetails && contributorDetails.length > 0) {
			contributor = contributorDetails;
		}
		if (contributor.length === 0) {
			if (keyAttribute.teamId) {
				selValParent.push(keyAttribute.teamId);
			} else if (objectiveDetail && objectiveDetail.teamOkrRequests && objectiveDetail.teamOkrRequests.length > 0) {
				objectiveDetail.teamOkrRequests.forEach((data: any) => {
					selValParent.push(data.id ? data.id : data.teamId);
				});
			}
		} else {
			selectedContributorDetails.krAssignerMessage = contributor[0].krAssignerMessage;
		}
		if (data && data.teamEmployees) {
			data.teamEmployees = data.teamEmployees.filter((element: any) => element.isExternal !== true);
		}
		contributorDetails.forEach((contributor: any) => {
			if (data && data.teamEmployees && contributor.isExternal === true) {
				data.teamEmployees.push(prepareTreeChild(data, contributor));
				selVal.push(data.organisationId + '_' + contributor.employeeId);
				nodesData[data.organisationId + '_' + contributor.employeeId] = contributor;
			} else {
				if (contributor.isTeamSelected === true) {
					selValParent.push(contributor.teamId);
				} else {
					selVal.push(contributor.teamId + '_' + contributor.employeeId);
					selValChild.push(contributor.teamId + '_' + contributor.employeeId);
					nodesData[contributor.teamId + '_' + contributor.employeeId] = contributor;
				}
			}
		});
		let startDate = getMinDate(
			keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
			goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate
		);
		data = [data];
		let ownerId = 0;
		if (goalDetail && goalDetail?.okr?.goalTypeId) {
			ownerId = goalDetail.okr.owner;
		} else {
			ownerId = objectiveDetail.owner;
		}
		let tCount = 0;
		data.forEach((orgData: any) => {
			let teamObj = {
				id: orgData.organisationId,
				fullName: orgData.organisationName,
				membersCount: orgData.membersCount,
				backGroundColorCode: orgData.backGroundColorCode,
				colorCode: orgData.colorCode,
				canHaveForm: true,
				children: [
					{
						id: '',
						fullName: '',
					},
				],
				isParent: true,
				secondaryText: orgData.parentName,
				imagePath: orgData.imagePath,
				isChecked: false,
				hasForm:
					selValParent.indexOf(orgData.organisationId) !== -1 ||
					(parentCounter[orgData.organisationId] &&
						parentCounter[orgData.organisationId] === orgData.teamEmployees.length),
				expanded: false,
				startDate: startDate,
				dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate,
				startValue: 0,
				targetValue: 0,
				//startValue: keyAttribute.startValue ? keyAttribute.startValue : keyData.startValue,
				//targetValue: keyAttribute.targetValue ? keyAttribute.targetValue : keyData.targetValue,
			};
			if (nodesData[orgData.organisationId]) {
				teamObj = Object.assign(teamObj, {
					dueDate: nodesData[orgData.organisationId]['dueDate'],
					startValue: nodesData[orgData.organisationId]['startValue'],
					startDate: nodesData[orgData.organisationId]['startDate'],
					targetValue: nodesData[orgData.organisationId]['targetValue'],
				});
			}
			let orgEmpData = orgData.teamEmployees;
			let childrenData: any[] = [];
			orgEmpData?.forEach((childData: any) => {
				if (ownerId !== childData.employeeId) {
					let childKey = orgData.organisationId + '_' + childData.employeeId;
					let isExists = selValChild.indexOf(childKey) !== -1;
					let parentExists = false;
					if (
						selValParent.indexOf(orgData.organisationId) !== -1 ||
						(parentCounter[orgData.organisationId] &&
							parentCounter[orgData.organisationId] === orgData.teamEmployees.length)
					) {
						//parentExists = true;
					}
					let childObj = {
						id: orgData.organisationId + '_' + childData.employeeId,
						isChecked: isExists || parentExists,
						employeeId: childData.employeeId,
						fullName: childData.firstName + ' ' + childData.lastName,
						firstName: childData.firstName,
						lastName: childData.lastName,
						teamCount: childData.teamCount,
						membersCount: childData.membersCount,
						isExternal: childData.isExternal === true ? true : false,
						secondaryText: childData.designation,
						imagePath: childData.imagePath,
						backGroundColorCode: childData.backGroundColorCode,
						colorCode: childData.colorCode,
						canHaveForm: true,
						isParent: false,
						parentID: orgData.organisationId,
						hasForm: isExists,
						teamId: orgData.organisationId,
						startDate: startDate,
						dueDate: keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate,
						teamName: orgData.organisationName,
						teambackGroundColorCode: orgData.backGroundColorCode,
						teamcolorCode: orgData.colorCode,
					};
					if (isExists === true) {
						teamObj.expanded = true;
					}
					if (teamObj.isChecked === true) {
						disabledNodes.push(childObj.id);
					}
					if (nodesData[childKey]) {
						childObj = Object.assign(childObj, {
							dueDate: nodesData[childKey]['dueDate'],
							startValue: nodesData[childKey]['startValue'],
							startDate: nodesData[childKey]['startDate'],
							targetValue: nodesData[childKey]['targetValue'],
							teamName: nodesData[childKey]['teamName'],
							teambackGroundColorCode: nodesData[childKey]['backGroundColorCode'],
							teamcolorCode: nodesData[childKey]['colorCode'],
						});
						teamObj.expanded = true;
					} else {
						childObj = Object.assign(childObj, {
							dueDate: teamObj['dueDate'],
							startValue: teamObj['startValue'],
							startDate: teamObj['startDate'],
							targetValue: teamObj['targetValue'],
						});
					}
					childrenData.push(childObj);
					tCount++;
				}
			});
			teamObj.membersCount = tCount;
			teamObj.children = childrenData;
			completeOrgData.push(teamObj);
		});
		setTreeNodesData(completeOrgData);
		setCompleteOrgData(completeOrgData);
		setSelectedValues(selVal);
		setTotalCount(tCount);
	};

	const searchNode = (searchString: any) => {
		let filteredData: any = [];
		if (searchString.length >= 3) {
			completeOrgData.forEach((teamData: any) => {
				let dataToAdd: any = {};
				if (teamData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
					dataToAdd = teamData;
				} else if (teamData.children && teamData.children.length > 0) {
					let childToAdd: any[] = [];
					teamData.children.forEach((childData: any) => {
						if (childData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
							childToAdd.push(childData);
						}
					});
					if (childToAdd.length > 0) {
						dataToAdd = Object.assign(dataToAdd, teamData);
						dataToAdd.expanded = true;
						dataToAdd.children = childToAdd;
					}
				}
				if (Object.keys(dataToAdd).length > 0) {
					filteredData.push(dataToAdd);
				}
			});
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(completeOrgData);
		}
	};
	const setDataUpdated = () => {};
	const setIsSaveDisabled = () => {};

	const scrollTo = (e: any) => {
		setTimeout(function () {
			let element = document.getElementById(e);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
			}
		}, 100);
	};

	const getTeamData = () => {
		let goalTypeID = 2;
		let teamData: any = '';
		if (goalDetail && goalDetail?.okr?.goalTypeId) {
			goalTypeID = goalDetail.okr.goalTypeId;
			if (goalTypeID === 1) {
				teamData = goalDetail.okr;
			}
		} else {
			goalTypeID = objectiveDetail.goalTypeId;
			if (goalTypeID === 1) {
				teamData = objectiveDetail;
			}
		}
		return teamData;
	};

	const getOkrTeamSection = () => {
		let teamData = getTeamData();
		if (teamData !== '') {
			return (
				<Box className='okr-assign-btn-grp kr-assign-contributor-attr owner-detail owner-details'>
					<Box className='kr-field-row assigned-btn'>
						<FormLabel component='legend'>{t('okrTeamDetails')}</FormLabel>
						<Box className='teams-listing'>
							<ListItemAvatar>
								{teamData.teamLogo ? (
									<Avatar className='avatar-default' alt={`${teamData.teamName}`} src={teamData.teamLogo} />
								) : (
									<Avatar
										className='avatar-default'
										style={{
											backgroundColor: getRandomBackgroundColor(teamData.backGroundColorCode),
											color: getRandomColor(teamData.colorCode),
										}}
									>
										{getUserName({
											firstName: '',
											lastName: '',
											fullName: teamData.teamName,
										})}
									</Avatar>
								)}
							</ListItemAvatar>
							<Box className='contributor-info'>
								<ListItemText className='contributor-name myself-owner' primary={`${teamData.teamName}`} />
								<Typography variant='body2'>
									{teamData.teamMembersCount !== undefined ? (
										<span className='secondary-text-span'>{teamData.teamMembersCount} Members</span>
									) : (
										''
									)}
								</Typography>
							</Box>
						</Box>
					</Box>
				</Box>
			);
		}
		return <></>;
	};

	//callout popup
	const [callOut, setCallOut] = useState({ open: false, text: '', timer: 0, placement: '', classname: '' });
	const inputRefKrTitle: any = useRef();
	const inputRefKrDescription: any = useRef();
	const inputRefKrOwner: any = useRef();
	const inputRefKrDate: any = useRef();

	useEffect(() => {
		const timeout = setTimeout(() => {
			//Callout for KR Title Field
			setAnchorEl(inputRefKrTitle.current);
			setCallOut({
				open: true,
				timer: 7000,
				text: `${t('krTitleGuidedText')}`,
				placement: 'left-start',
				classname: '',
			});
		}, 500);
		return () => {
			clearTimeout(timeout);
		};
	}, [inputRefKrTitle]);

	useEffect(() => {
		if (krDesc) {
			//Callout for KR Description Field
			setAnchorEl(inputRefKrDescription.current);
			setCallOut({
				open: true,
				timer: 7000,
				text: `${t('krDesGuidedText')}`,
				placement: 'left-start',
				classname: 'desGuided',
			});
		} else {
			setAnchorEl(null);
			setCallOut({
				open: false,
				timer: 0,
				text: '',
				placement: '',
				classname: '',
			});
		}
	}, [krDesc]);

	const callOutOwnerType = () => {
		//Callout for Owner Field
		setAnchorEl(inputRefKrOwner.current);
		setCallOut({
			open: true,
			timer: 7000,
			text: `${t('krOwnerGuidedText')}`,
			placement: 'left-start',
			classname: 'middle-md-5',
		});

		//Callout for Owner Field
		setTimeout(() => {
			setAnchorEl(inputRefKrDate.current);
			setCallOut({
				open: true,
				timer: 7000,
				text: `${t('krDateGuidedText')}`,
				placement: 'left-start',
				classname: 'middle-md-10',
			});
		}, 9000);
	};

	return (
		<Fragment>
			<OKRDrawer
				headerTitle={t('KrAttributeText')}
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={hideDefaultButton}
				// isSaveButtonDisabled={isKRAttributeUpdated() && !isContributorUpdated}
				loader={loader}
			>
				<Box className='okr-drawer-content'>
					<Box className='okr-drawer-content-inner'>
						<form className='okr-attributes-form' noValidate autoComplete='off'>
							{getOkrTeamSection()}
							<Box className='kr-label-name'>
								<TextField
									label={t('keyResult')}
									value={keyAttribute?.keyDescription}
									onChange={(event: any) => {
										updateKeyAttrDetail('keyDescription', event.target.value);
									}}
									fullWidth
									multiline
									error={(krAttrDateError.type === 'keyDescription' && krAttrDateError?.error) || ''}
									helperText={(krAttrDateError.type === 'keyDescription' && krAttrDateError?.helperText) || ''}
									rows={2}
									placeholder={t('TypeKeyResultName')}
									InputProps={{ 'aria-label': t('keyResult'), disableUnderline: true }}
									inputRef={inputRefKrTitle}
									onBlur={callOutOwnerType}
								/>
							</Box>
							<Box className='desc-action'>
								<Button className={`button-blue-text ${krDesc ? 'active' : ''}`} onClick={handleDescChange}>
									{krDesc ? <DashIcon /> : <AddIconSvg />}
									{t('objectiveDescLabel')}
								</Button>
							</Box>
							<Collapse in={krDesc}>
								<Typography component='div' className='obj-desc' ref={inputRefKrDescription}>
									<OKRCKEditor
										className={'text-editor'}
										toolbarClassName={'text-editor-toolbar'}
										editorClassName={'text-editor-textarea'}
										placeholder={t('objectiveDescPlaceholder')}
										description={keyAttribute?.keyNotes ? keyAttribute?.keyNotes : keyData?.keyNotes || ''}
										handleEditorChange={(value: any) => {
											updateKeyAttrDetail(
												'keyNotes',
												value.toString('html') === '<p><br></p>' ? '' : value.toString('html')
											);
										}}
									/>
								</Typography>
							</Collapse>
							<Box className='okr-assign-btn-grp kr-assign-contributor-attr owner-detail owner-details'>
								<Box className='kr-field-row assigned-btn'>
									<FormLabel component='legend' ref={inputRefKrOwner}>
										{t('OKROwnerDetails')}
									</FormLabel>
									{goalDetail.actionType === 'editKR' && keyAttribute.ownerFirstName ? (
										<Box className=' teams-listing'>
											<ListItemAvatar>
												<Avatar
													className='avatar-default'
													alt={`${keyAttribute.ownerFirstName} ${keyAttribute.ownerLastName}`}
													src={keyAttribute.ownerImagePath}
												>
													{getUserName({
														firstName: keyAttribute.ownerFirstName,
														lastName: keyAttribute.ownerLastName,
														fullName: '',
													})}
												</Avatar>
											</ListItemAvatar>
											<Box className='contributor-info'>
												<ListItemText
													className='contributor-name myself-owner'
													primary={`${keyAttribute.ownerFirstName} ${keyAttribute.ownerLastName}`}
													secondary={<Typography variant='body2'></Typography>}
												/>
												<Typography variant='body2'>{keyAttribute.ownerDesignation}</Typography>
											</Box>
										</Box>
									) : objectiveDetail && objectiveDetail.ownerFirstName ? (
										<Box className=' teams-listing'>
											<ListItemAvatar>
												<Avatar
													className='avatar-default'
													alt={`${objectiveDetail.ownerFirstName} ${objectiveDetail.ownerLastName}`}
													src={objectiveDetail.ownerImagePath}
												>
													{getUserName({
														firstName: objectiveDetail.ownerFirstName,
														lastName: objectiveDetail.ownerLastName,
														fullName: '',
													})}
												</Avatar>
											</ListItemAvatar>
											<Box className='contributor-info'>
												<ListItemText
													className='contributor-name myself-owner'
													primary={`${objectiveDetail.ownerFirstName} ${objectiveDetail.ownerLastName}`}
													secondary={<Typography variant='body2'></Typography>}
												/>
												<Typography variant='body2'>{objectiveDetail.ownerDesignation}</Typography>
											</Box>
										</Box>
									) : (
										<Box className=' teams-listing'>
											<ListItemAvatar>
												<Avatar
													className='avatar-default'
													alt={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
													src={loggedInUserDetail.imagePath}
												>
													{getUserName({
														firstName: loggedInUserDetail.firstName,
														lastName: loggedInUserDetail.lastName,
														fullName: loggedInUserDetail.fullname,
													})}
												</Avatar>
											</ListItemAvatar>
											<Box className='contributor-info'>
												<ListItemText
													className='contributor-name myself-owner'
													primary={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
													secondary={<Typography variant='body2'>{t('mySelfLabel')}</Typography>}
												/>
												<Typography variant='body2'>{loggedInUserDetail.designation}</Typography>
											</Box>
										</Box>
									)}
								</Box>
							</Box>
							<Typography className='date-settings' ref={inputRefKrDate}>
								<DatePicker
									id={'kr-start-date'}
									value={getMinDate(
										keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
										goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate
									)}
									handleDateChange={(date: any) => {
										if (goalDetail.actionType === 'editKR') {
											setModalProps({
												open: true,
												type: 'updateDateForKR',
												message: t('updateKRAttribute'),
												module: 'user',
												event: null,
												data: { metricId: '', date: date, type: 'startDate' },
											});
										} else {
											setKRAttrDateError({ error: '', helperText: '', type: '' });
											updateKeyAttrDetail('startDate', formatDate(new Date(date)));
										}
									}}
									name={''}
									showLabel={false}
									minDate={
										new Date(
											goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate || new Date()
										)
									}
									maxDate={
										new Date(
											goalDetail.actionType === 'editKR' ? goalDetail?.okr.dueDate : objectiveEndDate || new Date()
										)
									}
									error={(krAttrDateError.type === 'Date' && krAttrDateError?.error) || ''}
									helperText={(krAttrDateError.type === 'Date' && krAttrDateError?.helperText) || ''}
									format='MMM d, yyyy'
									open={openCalender}
									disableToolbar={false}
									durationCycleDetail={durationCycleDetail}
									handleEndOfMonthDateSelection={(details: any) => {
										updateKeyAttrDetail('startDate', formatDate(new Date(details.endOfMonthDate)));
										setKRAttrDateError({ error: '', helperText: '', type: '' });
									}}
									module='key-attribute'
								/>
								<DatePicker
									id={'kr-due-date'}
									value={keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || objectiveEndDate}
									handleDateChange={(date: any) => {
										if (goalDetail.actionType === 'editKR') {
											setModalProps({
												open: true,
												type: 'updateDateForKR',
												message: t('updateKRAttribute'),
												module: 'user',
												event: null,
												data: { metricId: '', date: date, type: 'dueDate' },
											});
										} else {
											setKRAttrDateError({ error: '', helperText: '', type: '' });
											updateKeyAttrDetail('dueDate', formatDate(new Date(date)));
										}
									}}
									name={''}
									showLabel={true}
									minDate={
										new Date(
											goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate || new Date()
										)
									}
									maxDate={
										new Date(
											goalDetail.actionType === 'editKR' ? goalDetail?.okr.dueDate : objectiveEndDate || new Date()
										)
									}
									error={''}
									helperText={''}
									format='MMM d, yyyy'
									open={openCalender}
									disableToolbar={false}
									durationCycleDetail={durationCycleDetail}
									handleEndOfMonthDateSelection={(details: any) => {
										updateKeyAttrDetail('dueDate', formatDate(new Date(details.endOfMonthDate)));
										setKRAttrDateError({ error: '', helperText: '', type: '' });
									}}
									module='key-attribute'
								/>
							</Typography>
							<Box className='kr-measure-unit'>
								<FormLabel component='legend'>{t('porgressMeasure')}</FormLabel>
								<Box display='flex'>
									{metricData.map((item: any) => {
										const { Component } = item;
										return (
											<OKRButton
												className={`measure-btn ${item.name?.toLowerCase()}-btn ${setActiveMetric(item)}`}
												handleClick={(event: any) => handleMetric(event, item)}
												icon={<Component />}
												text={item.description}
												disabled={
													goalDetail?.actionType === 'editKR' && goalDetail?.okr?.goalStatusId !== Enums.ONE
														? true
														: item.isDisabled
												}
											/>
										);
									})}
									<Popper className='popper-menu-list' open={openMenu} anchorEl={anchorEl} transition placement='right'>
										{({ TransitionProps }) => (
											<Grow {...TransitionProps}>
												<Paper>
													<ClickAwayListener onClickAway={handleClose}>
														<CurrencyList open={openMenu} />
													</ClickAwayListener>
												</Paper>
											</Grow>
										)}
									</Popper>
								</Box>
								{selectedMetricDetail?.selectedMetric && selectedMetricDetail?.selectedMetric?.metricId === 5 ? (
									<Box className='msg'>{t('trackingProgress')}</Box>
								) : (
									<></>
								)}
							</Box>
							<Box className='kr-metrics-fileds'>
								{Boolean(isNoUnitOrBoolean) && !Boolean(isBoolean) ? (
									<Box display='flex'>
										<TextField
											disabled={goalDetail?.actionType === 'editKR' && goalDetail?.okr?.goalStatusId !== Enums.ONE}
											value={
												keyAttribute.startValue
													? keyAttribute.startValue
													: isStartValueUpdated
													? keyAttribute.startValue
														? keyAttribute.startValue
														: ''
													: keyData.startValue || ''
											}
											className='current-value'
											label={t('start')}
											placeholder={selectedCurrency ? '0' : '0'}
											fullWidth
											error={(krAttrDateError.type === 'startValue' && krAttrDateError?.error) || ''}
											helperText={(krAttrDateError.type === 'startValue' && krAttrDateError?.helperText) || ''}
											onChange={handelCurrentValueChange}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												...(selectedMetricDetail &&
													selectedMetricDetail?.selectedMetric?.name !== 'Percentage' && {
														inputComponent: NumberFormatComponent,
													}),
												startAdornment: (
													<InputAdornment position='start'>
														{selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Percentage' ? (
															<PercentageIcon />
														) : selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(
																selectedMetricDetail?.selectedCurrencyDetail?.name
																	? selectedMetricDetail?.selectedCurrencyDetail.name
																	: 'Dollar'
															)
														)}
													</InputAdornment>
												),
											}}
										/>
										<Box className='matrics-field-seprator' component='span'>
											{'/'}
										</Box>
										<TextField
											disabled={goalDetail?.actionType === 'editKR' && goalDetail?.okr?.goalStatusId !== Enums.ONE}
											value={
												keyAttribute.targetValue
													? keyAttribute.targetValue
													: isTargetValueUpdated
													? keyAttribute.targetValue
														? keyAttribute.targetValue
														: ''
													: keyData.targetValue || ''
											}
											className='target-value'
											label={t('target')}
											placeholder={selectedCurrency ? '0' : '0'}
											fullWidth
											error={(krAttrDateError.type === 'targetValue' && krAttrDateError?.error) || ''}
											helperText={(krAttrDateError.type === 'targetValue' && krAttrDateError?.helperText) || ''}
											onChange={handelTargetValueChange}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												...(selectedMetricDetail &&
													selectedMetricDetail?.selectedMetric?.name !== 'Percentage' && {
														inputComponent: NumberFormatComponent,
													}),
												startAdornment: (
													<InputAdornment position='start'>
														{selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Percentage' ? (
															<PercentageIcon />
														) : selectedMetricDetail && selectedMetricDetail?.selectedMetric?.name === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(
																selectedMetricDetail?.selectedCurrencyDetail?.name
																	? selectedMetricDetail?.selectedCurrencyDetail.name
																	: 'Dollar'
															)
														)}
													</InputAdornment>
												),
											}}
										/>
									</Box>
								) : Boolean(isBoolean) ? (
									<></>
								) : (
									<> </>
								)}
							</Box>

							{checkObjectiveIsPrivate() ? (
								<></>
							) : (
								<Box
									className={
										hideDefaultButton || addContributorOpen
											? 'kr-assign-contributor assignee-data add-contributor-open'
											: 'kr-assign-contributor assignee-data'
									}
								>
									<Box className='assign-contributor-label'>
										<Box display='flex' alignItems='center'>
											{!currentUser && contributorDetails && contributorDetails.length > 0 ? (
												<FormLabel component='legend'>{t('contributorsLabel')}</FormLabel>
											) : (
												<Fragment>
													<OKRButton
														className={`add-btn2 ${
															addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
														}`}
														icon={<AddIconSvg />}
														color='primary'
														handleClick={onHandleAddUserClick}
														disabled={false}
													/>
													<FormLabel component='legend'>{t('contributorsLabel')}</FormLabel>
												</Fragment>
											)}
										</Box>
										<Box>
											{contributorDetails && contributorDetails.length > 0 ? (
												<OKRButton
													className={`manage-contri-btn ${
														addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
													}`}
													disabled={hideDefaultButton}
													icon={<EditIcon />}
													text={t('manageContributor')}
													handleClick={onHandleShowAllContributors}
												/>
											) : (
												<OKRButton
													className={`manage-contri-btn disabled ${
														addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
													}`}
													disabled={hideDefaultButton}
													icon={<EditIcon />}
													text={t('manageContributor')}
												/>
											)}
										</Box>
									</Box>

									{contributorDetails && contributorDetails.length ? (
										<Box className='add-more-contri'>
											<Box className='kr-attribute-avatar-list'>
												<UserAvatarGroup
													contributorDetails={contributorDetails}
													handleAddUserClick={onHandleAddUserClick}
													addButtonClassName='add-btn'
													avatarClassName=''
													isButtonVisible={false}
													isButtonDisable={hideDefaultButton || isButtonDisable}
													isOnHoverVisible={true}
													contributorDetailsType={true}
													showEditHeader={true}
													hideScore={true}
													hideLinks={true}
													doNotAllowUserSelection={true}
													showTeamDetails={getTeamData() !== ''}
													onEditHeaderclick={() => {
														setIsListEnabled(true);
													}}
												/>
											</Box>
											<OKRButton
												className={`add-btn2 ${
													addContributorOpen === true || showTeamsOkr === true ? 'no-pointer' : ''
												}`}
												icon={<AddIconSvg />}
												color='primary'
												title={t('AddMoreContributors')}
												handleClick={onHandleAddUserClick}
												disabled={false}
											/>
										</Box>
									) : (
										getTeamData() != '' && (
											<Box className='kr-no-contributors-text'>
												<Typography>{t('ifNoContributors')}</Typography>
											</Box>
										)
									)}

									<TeamsKr
										{...props}
										selectedValues={selectedValues}
										setSelectedValues={setSelectedValues}
										treeNodesData={treeNodesData}
										searchNode={searchNode}
										setTreeNodesData={setTreeNodesData}
										open={showTeamsOkr}
										setOpen={setShowTeamsOkr}
										teamsLoading={teamsLoading}
										setDataUpdated={setDataUpdated}
										setIsSaveDisabled={setIsSaveDisabled}
										totalCount={totalCount}
										t={t}
										selectedContributorDetails={selectedContributorDetails}
										keyAttribute={keyAttribute}
										okrMasterData={okrMasterData}
										onSaveTeamContributorsDetailClick={onSaveTeamContributorsDetailClick}
										getCurrencyIcon={getCurrencyIcon}
										selectedMetricDetail={selectedMetricDetail}
										keyData={keyData}
										completeOrgData={completeOrgData}
										setCompleteOrgData={setCompleteOrgData}
										disabledNodes={disabledNodes}
										deleteContributor={deleteContributorFromKR}
										contributorDetails={contributorDetails}
										type={2}
										durationCycleDetail={durationCycleDetail}
										objectiveStartDate={objectiveStartDate}
										objectiveEndDate={objectiveEndDate}
										onHandleCancelClick={onHandleCancelClick}
										onSaveContributorDetailClick={onSaveContributorDetailClick}
									></TeamsKr>

									{addContributorOpen ? (
										<SearchUserPopover
											{...props}
											addContributorAnchorEl={addContributorAnchorEl}
											addContributorOpen={addContributorOpen}
											setAddContributorOpen={setAddContributorOpen}
											setAddContributorAnchorEl={setAddContributorAnchorEl}
											isCustomStyle={customStyle}
											onSelectedUser={onSelectedUser}
											handleSearchUserInputChange={handleSearchUserInputChange}
										/>
									) : (
										<></>
									)}
									{hideDefaultButton ? (
										<AddEditContributorDetail
											{...props}
											t={props.t}
											type={2}
											keyData={keyData}
											keyAttribute={keyAttribute}
											durationCycleDetail={durationCycleDetail}
											objectiveStartDate={objectiveStartDate}
											objectiveEndDate={objectiveEndDate}
											setKRContributorDetailDashboard={() => {}}
											selectedContributorDetails={selectedContributorDetails}
											onHandleCancelClick={onHandleCancelClick}
											onSaveContributorDetailClick={onSaveContributorDetailClick}
											getCurrencyIcon={getCurrencyIcon}
											hideBackButton={true}
											handleCancel={onHandleCancelClick}
											goalTypeId={
												goalDetail && goalDetail?.okr?.goalTypeId
													? goalDetail.okr.goalTypeId
													: objectiveDetail.goalTypeId
											}
										/>
									) : (
										<></>
									)}
									{isListEnabled && (
										<ManageContributorList
											{...props}
											contributorDetails={contributorDetails}
											keyAttribute={keyAttribute}
											keyData={keyData}
											objectiveEndDate={objectiveEndDate}
											getCurrencyIcon={getCurrencyIcon}
											onDeleteContributor={onDeleteContributor}
											t={props.t}
											teamData={getTeamData()}
											goalTypeId={
												goalDetail && goalDetail?.okr?.goalTypeId
													? goalDetail.okr.goalTypeId
													: objectiveDetail.goalTypeId
											}
											goalDetail={goalDetail}
											open={isListEnabled}
											setOpen={setIsListEnabled}
											durationCycleDetail={durationCycleDetail}
											objectiveStartDate={objectiveStartDate}
											selectedContributorDetails={selectedContributorDetails}
											setContributorDetails={setContributorDetails}
											updateKeyAttrDetail={updateKeyAttrDetail}
											setIsContributorUpdated={setIsContributorUpdated}
										/>
									)}
								</Box>
							)}
						</form>
					</Box>
				</Box>
			</OKRDrawer>
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={false}
				/>
			)}
			<CallOutTooltip
				open={callOut.open}
				anchorEl={anchorEl}
				setAnchorEl={setAnchorEl}
				setCallOut={setCallOut}
				text={callOut.text}
				timer={callOut.timer}
			/>
		</Fragment>
	);
};
