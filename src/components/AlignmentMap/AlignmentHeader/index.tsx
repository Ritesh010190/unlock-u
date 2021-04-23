import React, { useRef, useState, Fragment, useEffect } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { getLocalStorageItem } from '../../../services/StorageService';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { AlignmentMapTabPanel, AlignmentMapTabs } from './AlignmentMapTabs';
import { AlignmentMapSecondaryTabs } from './AlignmentMapSecondaryTabs';
import { AlignmentListing } from '../AlignmentListing';
import AlignmentImage from '../../../images/alignment-bg.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import RelaxedMap from '../RelaxedMap/index';
import CompactObjectveCard from '../AlignmentListing/CompactObjectiveCard';
import CompactStandaloneCard from '../AlignmentListing/CompactStandaloneCard';
import PeopleRelaxedCard from '../AlignmentListing/PeopleRelaxedCard';
import PeopleCompactCard from '../AlignmentListing/PeopleCompactCard';
import PeopleRootNode from '../AlignmentListing/PeopleRootNode';
import AlertDialog from '../../Common/Dialog';
import { getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { KrAcceptAttributes } from '../../V2/Goals/OkrListing/KrAcceptAttributes';
import { KrDeclineAttributes } from '../../V2/Goals/OkrListing/KrDeclineAttributes';

export const AlignmentHeader: React.FC<any> = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const {
		showAddGoalForm,
		listOkrResult,
		year,
		currentCycleId,
		scrollTo,
		isLocked,
		setShowAlignGoal,
		getAlignmentData,
		deleteObjective,
		deleteContributor,
	} = props;
	const { t } = useTranslation();
	const [tabValue, setTabValue] = useState<Number>(0);
	const [tabFilter, setTabFilter] = useState<String>('relaxed');
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [isUnLockRequested, setIsUnLockRequested] = useState<Boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<any>({});
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '' });
	const anchorRef = useRef<HTMLButtonElement>(null);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const currentYear: any = getLocalStorageItem('year') || null;
	const currentUser = getLocalStorageItem('currentUser')
		? JSON.parse(getLocalStorageItem('currentUser') || '{}')
		: null;
	const [objectiveModalProps, setObjectiveModalProps] = useState<any>({
		open: false,
		type: '',
		message: '',
		module: '',
		id: 0,
	});
	const [goalDetail, setGoalDetail] = useState<any>({ actionType: '', goalDetail: {} });

	useEffect(() => {
		return () => {
			closePopup();
		};
	}, [props]);

	useEffect(() => {
		window.addEventListener('scroll', scrollListHeader);
	});

	/**
	 *
	 * @param event
	 */
	const handleToggle = (event: React.MouseEvent<HTMLElement>) => {
		if (year !== currentYear) {
			window.location.reload();
			setAnchorEl(null);
			setOpen(false);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(anchorEl ? false : true);
		}
	};

	/**
	 *
	 */
	const closePopup = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	/**
	 *
	 */
	const sendUnlockRequest = () => {
		setModalProps({
			open: true,
			message: isUnLockRequested ? t('request4AlreadyRaised') : t('request4Editing'),
			unlockRequest: true,
		});
	};

	const handleCloseModal = async (e: any, type: any) => {
		if (type === 1) {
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
		}

		setModalProps({ open: false, message: '' });
	};
	const handleTabChange = (event: any, newValue: Number) => {
		setTabValue(newValue);
	};
	const scrollListHeader = (e: any) => {
		let listobjelement = document.getElementById('secondary-tab');
		let listtopPos = listobjelement?.offsetTop;
		listtopPos = listtopPos ? listtopPos - 148 : 0;
		if (window.pageYOffset > listtopPos) {
			listobjelement?.classList.add('sticky-list-head');
		} else {
			listobjelement?.classList.remove('sticky-list-head');
		}
	};

	const handleDeleteOkr = (e: any, okr: any, kr: any, type: any) => {
		console.log('kr, Okr =====>', kr, okr);
		const keyData = type === 2 ? kr : okr;
		const id = type === 1 || type === 5 ? okr.objectiveId : keyData.krId;
		let goalType = type === 1 || type === 5 ? 1 : 2;

		let message = t('deleteConfirmationForAlignment', {
			type: `${type === 1 ? t('objective') : type === 5 ? t('draft') : t('keyResultTab')}`,
		});

		if (goalType === 2) {
			const findKrLength = okr && okr.okrViewKeyResults ? okr.okrViewKeyResults?.length : 0;
			if (findKrLength === 1) {
				message = t('keyAlignedObjective');
			}
		}

		setObjectiveModalProps({
			open: true,
			type: goalType,
			id,
			message,
		});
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

	/** Delete objective and kr api call */
	const handleCloseObjectiveModal = async (event: any, type: Number) => {
		const userDetail: any = getUserDetails();
		const dataProps = objectiveModalProps;
		const { id } = dataProps;
		const { employeeId } = userDetail;
		let message = '';
		if (type === 1) {
			message = 'Objective';

			if (dataProps.type === 1) {
				const data = `employeeId=${employeeId}&goalObjectiveId=${id}&goalType=${dataProps.type}`;
				const response = await props.deleteObjective(data);
				if (response.data.status === 200) {
					getAlignmentData();
					showApiMsgs(response?.data?.messageList?.Result, 'success');
				} else {
					showApiMsgs(t('deletedMessageFail', { message: `${message}` }), 'error');
				}
			} else {
				message = 'Key Result';
				const data = `goalKeyId=${id}&employeeId=${employeeId}`;
				const response = await deleteContributor(data);
				if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
					showApiMsgs(t('deletedMessage', { message: `${message}` }), 'success');
					getAlignmentData();
				} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
					showErrorMsgWithObject(response);
				}
			}
		}
		setObjectiveModalProps({ open: false, type: '', message: '', module: '' });
	};

	return (
		<Fragment>
			<Box
				className='content-header content-header-primary'
				display='flex'
				alignItems='center'
				justifyContent='space-between'
				id=''
			>
				<Box className='content-header-wrap'>
					<Box className='content-header-left'>
						{!currentUser && (
							<Fragment>
								<Typography variant='h3' className='page-title'>
									{t('alignmentMap')}
								</Typography>
								<AlignmentMapTabs tabValue={tabValue} handleTabChange={handleTabChange} />
							</Fragment>
						)}
					</Box>
					<Box className={`content-header-right`}></Box>
				</Box>
			</Box>

			<Box className='alignment-tab-panel'>
				<AlignmentMapTabPanel value={tabValue} index={0}>
					<AlignmentMapSecondaryTabs
						{...props}
						tabValue={tabValue}
						handleTabChange={handleTabChange}
						setTabFilter={setTabFilter}
						tabFilter={tabFilter}
					/>
					{<AlignmentListing {...props} tabValue={tabValue} tabFilter={tabFilter} handleDeleteOkr={handleDeleteOkr} />}
				</AlignmentMapTabPanel>
				{/*<AlignmentMapTabPanel value={tabValue} index={1}>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='519'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
							<Typography>{t('myGoalNoDataMsg2')}</Typography>
						</Box>
					</Box>
						</AlignmentMapTabPanel>*/}
			</Box>

			{objectiveModalProps.open && (
				<AlertDialog
					module={objectiveModalProps.module ? objectiveModalProps.module : 'goals'}
					message={objectiveModalProps.message}
					handleCloseModal={handleCloseObjectiveModal}
					modalOpen={objectiveModalProps.open}
				/>
			)}

			{/* {openDrawer.open && openDrawer.type === 'accept' && (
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
					loader={loader}
					goalList={myGoalList}
					open={openDrawer.open}
					okr={openDrawer.okr}
					KRType={openDrawer?.KRType || 'Standalone'}
					kr={openDrawer?.kr || {}}
					handleDeclineDrawerClose={handleDeclineDrawerClose}
				/>
			)} */}
		</Fragment>
	);
};
