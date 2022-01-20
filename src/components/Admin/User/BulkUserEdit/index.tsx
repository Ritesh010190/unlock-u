import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import React, { Fragment, useState } from 'react';
import { OKRButton } from '../../../Common/OKRButton';
import { KababIcon, TickIcon, UnLockIcon, UserIcon } from '../../svg/CommonSvgIcon';
import { ErrorIcon, ReportingToIcon, RoleIcon } from '../../svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import '../../styles/bulkUserEdit.scss';
import { NoSearchRecord } from '../../CommonComponent/NoSearchRecord';
import { MultiSelect } from '../../CommonComponent/MultiSelect';

export const BulkUserEdit: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [open, setOpen] = useState<boolean>(false);
	const { checkedUser } = props;
	const handleChangeRole = () => {
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
	};
	return (
		<Fragment>
			<Box className='bulk-user-edit-bar'>
				<Box className='bulk-user-selected'>
					<Typography variant='body1'>
						<TickIcon />
						{checkedUser && checkedUser.length} {t('selectedLabel')}
					</Typography>
				</Box>
				<Box className='bulk-user-action'>
					<List component='ul' disablePadding>
						<ListItem>
							<OKRButton icon={<RoleIcon />} title={t('changeRoleLabel')} handleClick={handleChangeRole}></OKRButton>
							{/* {open ? (
								<Box className='bulk-user-popover'>
									<Box className='connnector-icon'></Box>
									<ClickAwayListener onClickAway={handleClose}>
										<Box className='change-role-popup'>
											<Typography variant='h3'>Change Role</Typography>
											<Box className='selected-user-message'>
												<ErrorIcon />
												<Typography variant='body2'>{t('selectedUsersMessage')}</Typography>
											</Box>
											<Box className='user-selected-info'>
												<UserIcon />
												<Typography>
													{checkedUser && checkedUser.length} {t('RoleListUsers')}&nbsp;{t('selectedLabel')}
												</Typography>
											</Box>
											<Box className='user-role-dropdown'>
												<Box className='select-user-role'>
													<RoleIcon />
													<Typography>Select New Role</Typography>
												</Box>
												<MultiSelect
													key={'rolesIdDropdown'}
													//selectedOptions={getUserFieldData(userDataFields.roleId)}
													//optionsList={rolesOptions}
													customFilter={(option: any, searchText: any) => {
														if (option.label.toLowerCase().includes(searchText.toLowerCase())) {
															return true;
														}
													}}
													placeHolder={t('assignRoleLabel')}
													noOptionsMessage={<NoSearchRecord />}
													fetchAsyncData={false}
													isSingleSelection={false}
													performSearch={() => {}}
													closeMenuOnSelect={true}
													labelTemplate={'onlyLabel'}
													isMulti={false}
													selectClassName={'user-role-dropdown field-col1'}
													selectClassNamePrefix={'user-role'}
													disableSearch={true}
												/>
											</Box>
											<Box className='bulk-user-popup-actions'>
												<OKRButton className='btn-link' text='Cancel' />
												<OKRButton className='btn-primary' text='Update' />
											</Box>
										</Box>
									</ClickAwayListener>
								</Box>
							) : (
								<></>
							)} */}
						</ListItem>
						<ListItem>
							<OKRButton icon={<ReportingToIcon />} title={t('changeReportingLabel')}></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<UnLockIcon />} title={t('unlockLabel')}></OKRButton>
						</ListItem>
						<ListItem>
							<OKRButton icon={<KababIcon />} title={t('moreAction')}></OKRButton>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Fragment>
	);
};
