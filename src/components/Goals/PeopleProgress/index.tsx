import React, { Fragment, useEffect, useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, ListItemText, Typography } from '@material-ui/core';
import { removeLocalStorageItem } from '../../../services/StorageService';
import { Enums } from '../../../config/enums';
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { HOME } from '../../../config/app-url';
import { UserSnapshot } from '../../Common/UserSnapshot';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import noRecordFound from '../../../images/search-placeholder.svg';
import '../../../styles/pages/people-progress/people-progress.scss';
import { PeopleProgressCard } from './PeopleProgressCard';
import { useDispatch, useSelector } from 'react-redux';
import { getDrApiDetails } from '../../../action/myGoal';
import { TaskSorting } from '../../GlobalTask/TaskList/TaskSorting';
import { TaskSearch } from '../../GlobalTask/TaskList/TaskSearch';
import { ProgressSorting } from './ProgressSorting';

export const PeopleProgress: React.FC<any> = (props) => {
	const {
		directReportResult,
		fetchDirectsReportsMap,
		userDetail,
		cycleId,
		year,
		t,
		alignmentFilterData,
		directReportFilter,
		directReportStateChange,
	} = props;
	const [filters, setfilters] = useState<any>([]);
	const [drUserData, setDrUserData] = useState<any>([]);
	const [filterData, setFilterData] = useState<any>({ pageIndex: 1, pageSize: 5, totalPages: 1 });
	const [pageIndex, setPageIndex] = useState(1);
	const [searchText, setSearchText] = useState<string>('');

	const [organizations, setOrganizations] = useState<any>([]);
	const [allSelected, setAllSelected] = useState<boolean>(true);
	const [showDrawer, setShowDrawer] = useState<boolean>(false);
	const [copyOriginalData, setCopyOriginalData] = useState<any>([]);
	const [attentionCount, setAttentionCount] = useState<number>(0);
	const [isFilterApplied, setIsFilterApplied] = useState<boolean>(false);
	const [currentFilter, setCurrentFilter] = useState<any>({});
	const [openSnapshot, setOpenSnapshot] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(null);
	const [open, setOpen] = React.useState<Boolean>(false);
	const [selectedOption, setSelectedOption] = useState(0);
	const peopleProgressType: any = { 0: t('myDirectReports'), 1: t('otherTeams') };
	const dispatch = useDispatch();
	const [directReportResultStatus, setDirectReportResultStatus] = React.useState<Boolean>(false);
	const [searchValue, setSearchValue] = useState('');
	const [searchTextArray, setSearchTextArray] = useState<boolean>(false);
	
	const staticFilterObj = {
		sortingText: '',
		order: '',
	};
	const [filterDetails, setFilterDetails] = useState<any>(staticFilterObj);
	useEffect(() => {
		getDrDetails();
	}, []);
	useEffect(() => {
		getDrDetails();
	}, [searchText, pageIndex, filterDetails]);

	const getDrDetails = async () => {
		try {
			//setLoader(true);
			let requestParam: any = {
				cycleId: cycleId,
				employeeId: userDetail.employeeId,
				pageIndex: pageIndex,
				pageSize: filterData.pageSize,
				sortingText: filterDetails.sortingText,
				order: filterDetails.order,
				finder: searchText ? [searchText] : [],
				teamToFilter: [],
			};
			const response: any = await dispatch(getDrApiDetails(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setDirectReportResultStatus(true);
				if (pageIndex !== 1) {
					let currentRecords = [...drUserData, ...response?.data.entity.teamAndDrEmployees];
					console.log(currentRecords);
					setDrUserData(currentRecords);
				} else {
					setDrUserData(response?.data.entity.teamAndDrEmployees);
				}
				setFilterData({
					pageIndex: response?.data.entity.pageIndex,
					pageSize: response?.data.entity.pageSize,
					totalPages: response?.data.entity.totalPages,
					totalRecords: response?.data.entity.totalRecords,
				});
				//setLoader(false);
			} else {
				setDirectReportResultStatus(false);
				//setLoader(false);
			}
		} catch (error) {}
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

	const handleOnClickPerformanceSnapshot = (e: any, data: any) => {
		setSelectedUser(data);
		setOpenSnapshot(true);
	};
	const handleDrawerClose = (e: any, type: any) => {
		setOpenSnapshot(false);
		setSelectedUser(null);
	};
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	const handleOptionClick = (option: any) => {
		setSelectedOption(option);
		setOpen(false);
	};
	const handleSearchText = (searchString = '') => {
		setPageIndex(1);
		setSearchText(searchString);
	};
	const loadMore = () => {
		setPageIndex(pageIndex + 1);
	};
	const handleSortingFilterClick = (sortingText: string, order: string) => {
		setFilterDetails({
			sortingText: sortingText,
			order: order,
		});
	};
	return (
		<Fragment>
			{/* Filters */}
			<Box className='okr-tabpanel-actions'>
				<>
					<Box className={`people-progress-type ${open ? 'active' : ''} `}>
						{/* <TabsFilter showAll={allSelected} filters={filters} handleFilterClick={handleFilterClick} /> */}
						<OKRButton
							className={'dropdown-button placeholder-button'}
							icon={<BottomArrowIcon />}
							handleClick={handleClick}
							text={<span className='dropdown-btn-txt'>{peopleProgressType[selectedOption]}</span>}
						/>
						{open && (
							<ClickAwayListener onClickAway={handleClickAway}>
								<Box className='people-progress-dropdown-list'>
									<Box className='people-progress-dropdown-list-inner'>
										<List component='div' disablePadding>
											<ListItem
												component='div'
												onClick={(e) => {
													handleClickAway();
													handleOptionClick(0);
												}}
												className={`${selectedOption === 0 ? 'active' : ''} `}
											>
												<ListItemText>{peopleProgressType[Enums.ZERO]}</ListItemText>
											</ListItem>
											<ListItem
												component='div'
												onClick={(e) => {
													handleClickAway();
													handleOptionClick(1);
												}}
												className={`${selectedOption === 1 ? 'active' : ''} `}
											>
												<ListItemText>{peopleProgressType[Enums.ONE]}</ListItemText>
											</ListItem>
										</List>
									</Box>
								</Box>
							</ClickAwayListener>
						)}
					</Box>

					{attentionCount > 0 && (
						<Box className='nudge-message-box'>
							<Box className='nudge-bar'>
								<AlertInfoIcon />
								<Typography variant='body2'>{`${attentionCount} ${t('NudgeOrTalk')}`}</Typography>
								{/* <OKRButton handleClick={handleAttentionMsg} className='cancel-btn' icon={<CancelIcon />} /> */}
							</Box>
						</Box>
					)}
				</>
				<Box className='task-list-head'>
					<Box className='task-list-head-left'></Box>
					<Box className='task-list-head-right'>
						{' '}
						<ProgressSorting filterDetails={filterDetails} handleSortingFilterClick={handleSortingFilterClick} />
						<TaskSearch
							searchTextArray={searchTextArray}
							setSearchTextArray={setSearchTextArray}
							handleSearchText={handleSearchText}
						/>
					</Box>
				</Box>
			</Box>

			{/* Cards listing */}
			{directReportResultStatus &&
				(drUserData && drUserData.length > 0 ? (
					<Box className='okr-card-main okr-directReport'>
						{drUserData.map((item: any, index: any) => (
							<>
								<PeopleProgressCard
									handleGiveFeedBack={handleGiveFeedBack}
									panelUsed={HOME}
									{...props}
									data={item}
									userDetail={userDetail}
									t={t}
									cardId={`card-${index}`}
									handleOnClickPerformanceSnapshot={(e: any) => handleOnClickPerformanceSnapshot(e, item)}
								/>
								{/* <OKRTabPanelCard
							 	handleGiveFeedBack={handleGiveFeedBack}
							 	panelUsed={HOME}
							 	{...props}
							 	data={item}
							 	userDetail={userDetail}
							 	t={t}
							 	cardId={`card-${index}`}
							 	handleOnClickPerformanceSnapshot={(e: any) => handleOnClickPerformanceSnapshot(e, item)}
							 /> */}
							</>
						))}
					</Box>
				) : (
					<Box display='flex' justifyContent='center'>
						<Box className='no-record-message' textAlign='center'>
							<Typography variant='h2' component='h2'>
								{t('NoRecord')}
							</Typography>
							{/* <Typography variant='h3'>{t('allDone')}</Typography> */}
							{/* <Typography>{t('noOkr')}</Typography> */}
							<img width='440' alt={t('globalSearchNoRecord')} src={noRecordFound} />
						</Box>
					</Box>
				))}

			{filterData?.totalPages !== filterData.pageIndex && (
				<Box className='alignCenter' display={'flex'} justifyContent={'center'}>
					<OKRButton id='load-more' className='btn-link' handleClick={loadMore} text={'Load More...'}></OKRButton>
				</Box>
			)}
			{openSnapshot ? (
				<UserSnapshot openSnapshot={openSnapshot} selectedUser={selectedUser} handleDrawerClose={handleDrawerClose} />
			) : (
				<></>
			)}
		</Fragment>
	);
};
