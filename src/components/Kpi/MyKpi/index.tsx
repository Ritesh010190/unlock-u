import React, { useEffect, useState } from 'react';
import { Box, Button, Tooltip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import AlertDialog from '../../Common/Dialog';
import { useDispatch, useSelector } from 'react-redux';
import { useSnackbar } from 'notistack';
import {
	createDefaultOkrCall,
	defaultOkrDelete,
	editDefaultOkrCall,
	getDefaultOkrCycleDetails,
} from '../../../action/adminDefaultOkr';
import { MainDrawer } from '../../Admin/CommonComponent/MainDrawer';
import { DialogComponent } from '../../Admin/CommonComponent/DialogComponent';
import { getLocalStorageItem } from '../../../services/StorageService';
import { UserKpisList } from './UserKpisList';
import { CreateKpi } from './CreateDefaultKpis';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { KpiListHead } from '../KpiListing/KpiListHead';
import { getCycleDefaultSelection, getUserDetails } from '../../../config/utils';
import { getAdminDefaultKpiList, setKpiListReload, setShowKpiCreateOpen } from '../../../action/MyKpis';
import { Enums } from '../../../config/enums';

export const MyKpis: React.FC<any> = (props: any) => {
	const { handleEditOrgKpisClick, showApiMsg } = props;
	const [showLoader, setShowLoader] = useState(false);
	const [openCloneDialog, setOpenCloneDialog] = useState<any>({
		open: false,
		openId: 0,
	});

	const { t } = useTranslation();
	const [isCreateOpen, setIsCreateOpen] = useState<any>(false);
	const handleCloneOkr = (e: any, goalObjectiveId: number) => {
		setOpenCloneDialog({
			...openCloneDialog,
			open: !openCloneDialog.open,
			openId: goalObjectiveId,
		});
	};
	const handleCloneSubmit = async (e: React.ChangeEvent<HTMLInputElement>, cloneObj: any) => {};
	const { cycleDetailsForDefaultOkr } = useSelector((state: any) => state.adminDefaultOkrReducer);
	const { reloadKpiList, showKpiCreateOpen } = useSelector((state: any) => state.kpiReducer);
	const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const dispatch = useDispatch();
	const [listLoading, setListLoading] = useState(false);
	const [listingData, setListingData] = useState<any>([]);
	const [kpiProgressCardData, setKpiProgressCardData] = useState<any>({});
	const [highlightDefaultOkr, setHighlightDefaultOkr] = useState<string>('');
	const userDetail: any = getUserDetails();
	const getPerformanceReviewList = async (requestPayload: any) => {
		const response: any = await dispatch(getAdminDefaultKpiList(requestPayload));
		if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
			setListingData(response.data.entity.myGoalKpiResponse);
			setKpiProgressCardData(response.data.entity.kpiProgressCard);
			let hasRepublish = 0;
			let hasPublish = 0;
			response.data.entity.myGoalKpiResponse.forEach((okrAssignType: any) => {
				if (okrAssignType.status === 4) {
					hasRepublish = 4;
				} else if (okrAssignType.status === 3) {
					hasPublish = 3;
				}
			});
			//setReublishButton(hasRepublish);
			//setPublishButton(hasPublish);
			//setAlertMessage(response.data.entity.unpublishedMessage);
			setTimeout(() => {
				//setHighlightDefaultOkr(0);
			}, 5000);
			if (highlightDefaultOkr) {
				scrollTo(`default_okr_list_item_index_${highlightDefaultOkr}`);
			}
		} else {
			const { messageList } = response?.data || {};
			const keys = messageList ? Object.keys(messageList) : null;
			const messages = keys && keys?.length ? keys.map((item) => messageList[item]) : [];
			showApiMsg('error', messages || 'Error occurred while fetching default okr details');
		}
		setListLoading(false);
	};

	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			let topPos = element?.offsetTop;
			topPos = topPos ? topPos - 100 : 0;
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				window.scroll({ top: topPos, behavior: 'smooth' });
			}
		}, 800);
	};
	const defaultOkrAPICall = (showLoading = true) => {
		if (selectedCycleDetails) {
			showLoading && setListLoading(true);
			getPerformanceReviewList(`&cycle=${selectedCycleDetails?.organisationCycleId}&empId=${userDetail.employeeId}`);
		}
	};

	useEffect(() => {
		setIsCreateOpen(showKpiCreateOpen);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [showKpiCreateOpen]);
	useEffect(() => {
		if (reloadKpiList === true) {
			defaultOkrAPICall();
			dispatch(setKpiListReload(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [reloadKpiList]);
	useEffect(() => {
		dispatch(getDefaultOkrCycleDetails());
		defaultOkrAPICall();
		dispatch(setShowKpiCreateOpen(false));
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	useEffect(() => {
		if (
			cycleDetailsForDefaultOkr &&
			cycleDetailsForDefaultOkr.cycleDetails &&
			cycleDetailsForDefaultOkr.cycleDetails.length
		) {
			let currentQuarterDetails: any = getCycleDefaultSelection(cycleDetailsForDefaultOkr.cycleDetails, cycleId);
			if (currentQuarterDetails) {
				setSelectedCycleDetails({ ...currentQuarterDetails });
				setCurrentCycleId(currentQuarterDetails?.organisationCycleId || currentCycleId);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [cycleDetailsForDefaultOkr]);
	return (
		<>
			{isCreateOpen && <CreateKpi {...props} setIsCreateOpen={setIsCreateOpen} />}
			<UserKpisList
				{...props}
				setIsCreateOpen={setIsCreateOpen}
				showLoader={showLoader}
				setShowLoader={setShowLoader}
				selectedCycleDetails={selectedCycleDetails}
				setSelectedCycleDetails={setSelectedCycleDetails}
				listingData={listingData}
				defaultOkrAPICall={defaultOkrAPICall}
				currentCycleId={currentCycleId}
				setCurrentCycleId={setCurrentCycleId}
				handleEditOrgKpisClick={handleEditOrgKpisClick}
				allCycleDetails={cycleDetailsForDefaultOkr}
				setListingData={setListingData}
			/>
		</>
	);
};
