import React, { Fragment, useEffect, useState } from 'react';
import { Box, Chip, Collapse, List, ListItem, Typography, Link, Tooltip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import {
	AlertInfoIcon,
	CollapseAllIcon,
	CopyOkrsIcon,
	DownloadIcon,
	ExpandAllIcon,
} from '../../../config/svg/CommonSvg';
import { AddIconBlue, AddIconSvg, DeleteIcon, EditIcon, PublishedOnIcon } from '../../../config/svg/CommonSvgIcon';
//import '../../../styles/pages/admin/settings/default-okr/default-okr-listing.scss';
import '../../../styles/pages/okr-listing/okr-listing.scss';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { CalendarIcon, CloneIcon } from '../../../config/svg/CommonSvgIcon';
import { useDispatch, useSelector } from 'react-redux';
import {
	defaultOkrDelete,
	exportDefaultOkrReport,
	getAdminDefaultOkrList,
	openAdminCopyOkr,
	publishObjective,
	refreshAdminDefaultOkrList,
	RePublishObjective,
} from '../../../action/adminDefaultOkr';
import { getMonthDateYear, getOkrProgressDetails, getUserDetails } from '../../../config/utils';
import { Enums } from '../../../config/enums';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AddUserImg from '../../../images/copy-import-previous-goal.svg';
import DefaultOkrImg from '../../../images/my-goal-bg.svg';
import AlertDialog from '../../Common/Dialog';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';
import { getAdminDefaultKpiList, setShowKpiCreateOpen } from '../../../action/MyKpis';
import { ProgressBar } from './CreateDefaultKpis/ProgressBar';
import { SaveAsDraft, SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { KpiActions } from './KpiActions';
import { KpiProgressBar } from '../MyProgress/KpiProgressBar';
import { KpiProgressBarMain } from '../MyProgress/KpiProgressBarMain';
import { getLocalStorageItem } from '../../../services/StorageService';
import { updateKrProgressValue } from '../../../action/myGoal';
import { UserKpisKrList } from './UserKpisKrList';
import { clone } from 'lodash';

export const UserKpisList: React.FC<any> = (props: any) => {
	const {
		handleCloneOkr,
		setListLoading,
		listLoading,
		handleEditDefaultOkrClick,
		showApiMsg,
		setSelectedCycleDetails,
		currentCycleId,
		setCurrentCycleId,
		selectedCycleDetails,
		handleClickDefaultOkr,
		setHighlightDefaultOkr,
		highlightDefaultOkr,
		setShowLoader,
		showLoader,
		setIsCreateOpen,
		defaultOkrAPICall,
		listingData,
		krAttributeEdited,
		setKrAttributeEdited,
		allCycleDetails,
		setListingData,
		getEmployeeId,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { refreshDefaultOkr } = useSelector((state: any) => state.adminDefaultOkrReducer);
	const [dataBeforeEdit, setDataBeforeEdit] = useState<any>();

	const [alertMessage, setAlertMessage] = useState<any>('');
	const [expandedKrList, setExpandedKrList] = useState<number[]>([]);
	const [publishDisabled, setPublishDisabled] = useState(false);

	useEffect(() => {
		if (refreshDefaultOkr) {
			dispatch(refreshAdminDefaultOkrList(false));
			defaultOkrAPICall();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshDefaultOkr]);

	const handlePublishOkr = async () => {
		setPublishDisabled(true);
		const response: any = await dispatch(
			publishObjective({
				objectiveCycleId: selectedCycleDetails?.organisationCycleId,
				objectiveId: 0,
				loginUserId: 0,
			})
		);
		if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
			dispatch(refreshAdminDefaultOkrList(true));
			setPublishDisabled(false);
		} else {
		}
	};
	const handleExpandAll = () => {
		let defaultListing: any[] = [];
		listingData.forEach((okrKey: any) => {
			defaultListing.push(okrKey.goalObjectiveId);
		});
		setExpandedKrList(defaultListing);
	};
	const handleCollapseAll = () => {
		setExpandedKrList([]);
	};

	const deleteDefaultOkr = async (okrDetails: any) => {
		try {
			if (okrDetails?.goalObjectiveId) {
				setShowLoader(true);
				const isGoalObjective = true;
				const requestParams = `id=${okrDetails?.goalObjectiveId}&isGoalObjective=${isGoalObjective}`;
				const response: any = await dispatch(defaultOkrDelete(requestParams));
				if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
					defaultOkrAPICall(false);
				} else {
					const { messageList } = response?.data || {};
					const keys = messageList ? Object.keys(messageList) : null;
					const messages = keys && keys?.length ? keys.map((item) => messageList[item]) : [];
					showApiMsg('error', messages || 'Error occurred while fetching default okr details');
					setShowLoader(false);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleExpandKeyResult = (e: any, okr: any) => {
		let list = Object.assign([], expandedKrList);
		const elementIndex = list.indexOf(okr.goalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(okr.goalObjectiveId);
		}
		setExpandedKrList(list);
	};

	const handleListAction = (e: any, goal: any, keyData: any, type: any) => {
		const updatedList = listingData.map((item: any) => {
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
		setListingData(updatedList);
	};

	const updateTextValue = (e: any, data: any, type: number, keyData: any) => {
		const { value } = e.target;
		let updatedList = [];

		if (type === 3) {
			updatedList = listingData.map((item: any) => {
				if (item.goalObjectiveId === data.goalKeyId) {
					item.keyDescription = value;
				}
				return item;
			});
		} else if (type === 2) {
			updatedList = listingData.map((item: any) => {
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
			updatedList = listingData.map((item: any) => {
				if (item.goalObjectiveId === data.goalObjectiveId) {
					item.objectiveName = value;
				}
				return item;
			});
		}

		setListingData(updatedList);
	};

	const [showEditLoader, setShowEditLoader] = useState<any>({ status: '', id: 0 });
	/* const handleClickInputAway = (e: any, okr: any, type: number, kr: any, textValue: any, showAlert: boolean = true) => {
		if (
			showAlert &&
			((type === 1 && textValue !== dataBeforeEdit.objectiveName) ||
				(type === 2 && textValue !== dataBeforeEdit.keyDescription))
		) {
			setCurrentEditedObjective({ okr, kr, type, updatedDescription: textValue });
			let showSnackbar = true;
			if (e?.target?.classList?.contains('MuiButton-label') === true) {
				showSnackbar = false;
			}
			updateName(e, okr, type, kr, textValue, showSnackbar);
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
	}; */

	return (
		<>
			{!listLoading && listingData.length > 0 && (
				<Box className='okr-listing-head'>
					<Box className='okr-listing-head-left'>
						<Box className='expand-all'>
							{expandedKrList.length === listingData.length ? (
								<OKRButton
									className='expand-all-inner collapse-active'
									title={
										<Typography variant='body2' className='expand-txt'>
											{t('collapseAllLabel')}
										</Typography>
									}
									text={<RightArrowIcon />}
									handleClick={(e) => handleCollapseAll()}
								/>
							) : (
								<OKRButton
									className='expand-all-inner'
									title={
										<Typography variant='body2' className='expand-txt'>
											{t('expendAllLabel')}
										</Typography>
									}
									text={<RightArrowIcon />}
									handleClick={(e) => handleExpandAll()}
								/>
							)}
							<Typography className='sort-obj-title' variant='h2'>
								{t('keyPerformanceIndicators')}
							</Typography>
						</Box>

						{alertMessage && (
							<Box className='default-okrs-info-mssg'>
								<AlertInfoIcon />
								<Typography variant='body2'>{alertMessage}</Typography>
							</Box>
						)}
					</Box>
					<Box className='okr-listing-head-right'>
						<Tooltip title={`${t('Create KPI')}`} arrow>
							<OKRButton
								className={'add-btn'}
								color='primary'
								handleClick={() => {
									dispatch(setShowKpiCreateOpen(true));
								}}
								id='create-okr-btn'
								icon={<AddIconSvg />}
							/>
						</Tooltip>
					</Box>
				</Box>
			)}

			{listLoading ? (
				<Box className='loading-center'>
					<Typography>{t('loading')}</Typography>
				</Box>
			) : listingData.length === 0 ? (
				selectedCycleDetails?.cycleStatus !== 1 ? (
					<Box className='no-records-area no-kpis-area'>
						<Box className='no-record-message'>
							<Typography variant='h2' component='h2'>
								{t('createKpis')}
							</Typography>
							<Box className='get-started-card'>
								<AnimatedIcon
									className='add-user-img'
									width='157'
									type='image/svg+xml'
									alt='No user'
									imagePath={AddUserImg}
								/>

								<Box>
									<Box className='get-started-card-content'>
										<Typography>{t('createDefaultKpisCard')}</Typography>
									</Box>
									<Box className='get-started-card-link'>
										<Link
											onClick={() => {
												dispatch(setShowKpiCreateOpen(true));
											}}
										>
											<AddIconBlue />
											{t('letsCreatetxt')}
										</Link>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				) : (
					<Box className='no-records-area'>
						<Box className='no-record-message'>
							<Typography variant='h2' component='h2'>
								{t('createKpis')}
							</Typography>
							<Box className='get-started-card'>
								<AnimatedIcon
									className='add-user-img'
									width='157'
									type='image/svg+xml'
									alt='No user'
									imagePath={AddUserImg}
								/>

								<Box>
									<Box className='get-started-card-content'>
										<Typography>{t('createDefaultKpisCard')}</Typography>
									</Box>
									<Box className='get-started-card-link'>
										<Link
											onClick={() => {
												dispatch(setShowKpiCreateOpen(true));
											}}
										>
											<AddIconBlue />
											{t('letsCreatetxt')}
										</Link>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				)
			) : (
				<Box className='my-obj-listing my-kpi-listing'>
					{listingData.map((objData: any) => (
						<UserKpisKrList
							showApiMsg={showApiMsg}
							selectedCycleDetails={selectedCycleDetails}
							highlightDefaultOkr={highlightDefaultOkr}
							setShowLoader={setShowLoader}
							showLoader={showLoader}
							defaultOkrAPICall={defaultOkrAPICall}
							listingData={listingData}
							setListingData={setListingData}
							objData={objData}
							handleExpandKeyResult={handleExpandKeyResult}
							expandedKrList={expandedKrList}
							handleListAction={handleListAction}
							setExpandedKrList={setExpandedKrList}
							getEmployeeId={getEmployeeId}
						/>
					))}
				</Box>
			)}
		</>
	);
};
