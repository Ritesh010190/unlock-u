import {
	NativeCheckbox as Checkbox,
	NativeFormControlLabel as FormControlLabel,
	NativeTabs as Tabs,
	NativeTab as Tab,
	NativeTooltip as Tooltip,
} from '../utils/NativeMui';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { SearchIcon, SortingIcon, TickIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../common/GoalsButton';

export const PeopleProgressLists = (props: any) => {
	const {
		drOtherData,
		selectedUsers,
		setSelectedUsers,
		showLoadMore,
		loadMore,
		pageIndex,
		checkAll,
		setCheckAll,
		totalPages,
		handleInputThrottled,
		searchValue,
		totalRecords,
		sortList,
		sorting,
	} = props;

	const { t } = useTranslation();
	const [loader, setLoader] = useState(false);
	const onUserSelect = (e: any, item: any, index: any) => {
		let selectedUsersCpy: any = { ...selectedUsers };
		if (selectedUsersCpy[item.teamId] === undefined) {
			selectedUsersCpy[item.teamId] = item;
		} else {
			delete selectedUsersCpy[item.teamId];
		}
		setSelectedUsers(selectedUsersCpy);
	};
	const handleAllChecked = (e: any) => {
		if (e.target.checked) {
			setCheckAll(true);
			let selectedUsersCpy: any = { ...selectedUsers };
			drOtherData.forEach((item: any, index: any) => {
				if (selectedUsersCpy[item.teamId] === undefined) {
					selectedUsersCpy[item.teamId] = item;
				}
			});
			setSelectedUsers(selectedUsersCpy);
		} else {
			setCheckAll(false);
			setSelectedUsers({});
		}
	};
	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Other Teams Tabs'>
				<Tab label={t('selectTeamLabel')} value={0} />
			</Tabs>
			<div className='drawer-tabs-panel'>
				<div className='users-progress-listing'>
					<div className='users-progress-list-notes'>
						<h6 className='font-weight-normal'>
							<sup>*</sup> {t('asOnTodayMssg')}
						</h6>
					</div>
					<div className='users-progress-listing-top'>
						<div className='team-count'>
							<h6>{`${t('totalTeams')} (${totalRecords})`}</h6>
						</div>
						<div className='user-search'>
							<div className='search-text-field' style={{ display: 'flex', alignItems: 'center', background: '#fff' }}>
								<span style={{ display: 'inline-flex', marginRight: 8 }}>
									<SearchIcon />
								</span>
								<input
									type='text'
									id='user-src-field'
									placeholder={t('searchText')}
									value={searchValue}
									onChange={(e: any) => handleInputThrottled(e.target.value)}
									style={{
										border: 'none',
										outline: 'none',
										width: '100%',
										background: 'transparent',
										fontSize: 'inherit',
									}}
								/>
							</div>

							{/* {searchTextArray && (
								<div className='user-search-chip'>
									<ul>
										<li>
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
										</li>
									</ul>
								</div>
							)} */}
						</div>
					</div>
					<div className='okr-list-panel-head'>
						<ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
							<li className='users-progress-col1'>
								<FormControlLabel
									control={
										<Checkbox
											checked={checkAll}
											onChange={(e) => handleAllChecked(e)}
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
								<span
									className={`sort-title ${
										sorting.sortingText === 'teamName' && sorting.order === 'asc' ? 'desc' : ''
									}`}
									onClick={(e: any) => sortList(e, 'teamName', sorting.order === 'asc' ? 'desc' : 'asc')}
									id='sort-name'
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('teamNameLabel')} <SortingIcon />
										</span>
									</span>
								</span>
							</li>
							<li className='users-progress-col2'>
								<span
									onClick={(e: any) => sortList(e, 'parentTeamName', sorting.order === 'asc' ? 'desc' : 'asc')}
									className={`sort-title ${
										sorting.sortingText === 'parentTeamName' && sorting.order === 'asc' ? 'desc' : ''
									}`}
								>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('parentTeamNameLabel')} <SortingIcon />
										</span>
									</span>
								</span>
							</li>
							<li className='users-progress-col3'>
								<span
									onClick={(e: any) => sortList(e, 'employeeCount', sorting.order === 'asc' ? 'desc' : 'asc')}
									className={`sort-title ${
										sorting.sortingText === 'employeeCount' && sorting.order === 'asc' ? 'desc' : ''
									}`}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('noOfMembersLabel')} <sup>*</sup>
											<SortingIcon />
										</span>
									</span>
								</span>
							</li>
							<li className='users-progress-col4'>
								<span
									onClick={(e: any) => sortList(e, 'score', sorting.order === 'asc' ? 'desc' : 'asc')}
									className={`sort-title ${sorting.sortingText === 'score' && sorting.order === 'asc' ? 'desc' : ''}`}
								>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{t('aggregatedProgress')} <SortingIcon />
										</span>
									</span>
								</span>
							</li>
						</ul>
					</div>
					<div className='users-progress-list-content'>
						{drOtherData.map((item: any, index: any) => (
							<div
								className='users-list-row'
								key={`selected_user_progress_index_${index}`}
								id={`selected_user_progress_index_${index}`}
							>
								<ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
									<li className='users-progress-col1'>
										<FormControlLabel
											control={
												<Checkbox
													checked={selectedUsers[item.teamId] !== undefined}
													onChange={(e) => onUserSelect(e, item, index)}
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													indeterminateIcon={<UnCheckedIcon />}
													//disabled={goalCycleData?.status === EnumPerformanceGoalCycleStatus.Completed}
												/>
											}
											label=''
										/>
										<Tooltip arrow title={item.teamName}>
											<span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
												{item.teamName}
											</span>
										</Tooltip>
									</li>
									<li className='users-progress-col2'>
										{item.parentTeamName ? (
											<Tooltip arrow title={item.parentTeamName}>
												<span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
													{item.parentTeamName}
												</span>
											</Tooltip>
										) : (
											<span>--</span>
										)}
									</li>
									<li className='users-progress-col3'>
										<span>{item.employeeCount}</span>
									</li>
									<li className='users-progress-col4'>
										<h6>
											{item.score}
											<sup>%</sup>
										</h6>
									</li>
								</ul>
							</div>
						))}
						{showLoadMore && (
							<div className='view-more-teams'>
								<OKRButton
									handleClick={(e: any) => {
										loadMore(pageIndex + 1 || 1);
									}}
									className={`load-more-btn btn-link-type1`}
									text={t('viewMoreTeams')}
								/>
							</div>
						)}
					</div>
				</div>
				{selectedUsers && selectedUsers?.length > 1 ? (
					<div className='bulk-user-edit-bar'>
						<div className='bulk-user-selected'>
							<span>
								<TickIcon />
								{selectedUsers?.length} {t('selectedLabel')}
							</span>
						</div>
					</div>
				) : (
					<></>
				)}
			</div>
		</>
	);
};
