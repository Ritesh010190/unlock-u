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
		fetchDirectsReportsMap(data);
		removeLocalStorageItem('backUrl');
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
		setfilters(filterdata);
		setAllSelected(false);
		setOrganizations(filteredCardsData);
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

	/**
	 * Method to redirect user to people view when click on card
	 * @param e eventObject
	 * @param employeeObj Object
	 */
	const handleCardClick = async (e: any, employeeObj: any) => {
		e.stopPropagation();
		e.preventDefault();
		props.resetOkr();
		const dataObj = 'empId=' + employeeObj.employeeId;
		const resp = await props.getUserById(dataObj);
		if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
			if (resp.data.entity) {
				setLocalStorageItem('currentUser', JSON.stringify(resp.data.entity));
				setCurrentUser(resp.data.entity);
			}
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: HOME,
					tabToOpen: 'directReport',
				})
			);
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};

	return (
		<Fragment>
			{/* Filters */}
			<Box className='okr-tabpanel-actions'>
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
							key={index}
							handleGiveFeedBack={handleGiveFeedBack}
							panelUsed={HOME}
							isFromOkr={true}
							{...props}
							data={item}
							userDetail={userDetail}
							t={t}
							handleCardClick={handleCardClick}
						/>
					))}
			</Box>

			{/* {showDrawer && (
				<PersonalFeedbackDrawer
					{...props}
					type={'givePersonalFeedback'}
					openDrawer={handleGiveFeedBack}
					setDrawer={{
						viewPersonalFeedback: false,
						askPersonalFeedback: false,
						givePersonalFeedback: true,
						requestOneOnOne: false,
					}}
					loggedInUser={currentUser}
					open={true}
					feedbackData={props.feedbackData}
					showPersonalFeedback={'give'}
					setFeedbackData={setFeedbackData}
				/>
			)} */}
		</Fragment>
	);
};
