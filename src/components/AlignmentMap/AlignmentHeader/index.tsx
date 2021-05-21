import React, { useState, Fragment, useEffect, useRef } from 'react';
import { Box, Button, Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import { getLocalStorageItem } from '../../../services/StorageService';
import './style.scss';
import { useTranslation } from 'react-i18next';
import { AlignmentMapTabPanel, AlignmentMapTabs } from './AlignmentMapTabs';
import { AlignmentMapSecondaryTabs } from './AlignmentMapSecondaryTabs';
import { AlignmentListing } from '../AlignmentListing';
import AlertDialog from '../../Common/Dialog';
import { getUserDetails, isCurrentCycle } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { KrAcceptAttributes } from '../../OkrAction/KrAcceptAttributes';
import { KrDeclineAttributes } from '../../OkrAction/KrDeclineAttributes';
import { clone } from 'lodash';
import { AlignmentMapTeamsSecondaryTabs } from './AlignmentMapTeamsSecondaryTabs';
import { GoalsActionItem } from '../../V2/PageHeader/GoalsActionItem';
import PersonalFeedbackMenu from '../../PersonalFeedback';
import { PersonalFeedbackAction } from '../../V2/PageHeader/PersonalFeedbackAction';
import { AddIconSvg } from '../../../config/svg/CommonSvg';

export const AlignmentHeader: React.FC<any> = (props) => {
	const { enqueueSnackbar } = useSnackbar();
	const { deleteContributor, acceptKr, isLocked, alignmentFilterData, getAlignmentList } = props;
	const { t } = useTranslation();
	const [tabValue, setTabValue] = useState<Number>(0);
	const [tabFilter, setTabFilter] = useState<string>('relaxed');
	const [openDrawer, setOpenDrawer] = useState<any>({});
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '' });
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const currentYear: any = getLocalStorageItem('year') || null;
	const year = getLocalStorageItem('currentYear') || null;
	const selectedYear = getLocalStorageItem('year') || getLocalStorageItem('currentYear');
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [tabButtonFilter, setTabButtonFilter] = useState<String>('okrView');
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
	const [feedback, setFeedback] = useState<any>({ type: 0, open: false });
	const [loader, setLoader] = useState<boolean>(false);
	const [isAcceptKRFormUpdated, setIsAcceptKRFormUpdated] = useState<boolean>(false);
	const [myGoalList, setMyGoalList] = useState<any>([]);
	const anchorRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		return () => {
			closePopup();
		};
	}, [props]);

	useEffect(() => {
		window.addEventListener('scroll', scrollListHeader);
	});

	useEffect(() => {
		console.log('-alignmentFilterData-', alignmentFilterData);
		getAlignmentData();
	}, [alignmentFilterData]);

	const getAlignmentData = () => {
		if (cycleId !== 0 && tabValue === 0 && ['relaxed', 'compact', 'ultracompact'].indexOf(tabFilter) > -1) {
			let filters = alignmentFilterData.length
				? alignmentFilterData
						.filter((item: any) => item.isChecked)
						.map((item: any) => `searchTexts=${item.code}`)
						.join('&')
				: '';
			filters = filters ? `&${filters}` : '';
			const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}${filters}`;
			getAlignmentList(data);
		}
	};

	useEffect(() => {
		if (props.listOkrSuccess === 'success') {
			if (props.listOkrResult) {
				const allListData =
					(props.listOkrResult.myGoalOkrResponses && clone(props.listOkrResult.myGoalOkrResponses)) || [];
				const allObjectiveData = clone(allListData).filter(
					(data: any) => data.goalStatusId !== Enums.GOAL_STATUS_ARCHIVE
				);
				setMyGoalList(allObjectiveData);
			}
		} else if (props.listOkrSuccess === 'error') {
			enqueueSnackbar(t('internalServerError'), {
				variant: 'error',
				autoHideDuration: 3000,
			});
		}
		return () => clearTimeout();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.listOkrSuccess, props.listOkrResult]);

	/**
	 *
	 */
	const closePopup = () => {
		setAnchorEl(null);
		setOpen(false);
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

	const handleAcceptDrawerClose = async (event: any, type: String, orphanKRData: any) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 'close') {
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
			};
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
				getAlignmentData();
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
				getAlignmentData();
			} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
				showErrorMsgWithObject(response);
			} else if (response && response.data.status === Enums.STATUS_SERVER_ERROR) {
				showApiMsgs(t('goalAddedFail'), 'error');
			}
		}
	};

	/** Start method for Add to Objective */
	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'DeclineKR') {
				setOpenDrawer({ open: false });
			} else if (modalProps.type === 'AcceptKR') {
				setOpenDrawer({ open: false });
				setIsAcceptKRFormUpdated(false);
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '' });
	};

	/* */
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

	const [showAddGoal, setShowAddGoal] = useState<Boolean>(false);
	const [showAlignGoal, setShowAlignGoal] = useState<Boolean>(false);
	const [formSubmit, setFormSubmit] = useState<Boolean>(false);
	const [goalDetail, setGoalDetail] = useState<any>({ actionType: '', goalDetail: {} });
	const showAddGoalForm = (show: Boolean) => {
		setFormSubmit(false);
		setGoalDetail({});
		setShowAlignGoal(false);
		setShowAddGoal(show);
	};

	const scrollTo = (e: any) => {
		let element = document.getElementById('myObjective');
		let topPos = element?.offsetTop;
		topPos = topPos ? topPos - 50 : 0;
		if (element) {
			setTimeout(function () {
				window.scroll({ top: topPos, left: 0, behavior: 'smooth' });
			}, 200);
		}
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
								<AlignmentMapTabs
									tabValue={tabValue}
									setTabFilter={setTabFilter}
									tabFilter={tabFilter}
									handleTabChange={handleTabChange}
									setTabButtonFilter={setTabButtonFilter}
									tabButtonFilter={tabButtonFilter}
								/>
							</Fragment>
						)}
					</Box>
					<Box className={`content-header-right`}>
						{!currentUser ? (
							<PersonalFeedbackMenu {...props} loggedInUser={!currentUser} userDetail={userDetail} />
						) : (
							<PersonalFeedbackAction {...props} loggedInUser={!currentUser} userDetail={userDetail} />
						)}
						{!isLocked && !currentUser && isCurrentCycle() && (
							<Button
								className={open ? 'add-btn active' : 'add-btn'}
								color='primary'
								ref={anchorRef}
								onClick={handleToggle}
							>
								<AddIconSvg />
							</Button>
						)}
						<GoalsActionItem
							open={open}
							anchorEl={anchorEl}
							closePopup={closePopup}
							{...props}
							setShowAlignGoal={setShowAlignGoal}
							showAddGoalForm={showAddGoalForm}
							scrollTo={scrollTo}
						/>
						{modalProps.open && (
							<AlertDialog
								module='myGoal'
								message={modalProps.message}
								handleCloseModal={handleCloseModal}
								modalOpen={modalProps.open}
							/>
						)}
					</Box>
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
						setTabButtonFilter={setTabButtonFilter}
						tabButtonFilter={tabButtonFilter}
					/>
					{
						<AlignmentListing
							{...props}
							tabValue={tabValue}
							tabFilter={tabFilter}
							handleDeleteOkr={handleDeleteOkr}
							setOpenDrawer={setOpenDrawer}
							setModalProps={setModalProps}
							getAlignmentData={getAlignmentData}
							isLocked={props.listOkrResult && props.listOkrResult.isLocked}
						/>
					}
				</AlignmentMapTabPanel>
				<AlignmentMapTabPanel value={tabValue} index={1}>
					<AlignmentMapTeamsSecondaryTabs
						{...props}
						tabValue={tabValue}
						handleTabChange={handleTabChange}
						setTabFilter={setTabFilter}
						tabFilter={tabFilter}
						setTabButtonFilter={setTabButtonFilter}
						tabButtonFilter={tabButtonFilter}
					/>
					{
						<AlignmentListing
							{...props}
							tabValue={tabValue}
							tabFilter={tabFilter}
							handleDeleteOkr={handleDeleteOkr}
							setOpenDrawer={setOpenDrawer}
							setModalProps={setModalProps}
							getAlignmentData={getAlignmentData}
							isLocked={props.listOkrResult && props.listOkrResult.isLocked}
						/>
					}
				</AlignmentMapTabPanel>
			</Box>

			{objectiveModalProps.open && (
				<AlertDialog
					module={objectiveModalProps.module ? objectiveModalProps.module : 'goals'}
					message={objectiveModalProps.message}
					handleCloseModal={handleCloseObjectiveModal}
					modalOpen={objectiveModalProps.open}
				/>
			)}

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
					loader={loader}
					goalList={myGoalList}
					open={openDrawer.open}
					okr={openDrawer.okr}
					KRType={openDrawer?.KRType || 'Standalone'}
					kr={openDrawer?.kr || {}}
					handleDeclineDrawerClose={handleDeclineDrawerClose}
				/>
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
