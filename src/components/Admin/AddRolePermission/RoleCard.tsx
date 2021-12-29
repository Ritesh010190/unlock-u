import React, { Fragment, useState } from 'react';
import {
	Avatar,
	Box,
	ClickAwayListener,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Popper,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import '../styles/rolesPage.scss';
import { OKRButton } from '../../Common/OKRButton';
import {
	KababIcon,
	EditIcon,
	ManageUserIcon,
	CloneIcon,
	DeleteIcon,
	UserAvtarIcon,
	SettingIcon,
} from '../svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { PopperMenu } from '../CommonComponent/PopperMenu';
import { AvatarGroup } from '@material-ui/lab';
import { Enums } from '../../../config/enums';

export const RoleCard: React.FC<any> = (props) => {
	const { handleManageUsersTab, handleEditRole, role } = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const [scaleValue, setScaleValue] = useState<any>(1);
	const [roleName, setRoleName] = useState<string>(props.roleName);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (e: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	const handleDescClick = (e: any) => {
		setAnchorEl(anchorEl ? null : e.currentTarget);
		if (props.diagramInstance) {
			setScaleValue(scaleValue ? props.diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const { t } = useTranslation();
	return (
		<Box className='role-card'>
			<Box className='role-head'>
				<Box className='role-head-left'>
					<Box className='role-title'>
						<Typography variant='h3' className='extra-bold-font'>
							{props.roleName}
							<Tooltip title={`${t('clickEditText')}`} placement='top-end' arrow>
								<TextField
									placeholder=''
									fullWidth
									inputProps={{ maxLength: Enums.MAX_LENGTH_ROLE_NAME }}
									InputLabelProps={{
										shrink: true,
									}}
									disabled={props.isDefault === true}
									defaultValue={props.roleName}
									className='role-title-text-field'
									onChange={(e: any) => {
										setRoleName(e.target.value);
									}}
									onBlur={(e: any) => {
										if (
											roleName.trim() !== '' &&
											roleName.length <= Enums.MAX_LENGTH_ROLE_NAME &&
											roleName.trim() !== props.roleName.trim()
										) {
											props.updateRoleName({ roleId: props.role.roleId, roleName: roleName });
										}
									}}
								/>
							</Tooltip>
						</Typography>
						<Tooltip title={`${t('descriptionLabel')}`} arrow>
							<span className='description-arrow' onClick={handleDescClick}></span>
						</Tooltip>
					</Box>

					<Popper
						className='role-description-popup'
						open={open}
						anchorEl={anchorEl}
						placement='bottom-start'
						modifiers={{
							preventOverflow: {
								enabled: false,
								boundariesElement: window,
							},
							applyStyle: {
								enabled: true,
								gpuAcceleration: false,
							},
						}}
					>
						<ClickAwayListener onClickAway={handleClose}>
							<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: 'test' }}></Box>
						</ClickAwayListener>
					</Popper>
				</Box>
				<Box className={`role-head-right ${open ? 'active' : ''}`}>
					<OKRButton
						className='edit-role-btn'
						handleClick={() => handleEditRole(role)}
						icon={<EditIcon />}
						title={t('editDetailsTooltipText')}
					/>
					<OKRButton className='role-menu-btn' handleClick={handleClick} icon={<KababIcon />} />
					<PopperMenu
						anchorEl={anchorEl}
						open={open}
						handleClose={handleClose}
						{...props}
						children={
							<>
								<ListItem>
									<ListItemAvatar>
										<SettingIcon />
									</ListItemAvatar>
									<ListItemText primary={t('editDetailsTooltipText')} />
								</ListItem>
								<ListItem>
									<ListItemAvatar>
										<ManageUserIcon />
									</ListItemAvatar>
									<ListItemText primary={t('addManageUsers')} />
								</ListItem>
								<ListItem>
									<ListItemAvatar>
										<CloneIcon />
									</ListItemAvatar>

									<ListItemText primary={t('cloneThisRole')} />
								</ListItem>
								<ListItem>
									<ListItemAvatar>
										<DeleteIcon />
									</ListItemAvatar>
									<ListItemText primary={t('delete')} />
								</ListItem>
							</>
						}
					></PopperMenu>
				</Box>
			</Box>
			<Box className='role-content'>
				<Box className='user-avatar-count' onClick={() => handleManageUsersTab(role)}>
					{/*add remove-blue class when user count is not more then 1 */}
					<AvatarGroup max={1}>
						<Avatar alt='User Avtar'>
							<UserAvtarIcon />
						</Avatar>
						<Avatar alt='Remy Sharp'>6</Avatar>
					</AvatarGroup>
				</Box>
				<Box className='role-status'>
					{/*className='inactive'*/}
					<Typography variant='subtitle2'>Active</Typography>
				</Box>
			</Box>
		</Box>
	);
};
