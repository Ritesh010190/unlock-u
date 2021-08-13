import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { OKRButton } from '../../Common/OKRButton';
import TabsFilter from '../../Common/TabFilters';
import { CancelIcon } from '../../../config/svg/Action';
import { getUserDetails } from '../../../config/utils';
import { HOME, USER_VIEW } from '../../../config/app-url';
import { removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';

export const DirectReportCard: React.FC<any> = (props) => {
	const { directReportResult, directReportResultStatus, fetchDirectsReportsMap, userDetail, cycleId, year, t } = props;
	const [filters, setfilters] = useState<any>([]);
	const [organizations, setOrganizations] = useState<any>([]);
	const [allSelected, setAllSelected] = useState<boolean>(true);
	const [showDrawer, setShowDrawer] = useState<boolean>(false);
	const [copyOriginalData, setCopyOriginalData] = useState<any>([]);
	const [feedbackData, setFeedbackData] = useState([]);
	const [currentUser, setCurrentUser] = useState<any>(getUserDetails());
	const [attentionCount, setAttentionCount] = useState<Number>(0);

	useEffect(() => {
		if (directReportResult && directReportResult.length > 1) {
			let cloneReports = JSON.parse(JSON.stringify(directReportResult));
			// removed first item as it is not required for this page
			let removeFirstItem = cloneReports.slice(1, cloneReports.length);
			let sortData = removeFirstItem.sort(
				(a: any, b: any) => a.progress - b.progress || a.firstName.localeCompare(b.firstName)
			);
			let getAttentionData = sortData.filter((item: any) => item.progress === 1 || item.progress === 2);
			setAttentionCount(getAttentionData.length);

			setCopyOriginalData(sortData);
			let flags: any = {};
			let newPlaces = sortData.filter((item: any) => {
				if (flags[item?.organizationName]) {
					return false;
				}
				flags[item?.organizationName] = true;
				return true;
			});
			setOrganizations(sortData);
			setfilters(newPlaces);
		}
	}, [directReportResult]);

	/**
	 * fetch Directs Reports one time
	 */
	useEffect(() => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${year}`;
		if (fetchDirectsReportsMap) {
			fetchDirectsReportsMap(data);
			removeLocalStorageItem('backUrl');
		}
	}, []);

	/**
	 * Method for handling filters click
	 * @param item Object
	 * @param orgId Number
	 * @param type String
	 * @returns
	 */
	const handleFilterClick = (item: any, orgId?: string, type?: string) => {
		if (type === 'all') {
			let filterdata = [...filters];
			filterdata.map((item: any) => (item.isActive = false));
			setAllSelected(true);
			setOrganizations(copyOriginalData);
			setfilters(filterdata);
			return;
		}
		let filterdata = [...filters];
		let filteredCardsData = copyOriginalData.filter((list: any) => list.organisationId === item.organisationId);
		filterdata.map((item: any) => (item.isActive = false));
		filterdata.map((orgs: any) => {
			if (orgs.organisationId === orgId) {
				orgs.isActive = true;
			}
		});

		let getAttentionData = filteredCardsData.filter((item: any) => item.progress === 1 || item.progress === 2);
		setAttentionCount(getAttentionData.length);
		// setfilters(filterdata);
		setAllSelected(false);
		setOrganizations(filteredCardsData);
		const copy = [...filters];
		const index = filters.indexOf(item);
		const selected = filters[index];
		copy.splice(index, 1);
		copy.unshift(selected);
		setfilters(copy);
	};

	const handleGiveFeedBack = () => {
		setShowDrawer(!showDrawer);
	};

	/**
	 * set attention number to user when user click on close button
	 */
	const handleAttentionMsg = () => {
		setAttentionCount(0);
	};

	const scrollListHeader = (e: any) => {
		let listobjelement = document.getElementById('direct-report-list-header');
		let listtopPos = listobjelement?.offsetTop;
		listtopPos = listtopPos ? listtopPos - 200 : 0;
		if (window.pageYOffset > listtopPos) {
			listobjelement?.classList.add('okr-listing-top-wrap');
		} else {
			listobjelement?.classList.remove('okr-listing-top-wrap');
		}
	};
	React.useEffect(() => {
		debugger;
		window.addEventListener('scroll', scrollListHeader);
	});

	return (
		<Fragment>
			{/* Filters */}
			<Box className='okr-tabpanel-actions' id='direct-report-list-header'>
				{filters && filters.length > 0 && (
					<>
						<Box className='teams-filter'>
							<TabsFilter showAll={allSelected} filters={filters} handleFilterClick={handleFilterClick} />
						</Box>

						{attentionCount > 0 && (
							<Box className='nudge-message-box'>
								<Box className='nudge-bar'>
									<Typography variant='body2'>{`${attentionCount} ${t('NudgeOrTalk')}`}</Typography>
									<OKRButton handleClick={handleAttentionMsg} className='cancel-btn' icon={<CancelIcon />} />
								</Box>
							</Box>
						)}
					</>
				)}
			</Box>

			{/* Cards listing */}
			<Box className='okr-card-main okr-directReport'>
				{organizations &&
					organizations.length > 0 &&
					organizations.map((item: any, index: any) => (
						<OKRTabPanelCard
							handleGiveFeedBack={handleGiveFeedBack}
							panelUsed={HOME}
							{...props}
							data={item}
							userDetail={userDetail}
							t={t}
						/>
					))}
			</Box>
		</Fragment>
	);
};
