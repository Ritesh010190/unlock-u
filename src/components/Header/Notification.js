import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Badge, Box, IconButton, Drawer, ListItemText, Typography, Tabs, Tab, List, ListItem, Avatar } from '@material-ui/core';
import { NotificationIcon, RightArrowIcon } from '../../config/svg/NotificationSvg';
import { getTime } from '../../config/utils';
import { APPID } from '../../config/constant';

function NotificationTabPanel(props) {
	const { children, value, index, ...other } = props;

	return (
		<div
			role='tabpanel'
			hidden={value !== index}
			id={`notification-tabpanel-${index}`}
			aria-labelledby={`notification-tab-${index}`}
			{...other}
		>
			{value === index && (
				<Box p={3}>
					<Typography>{children}</Typography>
				</Box>
			)}
		</div>
	);
}
NotificationTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index) {
	return {
		id: `notification-tab-${index}`,
		'aria-controls': `notification-tabpanel-${index}`,
	};
}

export default function Notification(props) {
	const userDetail = JSON.parse(localStorage.getItem('userDetail'));

	const [openNotification, setOpenNotification] = useState(false);
	const [value, setValue] = useState(0);

	const handleNotificationOpen = () => {
		setOpenNotification(true);
	};
	const handleNotificationClose = () => {
		setOpenNotification(false);
	};

	const handleTabChange = (event, newValue) => {
		setValue(newValue);
	};

	useEffect(() => {
		if (userDetail?.employeeId) {
			const data = `employeeId=${userDetail.employeeId}&appid=${APPID}`;
			props.fetchNotification(data);
		}
	}, []);

	return (
		<div className='notification-area'>
			<IconButton className='notification-btn' aria-label='open notification' onClick={handleNotificationOpen}>
				<Badge
					variant='dot'
					badgeContent={props.listNotificationResult.totalUnreadNotifications}
					className='chat-bubble'
					color='secondary'
					showZero={false}
				>
					<NotificationIcon />
				</Badge>
			</IconButton>
			<Drawer className='notification-drawer' anchor='right' open={openNotification}>
				<IconButton className='notification-btn' aria-label='open notification' onClick={handleNotificationClose}>
					<RightArrowIcon />
				</IconButton>
				{ props.listNotificationSuccess && 
					<div className='notification-tabs-area'>
						<Tabs value={value} onChange={handleTabChange} aria-label='notification tabs'>
							<Tab
								label={
									props.listNotificationResult.unreadNotifications[0].countUnreadNotifications > 0 ? (
										<Badge color='secondary' variant='dot' invisible={props.listNotificationResult.unreadNotifications[0].countUnreadNotifications === 0}>
											Notification
										</Badge>
									) : (
										'Notification'
									)
								}
								{...a11yProps(0)}
							/>
							<Tab
								label={
									props.listNotificationResult.unreadNotifications[1].countUnreadNotifications > 0 ? (
										<Badge color='secondary' variant='dot' invisible={props.listNotificationResult.unreadNotifications[1].countUnreadNotifications === 0}>
											Alerts
										</Badge>
									) : (
										'Alerts'
									)
								}
								{...a11yProps(1)}
							/>
						</Tabs>
						<NotificationTabPanel value={value} index={0}>
							<List autoFocusItem={openNotification} id='menu-list-grow'>
								{props.listNotificationResult.getMessage && props.listNotificationResult.getMessage.length > 0 ? (
									props.listNotificationResult.getMessage.map((item) => (
										<ListItem
											key={item.id}
											style={{ cursor: 'pointer' }}
											className={item.isRead === false ? 'unread-background' : ''}
										>
											{ item.imagePath ? (
												<Avatar src={item.imagePath} />
											) : (
												<Avatar>
													{
														`${item.firstName ? item.firstName.charAt(0) : ''}${
															item.lastName ? item.lastName.charAt(0) : ''
														}`}
												</Avatar>
											)}
											<ListItemText>
												<Typography component='div'>{item.notificationsMessage}</Typography>
											</ListItemText>
											<Typography component="p">
                                                {getTime(item.createdOn)}
                                            </Typography>
											{/* <ListItemText primary={<div dangerouslySetInnerHTML={{ __html: item.notificationsMessage }} />} /> */}
										</ListItem>
									))
								) : (
									<ListItem>
										<ListItemText>
											<Typography component='p'>{'No New Notification'}</Typography>
										</ListItemText>
									</ListItem>
								)}
							</List>
						</NotificationTabPanel>
						<NotificationTabPanel value={value} index={1}>
							<List>
								{props.listNotificationResult.getSystem && props.listNotificationResult.getSystem.length > 0 ? (
									props.listNotificationResult.getSystem.map((item) => (
										<ListItem key={item.id} className={item.isRead === false ? 'unread-background' : ''}>
											<ListItemText primary={<span dangerouslySetInnerHTML={{ __html: item.notificationsMessage }} />} />
										</ListItem>
									))
								) : (
									<ListItem>
										<ListItemText>
											<Typography component='p'>{'No New Alerts'}</Typography>
										</ListItemText>
									</ListItem>
								)}
							</List>
						</NotificationTabPanel>
					</div>
				}
			</Drawer>
		</div>
	);
}
