import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
	Box,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Paper,
	Popper,
	Tab,
	Tabs,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OrgIcon, EditUserIcon, TeamUserIcon, BottomArrowIcon, ManageOrgIcon } from '../../config/svg/CommonSvgIcon';
import { checkPermission } from '../../config/rolePermission';
import { viewOrganizationManagementPage, viewRoleManagement, viewUserManagementPage } from './AdminConstant';
import { PopperMenu } from './CommonComponent/PopperMenu';
import { OrgChartIcon } from '../../config/svg/CommonSvg';
import { useSelector, useDispatch } from 'react-redux';
import { currentOrgTabs } from '../../action/common';

export const AdminTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`admin-tab-${index}`}
			aria-labelledby={`admin-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

AdminTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `admin-tabpanel-${index}`,
		'aria-controls': `admin-tabpanel-${index}`,
	};
}

export const AdminListingTabs: React.FC<any> = (props) => {
	const {
		handleTabChange = {},
		tabSelected = 0,
		getPermissionResult,
		setOrgDropdownSelected,
		orgDropdownSelected,
		handleTabMenuChange,
	} = props;
	const { t } = useTranslation();
	const divRef = React.useRef<any>();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const dispatch = useDispatch();
	const handleClick = (event: any) => {
		if (tabSelected === 2) {
			event.stopPropagation();
		}
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpen(false);
	};
	const { currentOrgTab } = useSelector((state: any) => state.commonReducer);
	return (
		<>
			<Tabs className='okr-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
				{checkPermission(getPermissionResult?.employeePermissions, viewUserManagementPage) && (
					<Tab
						//icon={<TeamUserIcon />}
						label={t('manageUserLabel')}
						value={0}
						{...a11yProps(0)}
					/>
				)}
				{checkPermission(getPermissionResult?.employeePermissions, viewRoleManagement) && (
					<Tab
						//icon={<EditUserIcon />}
						label={t('role&Permission')}
						value={1}
						{...a11yProps(1)}
					/>
				)}
				{checkPermission(getPermissionResult?.employeePermissions, viewOrganizationManagementPage) && (
					<Tab
						//icon={<OrgChartIcon />}
						className='org-tab'
						label={
							<>
								<span ref={divRef}>{t('organizationLabel')}</span>
								<span className='arrowIcon' id='org-dropdown-icon'>
									<BottomArrowIcon />
								</span>
							</>
						}
						value={2}
						onClick={handleClick}
						{...a11yProps(2)}
					/>
				)}
				<Tab label={t('settingsLabel')} value={3} {...a11yProps(3)} />
				{/* {checkPermission(getPermissionResult?.employeePermissions, viewOrganizationManagementPage) && (
					<Tab icon={<OrgIcon />} label={'Org Chart POC'} value={3} {...a11yProps(3)} />
				)} */}
			</Tabs>
			<Popper
				className={'popper-menu tabs-dropdown-menu'}
				open={open}
				anchorEl={anchorEl}
				placement={'bottom-start'}
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener
								onClickAway={(e) => {
									handleClose(e);
								}}
							>
								<Box className='popper-menu-inner'>
									<List>
										<ListItem
											className={currentOrgTab === 0 ? 'active' : ''}
											id='org-chart'
											onClick={(e) => {
												//setOrgDropdownSelected(0);
												dispatch(currentOrgTabs(0));
												handleClose(e);
												handleTabMenuChange(2);
											}}
										>
											<ListItemAvatar>
												<OrgIcon />
											</ListItemAvatar>
											<ListItemText primary={t('orgStructure')} />
										</ListItem>
										<ListItem
											className={currentOrgTab === 1 ? 'active' : ''}
											id='manage-org'
											onClick={(e) => {
												//setOrgDropdownSelected(1);
												dispatch(currentOrgTabs(1));
												handleClose(e);
												handleTabMenuChange(2);
											}}
										>
											<ListItemAvatar>
												<ManageOrgIcon />
											</ListItemAvatar>
											<ListItemText primary={t('manageOrganizationLabel')} />
										</ListItem>
									</List>
								</Box>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</>
	);
};
