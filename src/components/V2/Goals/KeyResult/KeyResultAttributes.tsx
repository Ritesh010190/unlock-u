/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment, useCallback } from 'react';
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
import { formatDate, getFullName, getUserDetails, getUserName } from '../../../../config/utils';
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
import { AddContributorDetail } from './AddContributorDetail';
import { KrContributorList } from './KrContributorList';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import AlertDialog from '../../../Common/Dialog';
import { SearchUserPopover } from '../SearchUserPopover';
import { getLocalStorageItem } from '../../../../services/StorageService';
// import { OKRTextEditor } from '../../../Common/OKRTextEditor';
import { OKRCKEditor } from '../../../Common/OKRCKEditor';
import { AddIconSvg, DashIcon } from '../../../../config/svg/CommonSvg';
import TeamsOkr from '../../../V2/Goals/TeamsOkr';

export const KeyResultAttributes: React.FC<any> = (props) => {
	const {
		open,
		durationCycleDetail,
		handleDrawerClose,
		okrMasterData,
		keyData,
		objectiveStartDate,
		objectiveEndDate,
		isKRAttributeUpdated,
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
	const [selectedTeams, setSelectedTeams] = React.useState<any>([]);
	const [selectedValues, setSelectedValues] = React.useState<any>([]);
	const [treeNodesData, setTreeNodesData] = React.useState<any>(null);
	const [completeOrgData, setCompleteOrgData] = React.useState<any>([]);
	const [showChips, setShowChips] = useState<boolean>(false);
	const [teamsLoading, setTeamsLoading] = useState<boolean>(true);
	const [showTeamsOkr, setShowTeamsOkr] = useState<boolean>(false);
	const [totalCount, setTotalCount] = useState<number>(0);

	const [modalProps, setModalProps] = useState({
		open: false,
		type: '',
		message: '',
		module: '',
		event: null,
		data: { metricId: '' },
	});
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
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '', event: null, data: { metricId: '' } });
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
					message:
						'All selected contributors metric will get reset on changing the metric type. Are you sure you still want to proceed?',
					module: 'user',
					event,
					data,
				});
			} else {
				setModalProps({ open: false, type: '', message: '', module: '', event: null, data: { metricId: '' } });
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
				updateKeyAttrDetail(keyName, parseFloat(!Boolean(value) ? 0 : value));
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				updateKeyAttrDetail(keyName, parseInt(!Boolean(value) ? 0 : value));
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
		setShowTeamsOkr(true);
		callTreeNodes();
		// let completeOrgData = [
		// 	{
		// 		id: 24,
		// 		fullname: 'Infopro Learning Inc.',
		// 		teamCount: 0,
		// 		membersCount: 0,
		// 		secondaryText: 'Department',
		// 		imagePath:
		// 			'http://d1c4w4cknd36sb.cloudfront.net/OrganisationLogo/f69241fd-a84e-4516-ad86-75b1012cdb63.PNG?Expires=1913191066&Signature=kCwiM7ea76fTjz3SWkii3-U1c-OWEGn5EIb5uxSYf833XVdCaz-pstr2tf5bWFmrjwvvuapz3-mf~yqbXox50VBsR1F-RLD1-4~K2DCY-xJH6PHuaNPhm5YFO-1DnDg-Wd6rAdaqu2ZF6Yqca5veZPgbnLSCa80NArs2cuvZHQ7zCFHJnskDzvEBwnjG5oa-NQAaMlkapnYnA0kRZ-DzISWWHom1eDl0Azt7Aqfs3ayonkut9K6pK9KA3ffWmLdK6sGh7tax7kwJ8OWKsQs-UAbSJkjbtFGr2NcqW462884ILMB1MJJ~dwdwJxacJTtiMMNWHz9IhukjaBuxSrvRaw__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
		// 		icon: '',
		// 		children: [
		// 			{
		// 				id: 246,
		// 				fullname: 'Pine&Perkss',
		// 				teamCount: 0,
		// 				membersCount: 0,
		// 				secondaryText: 'Department',
		// 				hasForm: true,
		// 				imagePath:
		// 					'http://d1c4w4cknd36sb.cloudfront.net/OrganisationLogo/57fd8460-98b8-4083-a64b-4ec8e021830d.jpeg?Expires=1917588046&Signature=bK4Gm0Gu8YhnM2SVqWUKEpfN99q6~xICF-i0Oe3F59ajyQ3M2Tmo5Vi6vmBB-pDFUH~LhH34XEnsQOKjkLUOfePjNGBoD0tKkClHSFL1dtD93Jb-8rZ5uXT-7LjHy9bKckJz05JsSXIWd2JmnS6kEqH6eOaEAQQtPRL4ulTLwhFnYYGCfrXDFhm2RsHgs1rDfQdXwTQob-NC8lj~wJvS6FAEnVDKb3mDUK-TkzKDRjWOfR6q5gVuSk4UY9eujNX8RuoLqSb7-xnQ44z4bQsNN4aQqapzQNjIbPHs5igv0KF9c7r0mZ2FroqHdBgbVfILotAfp5rtOwmTAKr3yN9CRQ__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
		// 			},
		// 			{
		// 				id: 250,
		// 				fullname: 'child level3',
		// 				teamCount: 0,
		// 				membersCount: 0,
		// 				secondaryText: 'Department',
		// 				hasForm: true,
		// 				imagePath: '',
		// 			},
		// 		],
		// 	},
		// 	{
		// 		id: 356,
		// 		fullname: 'Demo 1',
		// 		teamCount: 0,
		// 		membersCount: 0,
		// 		secondaryText: 'Department',
		// 		imagePath:
		// 			'https://d1c4w4cknd36sb.cloudfront.net/OrganisationLogo/3570dec8-8fc1-4200-b99e-663c3f45cf34.png?Expires=1923021493&Signature=iq0vYWwCGcIvONJsCcC4hhD54LR3OYXEF48NweLqQMwqEY5SQfBPLAELKYfNPDB0dyEcM7csPS15F54PTF~gKOxrkUHIwXsqOf6ivLTeoM4uDyzCZVTI8jALuq7m2ovHKUXlznFAlTzffBYG786l84NegxDSAKXRHQ~KObRDwj1uoRSRS467prjH4b7wWuN0zepxDcQKEvgTTqwjZlkcNXClJy~d3eRA8Y3v6J84lg1vN1CSyd20yQOYPCuqoN-eHYfwSSqR3nzroszATTL7-HgzYj3McI6B4J8xaRwkXacw77JClYU2MvHjBiO3x3gj3IVHf9kIg62Hmhakf6BUyA__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
		// 		hasForm: true,
		// 		icon: '',
		// 	},
		// 	{
		// 		id: 371,
		// 		fullname: 'testnew',
		// 		teamCount: 0,
		// 		membersCount: 0,
		// 		secondaryText: 'Department',
		// 		imagePath:
		// 			'https://d1c4w4cknd36sb.cloudfront.net/OrganisationLogo/7e8d94bf-3a28-4f02-bac6-5ef1da5f5aff.png?Expires=1923757602&Signature=hwxvdEsth~h7~XtigV9T2frAio0F6j~xLCO5cSfVWeX2C-sSyL9Tp7TaWE8uSQcQ~p-kZTS977~DBq1EKRkqOBQTNGFe-7KxFdvgb0YX2hvgp11hSHa1Xz29FEtLIm-8iavxIFzdjSrpyFIiGktma-rUrc5JSJgXqb72dHBuRX2lem4bGTD0g1NhC~qyQF3ycsXTsvtw0ooeUPhTxRBWgvpEw74e~W5QiKFDk7hYSO5LvjxgqpwikGUOFUAZeb~PF5sC4HWtCpRjNRuIpm2Yfe9l1HNkEs7sMcuqgTh8hzllxaGHHeIabIf6oRpy6f~bgmLor7u7bKm6IETp~9qCkQ__&Key-Pair-Id=APKAIUVT54QRP2NDQEKQ',
		// 		icon: '',
		// 	},
		// 	{
		// 		id: 397,
		// 		fullname: 'React Team',
		// 		teamCount: 0,
		// 		membersCount: 0,
		// 		secondaryText: 'Department',
		// 		imagePath: '',
		// 		icon: '',
		// 	},
		// ];
		// setTreeNodesData(completeOrgData);
	};
	const onSelectedUser = async (selected: any) => {
		if (Boolean(selected) && selected.length) {
			const selectedUser = selected[0];
			const isExist =
				contributorDetails && contributorDetails.length
					? contributorDetails.find((item: any) => item.employeeId === selectedUser.employeeId)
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
						setSelectedContributorDetails({
							...selectedContributorDetails,
							...selectedUser,
							isAddedNew: true,
							objectiveName: okr.objectiveName,
						});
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
					setSelectedContributorDetails({ ...selectedContributorDetails, ...selectedUser, isAddedNew: true });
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
			setSelectedContributorDetails(contributorObject);
			setIsContributorUpdated(true);
		}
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
			setSelectedContributorDetails({ ...contributor });
			setAddContributorAnchorEl(null);
			setAddContributorOpen(false);
			setHideDefaultButton(true);
			setIsButtonDisable(true);
			setIsListEnabled((prev) => !prev);
		}
	};
	const deleteContributorFromKR = async (contributor: any) => {
		const { isAddedNew, employeeId, goalId } = contributor;
		if (isAddedNew) {
			const updatedContributorDetails =
				contributorDetails && contributorDetails.length
					? contributorDetails.filter((item: any) => item.employeeId !== employeeId)
					: [];
			setContributorDetails(updatedContributorDetails);
			updateKeyAttrDetail('contributors', updatedContributorDetails);
		} else {
			const data = `goalKeyId=${goalId || 0}&employeeId=${employeeId}`;
			const response = await deleteContributor(data);
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				/** Remove Contributor from List */
				const updatedContributorDetails =
					contributorDetails && contributorDetails.length
						? contributorDetails.filter((item: any) => item.employeeId !== employeeId)
						: [];
				setContributorDetails(updatedContributorDetails);
				updateKeyAttrDetail('contributors', updatedContributorDetails);

				enqueueSnackbar(response?.data?.messageList?.Result, {
					variant: 'success',
					autoHideDuration: 5000,
				});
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

	const callTreeNodes = () => {
		getUserTeams();
	};

	const getUserTeams = async () => {
		const apiRes = await props.getUserTeamsData('?goalType=2');
		setTreeNodesData(null);
		if (apiRes && apiRes.status === Enums.STATUS_SUCCESS) {
			setTeamsLoading(false);
			setTeamDetails(apiRes?.data?.entityList || []);
			prepareTeamData(apiRes?.data?.entityList || []);
		}
	};

	const prepareTeamData = (data: any) => {
		let completeOrgData: any = [];
		let tCount = 0;
		for (let ii = 0; ii < data?.length; ii++) {
			let orgData = data[ii];
			tCount++;
			let teamObj = {
				id: orgData.organisationId,
				fullname: orgData.organisationName,
				//teamCount: orgData.teamCount,
				membersCount: orgData.membersCount,
				canHaveForm: true,
				children: [
					{
						id: '',
						fullname: '',
					},
				],
				secondaryText: 'Department',
				imagePath: orgData.imagePath,
			};
			let orgEmpData = orgData.teamEmployees;
			let childrenData = [];
			for (let jj = 0; jj < orgEmpData?.length; jj++) {
				let childObj = {
					id: orgEmpData[jj].employeeId,
					fullname: orgEmpData[jj].firstName + ' ' + orgEmpData[jj].lastName,
					teamCount: orgEmpData[jj].teamCount,
					membersCount: orgEmpData[jj].membersCount,
					//checked: selectedValues?.includes(orgEmpData[jj].organisationId),
					secondaryText: orgEmpData[jj].designation,
					imagePath: orgEmpData[jj].imagePath,
					canHaveForm: true,
				};
				childrenData.push(childObj);
				tCount++;
			}
			teamObj.children = childrenData;
			completeOrgData.push(teamObj);
		}
		let selVal: string[] = [];
		for (let aa = 0; aa < objectiveDetail?.teamOkrRequests?.length; aa++) {
			for (let bb = 0; bb < completeOrgData.length; bb++) {
				if (completeOrgData[bb].id == objectiveDetail.teamOkrRequests[aa].id) {
					completeOrgData[bb].isChecked = true;
				}
				for (let cc = 0; cc < completeOrgData[bb].children.length; cc++) {
					if (completeOrgData[bb].children[cc].id == objectiveDetail.teamOkrRequests[aa].teamId) {
						completeOrgData[bb].children[cc].isChecked = true;
					}
				}
			}
		}
		setTreeNodesData(completeOrgData);
		setCompleteOrgData(completeOrgData);
		setSelectedValues(selVal);
		setTotalCount(tCount);
	};

	const searchNode = (searchString: any) => {
		let filteredData: any = [];
		if (searchString.target.value.length > 3) {
			for (let kk = 0; kk < teamDetails.length; kk++) {
				if (completeOrgData[kk].fullname.toLowerCase().indexOf(searchString.target.value.toLowerCase()) > -1) {
					filteredData.push(completeOrgData[kk]);
				}
			}
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(completeOrgData);
		}
	};

	return (
		<Fragment>
			<OKRDrawer
				headerTitle={'Key Result Attributes'}
				open={open}
				transitionDuration={{ enter: 500, exit: 1000 }}
				moreButton={<></>}
				handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
				handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
				handleCancelClick={(event: any) => handleDrawerClose(event, 'close')}
				hideDefaultButton={hideDefaultButton}
				isSaveButtonDisabled={isKRAttributeUpdated() && !isContributorUpdated}
				loader={loader}
			>
				<Box className='okr-drawer-content'>
					<Box className='okr-drawer-content-inner'>
						<form className='okr-attributes-form' noValidate autoComplete='off'>
							<Box className='kr-label-name'>
								<TextField
									label={t('keyResultTab')}
									value={keyAttribute.keyDescription}
									onChange={(event: any) => {
										updateKeyAttrDetail('keyDescription', event.target.value);
									}}
									fullWidth
									multiline
									error={(krAttrDateError.type === 'keyDescription' && krAttrDateError?.error) || ''}
									helperText={(krAttrDateError.type === 'keyDescription' && krAttrDateError?.helperText) || ''}
									rows={2}
									placeholder={t('TypeKeyResultName')}
									InputProps={{ 'aria-label': t('keyResultTab'), disableUnderline: true }}
								/>
							</Box>
							<Box className='desc-action'>
								<Button className={`button-blue-text ${krDesc ? 'active' : ''}`} onClick={handleDescChange}>
									{krDesc ? <DashIcon /> : <AddIconSvg />}
									{t('objectiveDescLabel')}
								</Button>
							</Box>
							<Collapse in={krDesc}>
								<Box className='obj-desc'>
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
									{/* <OKRTextEditor
									className={'text-editor'}
									toolbarClassName={'text-editor-toolbar'}
									editorClassName={'text-editor-textarea'}
									rootStyle={{}}
									editorStyle={{}}
									toolbarStyle={{}}
									isToolbarVisible={false}
									label={t('description')}
									placeholder={t('objectiveDescPlaceholder')}
									description={keyAttribute?.keyNotes ? keyAttribute?.keyNotes : keyData?.keyNotes || ''}
									handleEditorChange={(value: any) => {
										updateKeyAttrDetail(
											'keyNotes',
											value.toString('html') === '<p><br></p>' ? '' : value.toString('html')
										);
									}}
								/> */}
								</Box>
							</Collapse>
							<Box className='okr-assign-btn-grp kr-assign-contributor-attr owner-detail'>
								<Box className='kr-field-row assigned-btn'>
									<FormLabel component='legend'>{t('OKROwnerDetails')}</FormLabel>
									{goalDetail.actionType === 'editKR' ? (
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
													className='contributor-name'
													primary={`${keyAttribute.ownerFirstName} ${keyAttribute.ownerLastName}`}
													secondary={<Typography variant='body2'>Myself</Typography>}
												/>
												<Typography variant='body2'>{keyAttribute.ownerDesignation}</Typography>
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
													className='contributor-name'
													primary={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
													secondary={<Typography variant='body2'>Myself</Typography>}
												/>
												<Typography variant='body2'>{loggedInUserDetail.designation}</Typography>
											</Box>
										</Box>
									)}
								</Box>
							</Box>
							<Box className='date-settings'>
								<DatePicker
									id={'kr-start-date'}
									value={getMinDate(
										keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate,
										goalDetail.actionType === 'editKR' ? goalDetail?.okr.startDate : objectiveStartDate
									)}
									handleDateChange={(date: any) => {
										if (goalDetail.actionType === 'editKR' && contributorDetails && contributorDetails.length > 0) {
											setModalProps({
												open: true,
												type: 'updateDateForKR',
												message: t('contributorAssignedToKrStartDate'),
												module: 'user',
												event: null,
												data: { metricId: '' },
											});
										} else {
											updateKeyAttrDetail('startDate', formatDate(new Date(date)));
											setKRAttrDateError({ error: '', helperText: '', type: '' });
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
									// minDate={keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate || objectiveStartDate}
									// maxDate={new Date(keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || new Date())}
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
										if (goalDetail.actionType === 'editKR' && contributorDetails && contributorDetails.length > 0) {
											setModalProps({
												open: true,
												type: 'updateDateForKR',
												message: t('contributorAssignedToKrDueDate'),
												module: 'user',
												event: null,
												data: { metricId: '' },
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
							</Box>
							<Box className='kr-measure-unit'>
								<FormLabel component='legend'>How would you like to measure the progress?</FormLabel>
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
											label={'Current'}
											placeholder={selectedCurrency ? '0.00' : '0'}
											fullWidth
											error={(krAttrDateError.type === 'startValue' && krAttrDateError?.error) || ''}
											helperText={(krAttrDateError.type === 'startValue' && krAttrDateError?.helperText) || ''}
											onChange={handelCurrentValueChange}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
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
											label={'Target'}
											placeholder={selectedCurrency ? '0.00' : '0'}
											fullWidth
											error={(krAttrDateError.type === 'targetValue' && krAttrDateError?.error) || ''}
											helperText={(krAttrDateError.type === 'targetValue' && krAttrDateError?.helperText) || ''}
											onChange={handelTargetValueChange}
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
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
											? 'kr-assign-contributor add-contributor-open'
											: 'kr-assign-contributor'
									}
								>
									<Box className='assign-contributor-label'>
										<FormLabel component='legend'>Assign Contributor(s)</FormLabel>
										<Box style={{ textAlign: 'right' }}>
											{contributorDetails && contributorDetails.length > 0 && (
												<OKRButton
													className={isListEnabled ? 'expand-btn expand' : 'expand-btn collapse'}
													disabled={hideDefaultButton}
													icon={<RightArrowIcon />}
													text={!isListEnabled ? props.t('showAllContributor') : props.t('hideAllContributor')}
													handleClick={onHandleShowAllContributors}
												/>
											)}
										</Box>
									</Box>

									<UserAvatarGroup
										contributorDetails={contributorDetails}
										handleAddUserClick={onHandleAddUserClick}
										addButtonClassName='add-btn'
										avatarClassName=''
										isButtonVisible={true}
										isButtonDisable={hideDefaultButton || isButtonDisable}
									/>

									<TeamsOkr
										{...props}
										setSelectedTeams={setSelectedTeams}
										selectedTeams={selectedTeams}
										selectedValues={selectedValues}
										setSelectedValues={setSelectedValues}
										treeNodesData={treeNodesData}
										searchNode={searchNode}
										setTreeNodesData={setTreeNodesData}
										open={showTeamsOkr}
										setOpen={setShowTeamsOkr}
										callTreeNodes={callTreeNodes}
										showChips={showChips}
										setShowChips={setShowChips}
										teamsLoading={teamsLoading}
									></TeamsOkr>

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
										<AddContributorDetail
											{...props}
											t={props.t}
											type={2}
											keyData={keyData}
											keyAttribute={keyAttribute}
											durationCycleDetail={durationCycleDetail}
											objectiveStartDate={objectiveStartDate}
											objectiveEndDate={objectiveEndDate}
											selectedContributorDetails={selectedContributorDetails}
											onHandleCancelClick={onHandleCancelClick}
											onSaveContributorDetailClick={onSaveContributorDetailClick}
											getCurrencyIcon={getCurrencyIcon}
										/>
									) : (
										<></>
									)}
									{isListEnabled && (
										<KrContributorList
											{...props}
											contributorDetails={contributorDetails}
											keyAttribute={keyAttribute}
											keyData={keyData}
											objectiveEndDate={objectiveEndDate}
											getCurrencyIcon={getCurrencyIcon}
											onDeleteContributor={onDeleteContributor}
											t={props.t}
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
					isCancel={modalProps.type === 'updateDateForKR' ? true : false}
				/>
			)}
		</Fragment>
	);
};
