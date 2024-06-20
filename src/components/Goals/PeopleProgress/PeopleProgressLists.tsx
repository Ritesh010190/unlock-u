import {
	Avatar,
	Box,
	Checkbox,
	FormControlLabel,
	InputAdornment,
	List,
	ListItem,
	Tab,
	Tabs,
	TextField,
	Typography,
} from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { SearchIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { getUserName } from '../../../config/utils';

export const PeopleProgressLists = (props: any) => {
	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);

	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Other Teams Tabs'>
				<Tab label={t('selectTeamLabel')} value={0} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<Box className='users-progress-listing'>
					<Box className='users-progress-listing-top'>
						<Box className='team-count'>
							<Typography variant='subtitle2'>{t('totalTeams')}(50)</Typography>
						</Box>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchText')}
								fullWidth
								//value={searchValue}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
								//onChange={(e) => handleSearchClicked(e)}
								//onKeyDown={(e) => searchClicked(e)}
							/>

							{/* {searchTextArray && (
								<Box className='user-search-chip'>
									<List>
										<ListItem>
											{searchTextArray.length > 20 ? (
												<Tooltip title={searchTextArray} arrow>
													<Chip
														label={searchTextArray.substring(0, 20) + '...'}
														onDelete={clearSearch}
														deleteIcon={
															<span>
																<CrossIcon />
															</span>
														}
													/>
												</Tooltip>
											) : (
												<Chip
													label={searchTextArray}
													onDelete={clearSearch}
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
							)} */}
						</Box>
					</Box>
					<Box className='okr-list-panel-head'>
						<List component='ul' disablePadding>
							<ListItem className='users-progress-col1'>
								<FormControlLabel
									control={
										<Checkbox
											// checked={checkedAll}
											// onChange={(e) => handleAllChecked(e)}
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											indeterminateIcon={<UnCheckedIcon />}
											// indeterminate={
											// 	checkedUser &&
											// 	checkedUser.length > 0 &&
											// 	getSelectedUserLength() > 0 &&
											// 	localUserList.length > getSelectedUserLength()
											// }
											//disabled={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
										/>
									}
									label=''
								/>
								<Typography
									//onClick={(e) => sortUserList(e, 'firstName')}
									variant='body2'
									//className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
									id='sort-name'
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('nameLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='users-progress-col2'>
								<Typography
									//onClick={(e) => sortUserList(e, 'emailId')}
									//className={sortingColumn === 'emailId' ? `sort-title ${sortOrder}` : 'sort-title asc'}
									variant='body2'
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('noOfMembersLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='users-progress-col3'>
								<Typography
									//onClick={(e) => sortUserList(e, 'performanceGoalForm')}
									//className={sortingColumn === 'performanceGoalForm' ? `sort-title ${sortOrder}` : 'sort-title asc'}
									variant='body2'
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('aggregatedProgress')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='users-progress-list-content'>
						<Box
							className='users-list-row'
							key={`selected_user_progress_index_1`}
							id={`selected_user_progress_index_1`}
						>
							<List component='ul' disablePadding>
								<ListItem className='users-progress-col1'>
									<FormControlLabel
										control={
											<Checkbox
												// checked={
												// 	typeof checkedUser.find((user: any) => item.employeeId === user?.employeeId) !==
												// 	'undefined'
												// }
												//onChange={(e) => onUserSelect(e, item, indexVal)}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												//disabled={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
											/>
										}
										label=''
									/>
									<Typography>Compliance</Typography>
								</ListItem>
								<ListItem className='users-progress-col2'>
									<Typography variant='body1'>6</Typography>
								</ListItem>
								<ListItem className='users-progress-col3'>
									<Typography variant='subtitle1'>12%</Typography>
								</ListItem>
							</List>
						</Box>
						<Box
							className='users-list-row'
							key={`selected_user_progress_index_1`}
							id={`selected_user_progress_index_1`}
						>
							<List component='ul' disablePadding>
								<ListItem className='users-progress-col1'>
									<FormControlLabel
										control={
											<Checkbox
												// checked={
												// 	typeof checkedUser.find((user: any) => item.employeeId === user?.employeeId) !==
												// 	'undefined'
												// }
												//onChange={(e) => onUserSelect(e, item, indexVal)}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												//disabled={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
											/>
										}
										label=''
									/>
									<Typography>Customer Success</Typography>
								</ListItem>
								<ListItem className='users-progress-col2'>
									<Typography variant='body1'>2</Typography>
								</ListItem>
								<ListItem className='users-progress-col3'>
									<Typography variant='subtitle1'>23%</Typography>
								</ListItem>
							</List>
						</Box>
						<Box
							className='users-list-row'
							key={`selected_user_progress_index_1`}
							id={`selected_user_progress_index_1`}
						>
							<List component='ul' disablePadding>
								<ListItem className='users-progress-col1'>
									<FormControlLabel
										control={
											<Checkbox
												// checked={
												// 	typeof checkedUser.find((user: any) => item.employeeId === user?.employeeId) !==
												// 	'undefined'
												// }
												//onChange={(e) => onUserSelect(e, item, indexVal)}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												//disabled={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
											/>
										}
										label=''
									/>
									<Typography>Automation</Typography>
								</ListItem>
								<ListItem className='users-progress-col2'>
									<Typography variant='body1'>3</Typography>
								</ListItem>
								<ListItem className='users-progress-col3'>
									<Typography variant='subtitle1'>24%</Typography>
								</ListItem>
							</List>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
