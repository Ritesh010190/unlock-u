import React, { Fragment } from 'react';
import { Avatar, Box, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
// import { SearchIcon } from '../../../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import AssignContributor from '../../../../OkrAction/AssignContributor';
import { useDispatch } from 'react-redux';
import { globalSearchAPIWithTeam, searchEmployee } from '../../../../../action/search';
import { getUserById, updatePage } from '../../../../../action/common';
import { getFullName, getUserName } from '../../../../../config/utils';

export const ExcludeManageUser: React.FC<any> = (props: any) => {
	const { excludedUseList, setExcludedUseList, drawerType, type } = props;

	const { t } = useTranslation();
	const dispatch = useDispatch();

	const onSelectedUser = async (selected: any) => {
		const isExist =
			excludedUseList.selectedUser &&
			excludedUseList.selectedUser.find((item: any) => item.employeeId === selected[0].employeeId);
		if (selected.length > 0 && !isExist) {
			const allUser = [...excludedUseList.selectedUser, { ...excludedUseList.selectedUser, ...selected[0] }];
			const allUserIds = allUser.map((item) => item.employeeId);

			setExcludedUseList(() => ({
				...excludedUseList,
				selectedUser: allUser,
				raisedForId: allUserIds,
			}));
		}
	};
	const removeUser = async (e: any, record: any) => {
		e.preventDefault();
		e.stopPropagation();
		const { employeeId } = record || {};
		const user = excludedUseList.selectedUser.filter((item: any) => item.employeeId !== employeeId);
		const userIds = excludedUseList.selectedUser.filter((item: any) => item.employeeId !== employeeId);

		setExcludedUseList({
			...excludedUseList,
			selectedUser: user,
			raisedForId: [...userIds.map((item: any) => item.employeeId)],
		});
	};
	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	const updateCustomPage = (page: any) => {
		return dispatch(updatePage(page));
	};
	const globalSearchWithTeam = (searchStr: any, page: any, pageSize: any, type: any) => {
		return dispatch(globalSearchAPIWithTeam(searchStr, page, pageSize, type));
	};
	const getCustomUserById = (data: any) => {
		return dispatch(getUserById(data));
	};

	// console.log(excludedUseList);

	return (
		<Box className='manage-user-drawer'>
			<Fragment>
				{drawerType === 'AddEdit' ? (
					<Box className='drawer-input-field drawer-user-search-field'>
						{/* <TextField
						className='user-search-field'
						id='user-src-field'
						placeholder={t('searchPeopleText')}
						fullWidth
						//onChange={}
						//value={}
						InputProps={{
							startAdornment: (
								<InputAdornment position='start'>
									<SearchIcon />
								</InputAdornment>
							),
						}}
					/> */}
						<AssignContributor
							{...props}
							goal={excludedUseList}
							onSelectedUser={onSelectedUser}
							removeUser={removeUser}
							addKey={''}
							fieldLabel={''}
							fetchCycleUsers={true}
							customClass={'user-quick-search-type2'}
							customId={'give-pf-src'}
							multiple={false}
							defaultValue={null}
							defaultFocus={null}
							placeHolderText={null}
							searchEmployee={searchCustomEmployee}
							updatePage={updateCustomPage}
							globalSearchAPIWithTeam={globalSearchWithTeam}
							getUserById={getCustomUserById}
							isChipsHide={true}
						/>
					</Box>
				) : (
					<></>
				)}
				<Box className='users-listing'>
					<Box className='userCount'>
						<Typography variant='subtitle2'>{`(${
							excludedUseList?.selectedUser ? excludedUseList?.selectedUser.length : 0
						} ${t('membersLabel')})`}</Typography>
					</Box>

					<Fragment>
						{excludedUseList && excludedUseList?.selectedUser && excludedUseList?.selectedUser.length > 0 ? (
							<Box className='okr-list-panel-head'>
								<List component='ul' disablePadding>
									<ListItem className='user-col1'>
										<Typography
											variant='body2'
											className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
											id='sort-name'
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>
													{t('nameLabel')} <SortingIcon />
												</span>
											</span>
										</Typography>
									</ListItem>
									<ListItem className='user-col2'>
										<Typography
											variant='body2'
											className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
											id='sort-email'
										>
											<span className={`sortable-label `}>
												<span className='txt-wrap'>
													{t('emailLabel')} <SortingIcon />
												</span>
											</span>
										</Typography>
									</ListItem>
								</List>
							</Box>
						) : (
							<></>
						)}
						<Box className='users-list-content'>
							<Fragment>
								{excludedUseList && excludedUseList?.selectedUser && excludedUseList?.selectedUser.length > 0 ? (
									excludedUseList?.selectedUser.map((record: any) => (
										<Box className='users-list-row' key={record.employeeId}>
											<List component='ul' disablePadding>
												<ListItem className='user-col1'>
													<Box className='user-info'>
														<Box className='user-img'>
															{record.imagePath ? (
																<Avatar className='avatar-default' src={record.imagePath} />
															) : (
																<Avatar className='avatar-default'>{getUserName(record)}</Avatar>
															)}
														</Box>
														<Box className='user-info-details'>
															<Typography variant='h4'>{getFullName(record)}</Typography>
															<Typography variant='subtitle2'>{record?.designation || ''}</Typography>
														</Box>
													</Box>
												</ListItem>
												<ListItem className='user-col2'>
													{record?.emailId && record?.emailId.length > 35 ? (
														<Tooltip arrow title={record?.emailId} aria-label='Email'>
															<Typography variant='h4'>{record?.emailId.substring(0, 35)}...</Typography>
														</Tooltip>
													) : (
														<Typography variant='h4'>{record?.emailId || ''}</Typography>
													)}
													{type !== 'View' ? (
														<OKRButton
															icon={<CrossIcon />}
															handleClick={(e: any) => removeUser(e, record)}
															className={'btn-cross'}
														/>
													) : (
														<></>
													)}
												</ListItem>
											</List>
										</Box>
									))
								) : (
									<></>
								)}
							</Fragment>
							{/* <Box className='load-more-box'>
								<OKRButton id='load-more' className='btn-link' text={`${t('loadMore')}...`}></OKRButton>
							</Box> */}
						</Box>
					</Fragment>
				</Box>
				{excludedUseList && excludedUseList?.selectedUser && excludedUseList?.selectedUser.length === 0 ? (
					<NoRecord noRecordMessage={t('noExcludeMainHead')} subHead={t('noExcludeSubHead')} {...props} />
				) : (
					<></>
				)}
			</Fragment>
		</Box>
	);
};
