import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { DirectReportCardDetails } from './DirectReportCardDetails';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { OKRButton } from '../../Common/OKRButton';
import TabsFilter from '../../Common/TabFilters';
import { useSnackbar } from 'notistack';
import { CancelIcon } from '../../../config/svg/Action';
import PersonalFeedbackMenu from '../../PersonalFeedback';
import PersonalFeedbackDrawer from '../../PersonalFeedback/PersonalFeedbackDrawer';
import { getUserDetails } from '../../../config/utils';

export const DirectReportCard: React.FC<any> = (props) => {
	const { directReportResult, directReportResultStatus, fetchDirectsReportsMap, userDetail, cycleId, year, t } = props;
	const [filters, setfilters] = useState<any>([]);
	const [organizations, setOrganizations] = useState<any>([]);
	const [allSelected, setAllSelected] = useState<boolean>(true);
	const [showDrawer, setShowDrawer] = useState<boolean>(false);
	const [copyOriginalData, setCopyOriginalData] = useState<any>([]);
	const [feedbackData, setFeedbackData] = useState([]);
	const [currentUser, setCurrentUser] = useState<any>(getUserDetails());

	useEffect(() => {
		if (directReportResult && directReportResult.length) {
			let cloneReports = JSON.parse(JSON.stringify(directReportResult));
			// removed first item as it is not required for this page
			let removeFirstItem = cloneReports.slice(1, cloneReports.length);
			setCopyOriginalData(removeFirstItem);
			let flags: any = {};
			let newPlaces = removeFirstItem.filter((item: any) => {
				if (flags[item?.organizationName]) {
					return false;
				}
				flags[item?.organizationName] = true;
				return true;
			});
			setOrganizations(removeFirstItem);
			setfilters(newPlaces);
		}
	}, [directReportResult]);

	useEffect(() => {
		const data = `empId=${userDetail && userDetail.employeeId}&cycle=${cycleId}&year=${year}`;
		fetchDirectsReportsMap(data);
	}, []);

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

		setfilters(filterdata);
		setAllSelected(false);
		setOrganizations(filteredCardsData);
	};

	// const handleAll = () => {
	// 	let filterdata = [...filters];
	// 	filterdata.map((item: any) => (item.isActive = false));
	// 	setOrganizations(copyOriginalData);
	// 	setfilters(filterdata);

	// };

	const handleGiveFeedBack = () => {
		setShowDrawer(!showDrawer);
	};

	return (
		<Fragment>
			{/* Filters */}
			<Box className='okr-tabpanel-actions'>
				{filters && filters.length > 0 && (
					<>
						<Box className='teams-filter'>
							<TabsFilter
								showAll={allSelected}
								// handleAll={handleAll}
								filters={filters}
								handleFilterClick={handleFilterClick}
							/>
						</Box>
						<Box className='nudge-message-box'>
							<Box className='nudge-bar'>
								<Typography variant='body2'>
									{`No progress in last 7 days. Take the next few mins to update progress.`}
								</Typography>
								<OKRButton className='cancel-btn' icon={<CancelIcon />} />
							</Box>

							{/* <Box className='nudge-bar'>
						<Typography variant='body2'>
						{`0 items need your attention. Take the next few mins to update progress.`}
						</Typography>
						<OKRButton className='cancel-btn' icon={<CancelIcon />} />
					</Box> */}
						</Box>
					</>
				)}
			</Box>

			{/* Cards listing */}
			<Box className='okr-card-main'>
				{organizations &&
					organizations.length > 0 &&
					organizations.map((item: any, index: any) => (
						<OKRTabPanelCard
							handleGiveFeedBack={handleGiveFeedBack}
							// handleAll={handleAll}
							{...props}
							data={item}
							userDetail={userDetail}
							t={t}
						/>
					))}
			</Box>

			{showDrawer && (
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
			)}
		</Fragment>
	);
};
