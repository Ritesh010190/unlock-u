import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Chip, List, ListItem, Typography, TablePagination } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, EditIcon, FormIcon } from '../../../../config/svg/CommonSvg';
import { BottomArrowIcon, CloneIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/perfomanceReviewListing.scss';
import { getPerformanceCycleList } from '../../../../action/adminSettings';
import { Enums } from '../../../../config/enums';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import UserImage from '../../../../images/my-user-bg.svg';
import LinearLoader from '../../../Common/Loader';
import { getFullName, getMonthDateYear } from '../../../../config/utils';
import { MainDrawer } from '../../CommonComponent/MainDrawer';
import { AddPerformanceReview } from './AddPerformanceReview';
import { AssessmentFormsDrawer } from './AssessmentFormsDrawer';

export const PerformanceReview: React.FC<any> = (props: any) => {
	console.log('PerformanceReview ===> ', props);
	const {
		openAssessmentForm,
		setOpenAssessmentForm,
		settingDropdownSelected,
		setSettingDropdownSelected,
		setAssessmentTabSelected,
		assessmentTabSelected,
	} = props;

	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [totalUser, setTotalUser] = useState(0);
	const [loader, setLoader] = useState<any>(false);
	const [pageIndex, setPageIndex] = useState<any>(0);
	// const [showLoadMore, setShowLoadMore] = useState<boolean>(false);
	const [performanceReviewList, setPerformanceReviewList] = useState<any>(null);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [sortOrder, setSortOrder] = useState<string>('asc');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	const [ratingFormLoader, setRatingFormLoader] = useState<any>(false);

	useEffect(() => {
		setLoader(true);
		setPageIndex(1);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const getPerformanceReviewList = async (requestPayload: any) => {
		// reset - this will be true at time of load more
		try {
			const response: any = await dispatch(getPerformanceCycleList(requestPayload));
			if (response) {
				!performanceReviewList && setPerformanceReviewList({ records: [], paggingInfo: {} });
				if (response && response.data && response.data.status === 200) {
					const { entity } = response.data;
					const { records } = entity;
					const updatedData = { records: records };
					setPerformanceReviewList(updatedData);
					setTotalUser(entity && entity.totalRecords);
					setLoader(false);
					// if (totalPages > 1 && totalPages > pageIndex) {
					// 	setShowLoadMore(true);
					// } else {
					// 	setShowLoadMore(false);
					// }
				} else {
					setLoader(false);
				}
			}
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};

	const sortUserList = (e: any, column: any) => {
		let newSortOrder = 'desc';
		// if (team) {
		// 	newSortOrder = team;
		// 	setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
		// } else {
		if (column === sortingColumn) {
			setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
			newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
		} else {
			setSortOrder('desc');
		}
		// }

		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: column,
			order: newSortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
		setSortingColumn(column);
	};

	const handleChangePage = (event: any, newPage: number) => {
		newPage = newPage + 1;
		setPageIndex(newPage);
		getPerformanceReviewList({
			pageIndex: newPage,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pageSize,
		});
	};

	const handleChangeRowsPerPage = async (event: any) => {
		const pSize = event.target.value;
		setPageSize(pSize);
		setPageIndex(1);
		getPerformanceReviewList({
			pageIndex: 1,
			sortingText: sortingColumn,
			order: sortOrder,
			finder: searchTextArray,
			pageSize: pSize,
		});
	};
	const handleManageReviewForm = (event: any) => {
		setAssessmentTabSelected(0);
		setOpenAssessmentForm(true);
	};
	const handleDrawerClose = (event: any, type: string) => {
		setOpenAssessmentForm(false);
	};
	console.log('PerformanceReview ===> ', performanceReviewList, sortOrder, sortingColumn);

	return (
		<>
			{!settingDropdownSelected ? (
				<Box className='settings-page-area'>
					<Box className='admin-tabpanel-inner'>
						<Box className='admin-tabpanel-head'>
							<Box className='admin-tabpanel-head-left'>
								<Box className='setting-header-actions'>
									<OKRButton className='settings-grey-btn' text={t('organizationOkrsLevel')} />
									<OKRButton className='settings-grey-btn' text={t('performReviewLevel')} />
									<OKRButton
										handleClick={handleManageReviewForm}
										className='btn-link'
										text={t('manageRatingFormsLevel')}
										icon={<FormIcon />}
									/>
								</Box>
							</Box>
							<Box className='admin-tabpanel-head-right'>
								<Box className='user-list-pagination'>
									{totalUser ? (
										<TablePagination
											component='div'
											className='user-list-pagination'
											count={totalUser}
											page={pageIndex > 1 ? pageIndex - 1 : 0}
											onChangePage={handleChangePage}
											onPageChange={handleChangePage}
											rowsPerPage={pageSize}
											onChangeRowsPerPage={handleChangeRowsPerPage}
											SelectProps={{
												MenuProps: {
													PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
												},
											}}
										/>
									) : (
										<></>
									)}
								</Box>
								<Box className='user-search'></Box>
							</Box>
						</Box>
						{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
							<Box className='okr-list-panel-head'>
								<List component='ul'>
									<ListItem className='perform-col1'>
										<Typography
											onClick={(e) => sortUserList(e, 'name')}
											variant='body2'
											className={sortingColumn === 'name' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'performance-review-name'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('performanceReviewName')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col2'>
										<Typography
											onClick={(e) => sortUserList(e, 'status')}
											variant='body2'
											className={sortingColumn === 'status' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'status'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col3'>
										<Typography
											onClick={(e) => sortUserList(e, 'startDate')}
											variant='body2'
											className={sortingColumn === 'startDate' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'duration'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col4'>
										<Typography
											onClick={(e) => sortUserList(e, 'assessesCount')}
											variant='body2'
											className={sortingColumn === 'assessesCount' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'assesses'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col5'>
										<Typography variant='body2' className='sort-title' id={'published-on'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('publishedLevel')}</span>
												{/* <BottomArrowIcon /> */}
											</span>
										</Typography>
									</ListItem>
									<ListItem className='perform-col6'>
										<Typography variant='body2' className='sort-title' id={'created-on'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('createdLevel')}</span>
												{/* <BottomArrowIcon /> */}
											</span>
										</Typography>
									</ListItem>
								</List>
							</Box>
						) : (
							<></>
						)}
						{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length > 0 ? (
							<Box className='performance-listing-area'>
								{performanceReviewList.records.map((record: any, index: number) => (
									<Box className='performance-listing-content' key={`performance_cycle_${index + 1}`}>
										<List component='ul'>
											<ListItem className='perform-col1'>
												<Box className='perform-review-name'>
													<Typography>{record?.name || ''}</Typography>
												</Box>
												<Box className='perform-review-actions'>
													<OKRButton icon={<CloneIcon />} title={t('clone')} />
													<OKRButton icon={<EditIcon />} title={t('editLabel')} />
													<OKRButton icon={<DeleteIcon />} title={t('delete')} />
												</Box>
											</ListItem>
											<ListItem className='perform-col2'>
												{record?.status === Enums.TWO ? (
													<Box className='performance-review-status'>
														<span className='status'></span>
														<Chip label={t('publishedLevel')} />
													</Box>
												) : record?.status === Enums.THREE ? (
													<Box className='performance-review-status'>
														<span className='status published'></span>
														<Chip label={t('publishedLevel')} />
													</Box>
												) : (
													<Box className='performance-review-status'>
														<span className='status no-status'></span>
														<Chip className='draft-chip' label={t('draftLevel')} />
													</Box>
												)}
											</ListItem>
											<ListItem className='perform-col3'>
												<Typography>{`${getMonthDateYear(record?.startDate)} - ${getMonthDateYear(
													record?.endDate
												)}`}</Typography>
											</ListItem>
											<ListItem className='perform-col4'>
												<Typography>{record?.assessesCount || 0}</Typography>
											</ListItem>
											<ListItem className='perform-col5'>
												<Box className='published'>
													<Typography variant='h4'>{getMonthDateYear(record?.launchedOn)}</Typography>
													<Typography variant='body2'>{getFullName(record?.launchedByDetails)}</Typography>
												</Box>
											</ListItem>
											<ListItem className='perform-col6'>
												<Box className='created'>
													<Typography variant='h4'>{getMonthDateYear(record?.updatedOn)}</Typography>
													<Typography variant='body2'>{getFullName(record?.updatedByDetails)}</Typography>
												</Box>
											</ListItem>
										</List>
									</Box>
								))}
								{/* CREATED RECORD SAMPLE */}
								{/* <Box className='performance-listing-content'>
									<List component='ul'>
										<ListItem className='perform-col1'>
											<Box className='perform-review-name'>
												<Typography>Simple one-on-one progress review</Typography>
											</Box>
											<Box className='perform-review-actions'>
												<OKRButton icon={<CloneIcon />} title={t('clone')} />
												<OKRButton icon={<EditIcon />} title={t('editLabel')} />
												<OKRButton icon={<DeleteIcon />} title={t('delete')} />
											</Box>
										</ListItem>
										<ListItem className='perform-col2'>
											<Box className='performance-review-status'>
												<span className='status published'></span>
												<Chip label={t('publishedLevel')} />
											</Box>
										</ListItem>
										<ListItem className='perform-col3'>
											<Typography>Apr 1, 2022 - Jun 31, 2022</Typography>
										</ListItem>
										<ListItem className='perform-col4'>
											<Typography>500</Typography>
										</ListItem>
										<ListItem className='perform-col5'>
											<Box className='published'>
												<Typography variant='h4'>April 1, 2022</Typography>
												<Typography variant='body2'>Ronald Richards</Typography>
											</Box>
										</ListItem>
										<ListItem className='perform-col6'>
											<Box className='created'>
												<Typography variant='h4'>April 1, 2022</Typography>
												<Typography variant='body2'>Jerome Bell</Typography>
											</Box>
										</ListItem>
									</List>
								</Box> */}
								{/* DRAFT RECORD SAMPLE */}
								{/* <Box className='performance-listing-content'>
									<List component='ul'>
										<ListItem className='perform-col1'>
											<Box className='perform-review-name'>
												<Typography>Separate Performance and Salary Discussions</Typography>
											</Box>
											<Box className='perform-review-actions'>
												<OKRButton icon={<CloneIcon />} title={t('clone')} />
												<OKRButton icon={<EditIcon />} title={t('editLabel')} />
												<OKRButton icon={<DeleteIcon />} title={t('delete')} />
											</Box>
										</ListItem>
										<ListItem className='perform-col2'>
											<Box className='performance-review-status'>
												<span className='status no-status'></span>
												<Chip className='draft-chip' label={t('draftLevel')} />
											</Box>
										</ListItem>
										<ListItem className='perform-col3'>
											<Typography>Apr 1, 2020 - Jun 31, 2020</Typography>
										</ListItem>
										<ListItem className='perform-col4'>
											<Typography></Typography>
										</ListItem>
										<ListItem className='perform-col5'>
											<Box className='published'></Box>
										</ListItem>
										<ListItem className='perform-col6'>
											<Box className='created'>
												<Typography variant='h4'>April 1, 2022</Typography>
												<Typography variant='body2'>Savannah Nguyen</Typography>
											</Box>
										</ListItem>
									</List>
								</Box> */}
							</Box>
						) : performanceReviewList ? (
							<Box className='search-not-found'>
								<AnimatedIcon className='' width='369' type='image/svg+xml' alt='UserImage' imagePath={UserImage} />
								<Typography variant='h2'>{'No performance review found'}</Typography>
							</Box>
						) : (
							<></>
						)}
					</Box>
				</Box>
			) : (
				<AddPerformanceReview
					{...props}
					type={'Add'}
					settingDropdownSelected={settingDropdownSelected}
					setSettingDropdownSelected={setSettingDropdownSelected}
				/>
			)}
			{openAssessmentForm && (
				<MainDrawer
					open={openAssessmentForm}
					transitionDuration={{ enter: 500, exit: 1000 }}
					headerTitle={t('assessmentFormsLevel')}
					loader={ratingFormLoader}
					children={
						<Box className='drawer-inner-content'>
							<AssessmentFormsDrawer
								{...props}
								setLoader={setRatingFormLoader}
								setAssessmentTabSelected={setAssessmentTabSelected}
								assessmentTabSelected={assessmentTabSelected}
							/>
						</Box>
					}
					saveButtonText={t('publishLabel')}
					rightCloseBtn={false}
					isSaveDraft={true}
					drawerClassName={'main-drawer-panel '}
					handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
					handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
					handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
				/>
			)}
		</>
	);
};
