import React, { Fragment, useState, useEffect } from 'react';
import {
	Box,
	Chip,
	List,
	ListItem,
	Typography,
	Tooltip,
	Avatar,
	TextField,
	TablePagination,
	InputAdornment,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CloneIcon, CrossIcon, EditIcon, SortingIcon, UserAvtarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../../Common/OKRButton';
import { DeleteIcon, SearchIcon } from '../../../../../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import { getFullName, getMonthDateYear } from '../../../../../../config/utils';
import { NoRecord } from '../../../../CommonComponent/NoRecord';

export const GoalCyclesList: React.FC<any> = (props: any) => {
	const {
		goalCycleListData,
		sortCycleList,
		goalCycleSortingColumn,
		goalCycleSortingOrder,
		totalGoalCycle,
		goalCycleSearchTextArray,
		clearGoalCycleSearch,
		pageIndex,
		pageSize,
		handleGoalCycleChangePage,
		handleGoalCycleChangeRowsPerPage,
		handleGoalCycleChange,
		goalCycleSearchClicked,
		goalCycleSearchValue,
		highlightGoalCycleRecordId,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			<Box>
				{totalGoalCycle ? (
					<Box className='admin-tabpanel-head-right'>
						<Box>
							<TablePagination
								component='div'
								className='user-list-pagination'
								count={totalGoalCycle}
								page={pageIndex > 1 ? pageIndex - 1 : 0}
								onPageChange={handleGoalCycleChangePage}
								rowsPerPage={pageSize}
								onRowsPerPageChange={handleGoalCycleChangeRowsPerPage}
								SelectProps={{
									MenuProps: {
										PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
									},
								}}
							/>
						</Box>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('cycleSearchPlaceHolder')}
								fullWidth
								value={goalCycleSearchValue}
								onChange={(e) => handleGoalCycleChange(e)}
								onKeyDown={(e) => goalCycleSearchClicked(e)}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
							{goalCycleSearchTextArray && (
								<Box className='user-search-chip'>
									<List>
										<ListItem>
											{goalCycleSearchTextArray.length > 20 ? (
												<Tooltip title={goalCycleSearchTextArray} arrow>
													<Chip
														label={goalCycleSearchTextArray.substring(0, 20) + '...'}
														onDelete={clearGoalCycleSearch}
														deleteIcon={
															<span>
																<CrossIcon />
															</span>
														}
													/>
												</Tooltip>
											) : (
												<Chip
													label={goalCycleSearchTextArray}
													onDelete={clearGoalCycleSearch}
													deleteIcon={
														<span>
															<CrossIcon />
														</span>
													}
												/>
											)}
										</ListItem>
									</List>
								</Box>
							)}
						</Box>
					</Box>
				) : (
					<></>
				)}
			</Box>
			<Box className='goal-cycles-listing'>
				{goalCycleListData && goalCycleListData.records && goalCycleListData.records.length > 0 ? (
					<Box className='okr-list-panel-head'>
						<List component='ul' disablePadding>
							<ListItem className='goal-cycles-col1'>
								<Typography
									onClick={(e) => sortCycleList(e, 'name')}
									variant='body2'
									id={'cycle-name'}
									className={
										goalCycleSortingColumn === 'name' ? `sort-title ${goalCycleSortingOrder}` : 'sort-title asc'
									}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('nameLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='goal-cycles-col2'>
								<Typography
									onClick={(e) => sortCycleList(e, 'startDate')}
									variant='body2'
									id={'start-Date'}
									className={
										goalCycleSortingColumn === 'startDate' ? `sort-title ${goalCycleSortingOrder}` : 'sort-title asc'
									}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('timeFrameText')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='goal-cycles-col3'>
								<Typography
									onClick={(e) => sortCycleList(e, 'settingDurationStartDate')}
									variant='body2'
									id={'setting-duration-Date'}
									className={
										goalCycleSortingColumn === 'settingDurationStartDate'
											? `sort-title ${goalCycleSortingOrder}`
											: 'sort-title asc'
									}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('settingDurationLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='goal-cycles-col4'>
								<Typography
									onClick={(e) => sortCycleList(e, 'assigedUsersCount')}
									variant='body2'
									id={'assiged-users-count'}
									className={
										goalCycleSortingColumn === 'assigedUsersCount'
											? `sort-title ${goalCycleSortingOrder}`
											: 'sort-title asc'
									}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('numberUser')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='goal-cycles-col5'>
								<Typography
									onClick={(e) => sortCycleList(e, 'statusName')}
									variant='body2'
									id={'status-name'}
									className={
										goalCycleSortingColumn === 'statusName' ? `sort-title ${goalCycleSortingOrder}` : 'sort-title asc'
									}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('statusLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
				) : (
					<></>
				)}
				{goalCycleListData && goalCycleListData?.records && goalCycleListData?.records.length > 0 ? (
					goalCycleListData?.records.map((record: any, index: number) => {
						return (
							<Box
								className={`goal-cycles-list-content ${
									highlightGoalCycleRecordId === record?.performanceGoalCycleId ? 'heighlight-row' : ''
								}`}
							>
								<List component='ul' disablePadding key={`review-form-list-${record?.performanceGoalCycleId}`}>
									<ListItem className='goal-cycles-col1'>
										{record?.name && record?.name.length > 35 ? (
											<Tooltip arrow title={record?.name || ''}>
												<Typography>{record?.name.substring(0, 35)}...</Typography>
											</Tooltip>
										) : (
											<Typography>{record?.name || ''}</Typography>
										)}
										<Box className='goal-cycles-list-actions'>
											<OKRButton
												//handleClick={(event: any) => handleRecordClick(event, record, 'Clone')}
												icon={<CloneIcon />}
												title={t('clone')}
											/>
											<OKRButton
												//handleClick={(event: any) => handleRecordClick(event, record, 'Edit')}
												icon={<EditIcon />}
												title={t('editLabel')}
											/>
											<OKRButton
												//handleClick={(event: any) => handleRecordClick(event, record, 'Delete')}
												icon={<DeleteIcon />}
												title={t('delete')}
											/>
										</Box>
									</ListItem>
									<ListItem className='goal-cycles-col2'>
										<Typography variant='h4'>
											{record?.startDate
												? getMonthDateYear(record.startDate) + ' - ' + getMonthDateYear(record.endDate)
												: ''}
										</Typography>
									</ListItem>
									<ListItem className='goal-cycles-col3'>
										<Typography variant='h4'>
											{record?.settingDurationStartDate
												? getMonthDateYear(record?.settingDurationStartDate) +
												  ' - ' +
												  getMonthDateYear(record?.settingDurationEndDate)
												: ''}
										</Typography>
									</ListItem>
									<ListItem className='goal-cycles-col4'>
										<Box className='user-avatar-count'>
											<AvatarGroup className='avatar-count-group' max={1}>
												<Avatar className='avatar-default-grey' alt='User Avtar'>
													<UserAvtarIcon />
												</Avatar>
												<Avatar alt='User Avtar Count' className='count-more-then-two'>
													{record?.assigedUsersCount || 0}
												</Avatar>
											</AvatarGroup>
										</Box>
									</ListItem>
									<ListItem className='goal-cycles-col5'>
										<Chip className='goal-cycles-chip' label={record?.statusName} />
									</ListItem>
								</List>
							</Box>
						);
					})
				) : goalCycleListData ? (
					<NoRecord noRecordMessage={t('noPerformanceFound')} subHead={' '} {...props} />
				) : (
					<></>
				)}
			</Box>
		</>
	);
};
