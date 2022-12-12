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

export const PerformanceReview: React.FC<any> = (props: any) => {
	console.log('PerformanceReview ===> ', props);
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [totalUser, setTotalUser] = useState(0);
	const [loader, setLoader] = useState<any>(false);
	const [pageIndex, setPageIndex] = useState<any>(0);
	// const [showLoadMore, setShowLoadMore] = useState<boolean>(false);
	const [performanceReviewList, setPerformanceReviewList] = useState<any>(null);
	const [pageSize, setPageSize] = useState<any>(Enums.TEN);
	const [sortOrder, setSortOrder] = useState<string>('ASC');
	const [sortingColumn, setSortingColumn] = useState<string>('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');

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
					const { entity, entityList, paggingInfo } = response.data;
					const updatedData = { records: entityList, paggingInfo: paggingInfo };
					setPerformanceReviewList(updatedData);
					setTotalUser(paggingInfo && paggingInfo.totalRecords);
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

	// onClick={(e) => sortUserList(e, 'firstName')}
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
			pageSize: pageSize,
		});
	};

	console.log('PerformanceReview ===> ', performanceReviewList);

	return (
		<Box className='settings-page-area'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='admin-tabpanel-head-left'>
						<Box className='setting-header-actions'>
							<OKRButton className='settings-grey-btn' text={t('organizationOkrsLevel')} />
							<OKRButton className='settings-grey-btn' text={t('performReviewLevel')} />
							<OKRButton className='btn-link' text={t('manageRatingFormsLevel')} icon={<FormIcon />} />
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
				{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length === 0 ? (
					<Box className='okr-list-panel-head'>
						<List component='ul'>
							<ListItem className='perform-col1'>
								<Typography variant='body2' className='sort-title' id={'performance-review-name'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('performanceReviewName')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='perform-col2'>
								<Typography variant='body2' className='sort-title' id={'status'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='perform-col3'>
								<Typography variant='body2' className='sort-title' id={'duration'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='perform-col4'>
								<Typography variant='body2' className='sort-title' id={'assesses'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='perform-col5'>
								<Typography variant='body2' className='sort-title' id={'published-on'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('publishedLevel')}</span> <BottomArrowIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='perform-col6'>
								<Typography variant='body2' className='sort-title' id={'created-on'}>
									<span className='sortable-label'>
										<span className='txt-wrap'>{t('createdLevel')}</span> <BottomArrowIcon />
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
				) : (
					<></>
				)}
				{performanceReviewList && performanceReviewList.records && performanceReviewList.records.length === 0 ? (
					<Box className='performance-listing-area'>
						<Box className='performance-listing-content'>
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
										<span className='status'></span>
										<Chip label={t('publishedLevel')} />
									</Box>
								</ListItem>
								<ListItem className='perform-col3'>
									<Typography variant='body2' className='sort-title' id={'duration'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col4'>
									<Typography variant='body2' className='sort-title' id={'assesses'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col5'>
									<Typography variant='body2' className='sort-title' id={'published-on'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('publishedLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
								<ListItem className='perform-col6'>
									<Typography variant='body2' className='sort-title' id={'created-on'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('createdLevel')}</span> <SortingIcon />
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='performance-listing-content'>
							<List component='ul'>
								<ListItem className='perform-col1'>
									<Box className='perform-review-name'>
										<Typography>Quarterly performance review</Typography>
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
						</Box>
						<Box className='performance-listing-content'>
							<List component='ul'>
								<ListItem className='perform-col1'>
									<Box className='perform-review-name'>
										<Typography>Employee Survey Questions About Management Effectiveness</Typography>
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
									<Typography>Apr 1, 2019 - Jun 31, 2019</Typography>
								</ListItem>
								<ListItem className='perform-col4'>
									<Typography>500</Typography>
								</ListItem>
								<ListItem className='perform-col5'>
									<Box className='published'>
										<Typography variant='h4'>April 1, 2022</Typography>
										<Typography variant='body2'>Theresa Webb</Typography>
									</Box>
								</ListItem>
								<ListItem className='perform-col6'>
									<Box className='created'>
										<Typography variant='h4'>April 1, 2022</Typography>
										<Typography variant='body2'>Albert Flores</Typography>
									</Box>
								</ListItem>
							</List>
						</Box>
						<Box className='performance-listing-content'>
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
						</Box>
					</Box>
				) : (
					<Box className='search-not-found'>
						<AnimatedIcon className='' width='369' type='image/svg+xml' alt='UserImage' imagePath={UserImage} />
						<Typography variant='h2'>{'No performance review found'}</Typography>
					</Box>
				)}
			</Box>
		</Box>
	);
};
