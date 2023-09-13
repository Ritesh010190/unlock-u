import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Typography,
	FormControl,
	TextField,
	InputAdornment,
	List,
	ListItem,
	Avatar,
	FormControlLabel,
	Checkbox,
	Tooltip,
	Chip,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../../../Common/OKRButton';
import { AnimatedIcon } from '../../../../../Common/AnimatedIcon';
import NouserImg from '../../../../../../images/search-no-colleagues.svg';
import { DeleteIcon, SearchIcon } from '../../../../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon, TickIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../../../../config/svg/formElementIcons';

export const ListRole: React.FC<any> = (props: any) => {
	const { titleHead, listHeadCol2, selectedItemList } = props;
	const { t } = useTranslation();

	const [localRoleList, setLocalRoleList] = useState<any>([]);
	const [searchValue, setSearchValue] = useState('');
	const [searchTextArray, setSearchTextArray] = useState<string>('');
	const [checkedUser, setCheckedUser] = useState<any>([]);
	const [checkedAll, setCheckedAll] = useState(false);

	useEffect(() => {
		setLocalRoleList(selectedItemList && selectedItemList?.length ? selectedItemList : []);
	}, [selectedItemList]);

	// ===================================================
	const clearSearch = () => {
		setSearchTextArray('');
		setLocalRoleList(selectedItemList && selectedItemList?.length ? selectedItemList : []);
	};
	const handleSearchClicked = (e: any) => {
		setSearchValue(e.target.value);
	};
	const searchClicked = (e: any) => {
		if (e.key === 'Enter') {
			const { value } = e?.target || {};
			if (value && value.trim() !== '') {
				setSearchTextArray(value);
				let updatedRoleList = selectedItemList && selectedItemList?.length ? selectedItemList : [];
				updatedRoleList = updatedRoleList?.filter((rec: any) => rec?.name === value);
				setLocalRoleList(updatedRoleList);
			}
			setSearchValue('');
		}
	};
	// =====================================================

	const handleAllChecked = (e: any) => {
		if (e.target.checked) {
			setCheckedAll(true);
			//======= filter Already selected userId
			const newUserList = localRoleList.filter((user: any) => {
				if (typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) === 'undefined') {
					return true;
				} else {
					return false;
				}
			});
			//====== get all userId in the page
			let newList = newUserList.map(
				(user: any) =>
					typeof checkedUser.find((item: any) => item.employeeId === user.employeeId) === 'undefined' && {
						employeeId: user.employeeId,
						// year: user.currentCycleYear,
						// cycle: user.currentCycleId,
						reportingTo: user.reportingTo,
					}
			);
			setCheckedUser(newList.concat(checkedUser) || []);
		} else {
			setCheckedAll(false);

			const filterUnselected = checkedUser.filter((chkUser: any) => {
				if (typeof localRoleList.find((item: any) => item.employeeId === chkUser.employeeId) === 'undefined') {
					return true;
				} else {
					return false;
				}
			});
			setCheckedUser(filterUnselected);
		}
	};
	const getSelectedUserLength = () => {
		const selectedUserCount = localRoleList.filter((chkUser: any) => {
			if (typeof checkedUser.find((item: any) => item.employeeId === chkUser.employeeId) === 'undefined') {
				return false;
			} else {
				return true;
			}
		});
		return selectedUserCount.length;
	};

	console.log('ListRole == localRoleList ===>', localRoleList);

	return (
		<Box className='default-role-list'>
			<Box className='default-role-list-inner'>
				{searchTextArray || (localRoleList && localRoleList?.length) ? (
					<Box className='title-head'>
						<Typography variant='h6'>{titleHead || t('RoleListUsers')}(0)</Typography>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchPeople')}
								fullWidth
								value={searchValue}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
								onChange={(e) => handleSearchClicked(e)}
								onKeyDown={(e) => searchClicked(e)}
							/>

							{searchTextArray && (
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
							)}
						</Box>
					</Box>
				) : (
					<></>
				)}
				{localRoleList && localRoleList?.length ? (
					<Box className='users-listing'>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='user-col1'>
									<FormControlLabel
										control={
											<Checkbox
												checked={checkedAll}
												onChange={(e) => handleAllChecked(e)}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
												indeterminate={
													checkedUser &&
													checkedUser.length > 0 &&
													getSelectedUserLength() > 0 &&
													localRoleList.length > getSelectedUserLength()
												}
											/>
										}
										label=''
									/>
									<Typography variant='body2' className={`sort-title desc `} id='sort-name'>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{t('nameLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='user-col2'>
									<Typography variant='body2' className={'sort-title'} id='sort-email'>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{listHeadCol2 || t('emailLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='user-col3'></ListItem>
							</List>
						</Box>
						<Box className='users-list-content'>
							<Box className='users-list-row' key={`selectedUser`} id={`selected-user-`}>
								<List component='ul' disablePadding>
									<ListItem className='user-col1'>
										<FormControlLabel
											control={
												<Checkbox
													//checked={checkedAll}
													//onChange={(e) => handleAllChecked(e)}
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													indeterminateIcon={<UnCheckedIcon />}
												/>
											}
											label=''
										/>

										<Box className='user-info'>
											<Box className='user-img'>
												<Avatar className='avatar-default' key={`user-icon-`} src={''}>
													SG
												</Avatar>
											</Box>
											<Box className='user-info-details'>
												<Typography variant='body1'>AR/VR Developer</Typography>
											</Box>
										</Box>
									</ListItem>
									<ListItem className='user-col2'>
										<Typography variant='body1'>{'adam.clayton@unlock.com'}</Typography>
									</ListItem>
									<ListItem className='user-col3'>
										<OKRButton icon={<DeleteIcon />} className='editIcon' />
									</ListItem>
								</List>
							</Box>
						</Box>
					</Box>
				) : (
					<></>
				)}
			</Box>
			{localRoleList && localRoleList?.length === 0 ? (
				<Box className='user-no-record'>
					<Typography variant='h2'>{t('mainNoRecord')}</Typography>
					<Typography variant='body1'>{t('subNoRecord')}</Typography>
					<AnimatedIcon className='' width='260' type='image/svg+xml' alt='UserImage' imagePath={NouserImg} />
				</Box>
			) : (
				<></>
			)}
			{checkedUser && checkedUser?.length > 1 ? (
				<Box className='default-okr-bulk'>
					<Box className='bulk-user-edit-bar bulk-user-edit-bar-type1'>
						<Box className='bulk-user-selected'>
							<Typography variant='body1'>
								<TickIcon />
								{checkedUser.length} {t('selectedLabel')}
							</Typography>
						</Box>
						<Box className='bulk-user-action'>
							<List component='ul' disablePadding>
								<ListItem>
									<OKRButton
										icon={<DeleteIcon />}
										title={t('delete')}
										className='action-btn'
										//handleClick={() => setOpenDialog({ type: 'delete', open: true, id: 0 })}
									></OKRButton>
								</ListItem>
							</List>
						</Box>
					</Box>
				</Box>
			) : (
				<></>
			)}
		</Box>
	);
};
