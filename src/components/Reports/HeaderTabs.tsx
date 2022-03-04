import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Tab, Tabs, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ReportsIcon, TeamReportsIcon, OrgReportsIcon, OrgIcon } from './svg/CommonSvgIcon';
import { PopperMenu } from '../Admin/CommonComponent/PopperMenu';
import { BottomArrowIcon } from '../Admin/svg/CommonSvgIcon';

export const ReportTabPanel: React.FC<any> = (props: any) => {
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

ReportTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `report-tabpanel-${index}`,
		'aria-controls': `admin-tabpanel-${index}`,
	};
}

export const HeaderTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected = 0 } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	return (
		<>
			<Tabs className='admin-tabs report-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Report Tabs'>
				<Tab icon={<ReportsIcon />} label={t('myReportsLabel')} value={0} {...a11yProps(0)} />
				<Tab
					aria-haspopup='true'
					onClick={handleClick}
					icon={<TeamReportsIcon />}
					label={
						<>
							{t('teamReportsLabel')}
							<BottomArrowIcon />
						</>
					}
					value={1}
					className={open ? 'menu-open' : ''}
					{...a11yProps(1)}
				/>
				<Tab icon={<OrgReportsIcon />} label={t('orgReportLabel')} value={2} {...a11yProps(2)} />
			</Tabs>
			<PopperMenu
				anchorEl={anchorEl}
				open={open}
				handleClose={handleClose}
				connectorIcon={true}
				popperClassName={'popper-menu popper-menu-type1 popper-team-menu'}
				popperPlacement={'bottom-start'}
				{...props}
				children={
					<>
						<ListItem onClick={handleClose}>
							<ListItemAvatar>
								<Avatar className='all-team'>
									<OrgIcon />
								</Avatar>
							</ListItemAvatar>
							<ListItemText primary={'All Teams'} />
						</ListItem>
						<ListItem onClick={handleClose}>
							<ListItemAvatar>
								<Avatar>GM</Avatar>
							</ListItemAvatar>
							<ListItemText primary={'Infopro Learning'} />
						</ListItem>
						<ListItem onClick={handleClose}>
							<ListItemAvatar>
								<Avatar
									src={
										'https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/2cae35e2-ba69-44bd-9d59-91875e3e3bd7.jpg'
									}
								></Avatar>
							</ListItemAvatar>
							<ListItemText primary={'Unlock Talent'} />
						</ListItem>
					</>
				}
			></PopperMenu>
		</>
	);
};
