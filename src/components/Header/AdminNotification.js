/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import {
	Badge,
	Box,
	IconButton,
	Drawer,
	ListItemText,
	Typography,
	Tabs,
	Tab,
	List,
	ListItem,
	Avatar,
	Tooltip,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { DeleteIcon } from '../../config/svg/CommonSvg';
import { NotificationIcon } from '../../config/svg/HeaderActionSvg';
import { getTime, getUserName } from '../../config/utils';
import AlertDialog from '../Common/Dialog';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { useSnackbar } from 'notistack';
import Feedback from '../Feedback';
import { ORGANIZATIONS } from '../../config/app-url';
import { useHistory } from 'react-router-dom';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import NotificationImage from '../../images/notification.svg';
import { Enums } from '../../config/enums';
import LinearLoader from '../Common/Loader';

function NotificationTabPanel(props) {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`notification-tabpanel-${index}`}
			aria-labelledby={`notification-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={3}>{children}</Box>}
		</Box>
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

export default function AdminNotification(props) {
	const history = useHistory();
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [openNotification, setOpenNotification] = useState(false);
	const [value, setValue] = useState(0);
	const [modalOpen, setModalOpen] = useState(false);
	const [notificationId, setNotificationId] = useState(0);
	const [feedbackRedirection, setFeedbackRedirection] = useState(false);
	const [feedbackData, setFeedbackData] = useState();
	const [feedbackType, setFeedbackType] = useState(0);
	const [notificationBy, setNotificationBy] = useState(0);
	const { t } = useTranslation();
	const { deleteNotificationSuccess, resetNotification } = props;
	const { enqueueSnackbar } = useSnackbar();

	/** call fetch notification at initial loading */
	useEffect(() => {
		const data = `EmployeeId=${userDetail.employeeId}`;
		props.adminUnreadNotification(data);
		setAllAlertRead(false);
		return () => {
			setModalOpen(false);
			resetNotification();
		};
	}, []);

	/** delete notification tracking to show snackbar */
	useEffect(() => {
		if (deleteNotificationSuccess) {
			enqueueSnackbar(t('deleteNotification'), { variant: 'success', autoHideDuration: 5000 });
			resetNotification();
		}
	}, [deleteNotificationSuccess]);

	const [pageIndex, setPageIndex] = useState(1);
	const pageSize = 10;
	const [notificationData, setNotificationData] = useState([]);
	const [alertData, setAlertData] = useState([]);
	const [loader, setLoader] = useState(false);
	const [showLoadMore, setShowLoadMore] = useState(false);

	/** fetch notifications */
	const fetchAdminNotifications = async (pgIndex) => {
		if (userDetail && userDetail.employeeId) {
			setLoader(true);
			setPageIndex(pgIndex + 1);
			const response = await props.fetchNotificationForAdmin(
				`EmployeeId=${userDetail.employeeId}&NotificationType=1&pageIndex=${pgIndex + 1}&pageSize=${pageSize}`
			);
			if (response.data.status === Enums.STATUS_SUCCESS) {
				if (
					response?.data?.entity.totalPages > 1 &&
					response?.data?.entity.totalPages > response?.data?.entity.pageIndex
				) {
					setShowLoadMore(true);
				} else {
					setShowLoadMore(false);
				}

				if (pgIndex === 0) {
					setNotificationData(response?.data?.entity.records);
				} else {
					setNotificationData([...notificationData, ...response?.data?.entity.records]);
				}
			}
			setLoader(false);
		}
	};

	/** fetch alerts */
	const fetchAdminAlerts = async (pgIndex) => {
		if (userDetail && userDetail.employeeId) {
			setLoader(true);
			setPageIndex(pgIndex + 1);
			const response = await props.fetchNotificationForAdmin(
				`EmployeeId=${userDetail.employeeId}&NotificationType=2&pageIndex=${pgIndex + 1}&pageSize=${pageSize}`
			);
			if (response.data.status === Enums.STATUS_SUCCESS) {
				if (
					response?.data?.entity.totalPages > 1 &&
					response?.data?.entity.totalPages > response?.data?.entity.pageIndex
				) {
					setShowLoadMore(true);
				} else {
					setShowLoadMore(false);
				}

				if (pgIndex === 0) {
					setAlertData(response?.data?.entity.records);
				} else {
					setAlertData([...alertData, ...response?.data?.entity.records]);
				}
			}
			setLoader(false);
		}
	};

	/** open notification drawer */
	const handleNotificationOpen = () => {
		setNotificationData([]);
		setAlertData([]);
		if (
			props?.adminUnreadNotificationResult.notificationCount === 0 &&
			props?.adminUnreadNotificationResult.alertCount > 0
		) {
			setValue(1);
			setShowLoadMore(false);
			fetchAdminAlerts(0);
		} else {
			setValue(0);
			setShowLoadMore(false);
			fetchAdminNotifications(0);
		}
		setNotificationId(0);
		setFeedbackRedirection(false);
		setFeedbackData({});
		setFeedbackType(0);
		setNotificationBy(0);
		setOpenNotification(true);
	};

	/** close notification drawer */
	const handleNotificationClose = () => {
		setModalOpen(false);
		setOpenNotification(false);
	};

	/** Tab change */
	const handleTabChange = (event, newValue) => {
		event.preventDefault();
		setValue(newValue);
	};

	/** deleting notification */
	const deleteNotification = (event, id) => {
		event.preventDefault();
		setNotificationId(id);
		setModalOpen(true);
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		e.stopPropagation();
		if (type === 1) {
			props.deleteNotification(notificationId);
			const element = document.getElementById(`notification${notificationId}`);
			if (element) {
				element.parentNode.removeChild(element);
			}
			setModalOpen(false);
		}
		setModalOpen(false);
		setNotificationId(0);
	};

	const resetNotificationData = () => {
		setFeedbackRedirection(false);
		setFeedbackData({});
		setNotificationBy(0);
		setFeedbackType(0);
	};

	/** read single notification */
	const readNotifications = async (e, item) => {
		e.preventDefault();
		try {
			props.readSingleNotification(item.id).then((resp) => {
				if (resp) {
					const element = document.getElementById(`notification${item.id}`);
					if (element) {
						element.classList.remove('unread-message');
					}
				}
				const data = `employeeId=${userDetail.employeeId}`;
				props.adminUnreadNotification(data);
			});
			if (item.url && item.url.includes('Organization')) {
				const itemArray = item.url.split('/');
				const parentId = itemArray[1] ? parseInt(itemArray[1]) : 0;
				const orgId = itemArray[2] ? parseInt(itemArray[2]) : 0;
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: `Organization/${parentId}/${orgId}`,
					})
				);
				handleNotificationClose();
				history.push(ORGANIZATIONS);
				props.updateRoute(ORGANIZATIONS);
			}
		} catch (err) {}
	};

	const [allAlertRead, setAllAlertRead] = useState(false);
	const readAlerts = async (e) => {
		e.preventDefault();
		try {
			if (userDetail && userDetail.employeeId) {
				const data = `employeeId=${userDetail.employeeId}`;
				const resp = await props.readAlerts(data);
				if (resp) {
					props.adminUnreadNotification(data);
					setAllAlertRead(false);
				}
			}
		} catch (err) {}
	};

	/** render notification tab */
	const getNotificationTab = (tab, text) => {
		const count =
			tab === 0
				? parseInt(props?.adminUnreadNotificationResult.notificationCount)
				: parseInt(props?.adminUnreadNotificationResult.alertCount);

		return count > 0 ? (
			<Badge color='secondary' variant='dot' invisible={count === 0}>
				{text}
			</Badge>
		) : (
			text
		);
	};

	return (
		<Box className='notification-area' id='notification-area'>
			<Tooltip title={t('notificationLabel')} arrow>
				<IconButton
					className={
						parseInt(props?.adminUnreadNotificationResult.notificationCount) +
							parseInt(props?.adminUnreadNotificationResult.alertCount) >
						0
							? 'notification-btn notification-btn-alert'
							: 'notification-btn'
					}
					aria-label='open notification'
					onClick={handleNotificationOpen}
					id='notification-btn'
				>
					<Badge
						variant='dot'
						className='chat-bubble'
						color='secondary'
						invisible={
							parseInt(props?.adminUnreadNotificationResult.notificationCount) +
								parseInt(props?.adminUnreadNotificationResult.alertCount) ===
							0
						}
					>
						<NotificationIcon />
						<AnimatedIcon className='' width='16' type='image/svg+xml' alt='UserImage' imagePath={NotificationImage} />
					</Badge>
				</IconButton>
			</Tooltip>
			<Drawer
				className='notification-drawer'
				anchor='right'
				open={openNotification}
				onEscapeKeyDown={handleNotificationClose}
				onBackdropClick={handleNotificationClose}
			>
				<IconButton
					className='drawer-close-btn'
					id='drawer-close-btn'
					aria-label={t('NotificationAriaLabel')}
					onClick={handleNotificationClose}
				>
					<RightArrowIcon />
				</IconButton>

				<Box className='notification-tabs-area' id='notification-tabs-area'>
					<Tabs value={value} onChange={handleTabChange} aria-label={t('NotificationTabsAriaLabel')}>
						<Tab
							label={getNotificationTab(0, 'Notifications')}
							{...a11yProps(0)}
							onClick={() => {
								setAlertData([]);
								setNotificationData([]);
								setShowLoadMore(false);
								fetchAdminNotifications(0);
							}}
							id='notification-tab'
						/>
						<Tab
							label={getNotificationTab(1, 'Alerts')}
							{...a11yProps(1)}
							onClick={(e) => {
								setAlertData([]);
								setNotificationData([]);
								setShowLoadMore(false);
								fetchAdminAlerts(0);
								readAlerts(e);
							}}
							id='alert-tab'
						/>
					</Tabs>
					{loader && <LinearLoader data={props.listNotificationForAdminSuccess} />}
					<NotificationTabPanel value={value} index={0} id='notification-tab-content'>
						<List autoFocusItem={openNotification} id='menu-list-grow'>
							{props?.adminUnreadNotificationResult.notificationCount ? (
								<Typography className='unread-message-count'>
									{t('unreadMessages', { unreadCount: props?.adminUnreadNotificationResult.notificationCount })}
								</Typography>
							) : (
								<></>
							)}
							{notificationData && notificationData.length > 0 ? (
								notificationData.map((item) => (
									<ListItem
										key={`notification${item.id}`}
										id={`notification-${item.id}`}
										style={{ cursor: 'pointer' }}
										className={!item.isRead ? 'unread-message' : ''}
									>
										{item.imagePath ? (
											<Avatar id={`notification-avatar-${item.id}`} className='avatar-type3' src={item.imagePath} />
										) : (
											<Avatar id={`notification-avatar-${item.id}`} className='avatar-type3'>
												{getUserName(item)}
											</Avatar>
										)}
										<ListItemText onClick={(e) => readNotifications(e, item)}>
											<Typography
												id={`notification-msg-${item.id}`}
												component='p'
												dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
											/>
											<Typography id={`created-on-${item.id}`} variant='body2'>
												{getTime(item.createdOn)}
											</Typography>
										</ListItemText>
										<Box
											id={`notification-delete-${item.id}`}
											className='notification-delete'
											role='button'
											onClick={(e) => deleteNotification(e, item.id)}
										>
											<DeleteIcon />
										</Box>
									</ListItem>
								))
							) : loader ? (
								<></>
							) : (
								<ListItem className='no-notification'>
									<ListItemText>
										<Typography component='p'>{t('noNotification')}</Typography>
									</ListItemText>
								</ListItem>
							)}

							{notificationData && showLoadMore && (
								<ListItem class='load-more-link'>
									<ListItemText
										onClick={(e) => {
											fetchAdminNotifications(pageIndex || 0);
										}}
										id='notification-load-more'
									>
										{loader ? (
											<Box className='spinner'>
												<Box className='bounce1'></Box>
												<Box className='bounce2'></Box>
												<Box className='bounce3'></Box>
											</Box>
										) : (
											t('Load More')
										)}
									</ListItemText>
								</ListItem>
							)}
						</List>
					</NotificationTabPanel>
					<NotificationTabPanel value={value} index={1} id='alert-tab-content'>
						<List id='menu-list-grow'>
							{props?.adminUnreadNotificationResult.alertCount ? (
								<Typography className='unread-message-count'>
									{t('unreadMessages', { unreadCount: props?.adminUnreadNotificationResult.alertCount })}
								</Typography>
							) : (
								<></>
							)}
							{alertData && alertData.length > 0 ? (
								alertData.map((item) => (
									<ListItem
										key={`alert${item.id}`}
										id={`alert-${item.id}`}
										className={!item.isRead || !allAlertRead ? 'unread-message' : ''}
									>
										<Avatar id={`alert-icon-${item.id}`}>!</Avatar>
										<ListItemText
											id={`alert-msg-${item.id}`}
											primary={<span dangerouslySetInnerHTML={{ __html: item.notificationsMessage }} />}
										/>
									</ListItem>
								))
							) : loader ? (
								<></>
							) : (
								<ListItem className='no-notification'>
									<ListItemText>
										<Typography component='p'>{t('noAlerts')}</Typography>
									</ListItemText>
								</ListItem>
							)}
							{alertData && showLoadMore && (
								<ListItem class='load-more-link'>
									<ListItemText
										onClick={(e) => {
											fetchAdminAlerts(pageIndex || 0);
										}}
										id='alert-load-more'
									>
										{loader ? (
											<Box className='spinner'>
												<Box className='bounce1'></Box>
												<Box className='bounce2'></Box>
												<Box className='bounce3'></Box>
											</Box>
										) : (
											t('Load More')
										)}
									</ListItemText>
								</ListItem>
							)}
						</List>
					</NotificationTabPanel>
				</Box>

				{modalOpen && (
					<AlertDialog
						message={t('notificationDeleteMessage')}
						handleCloseModal={handleCloseModal}
						modalOpen={modalOpen}
					/>
				)}
			</Drawer>
			{feedbackRedirection && (
				<Feedback
					objId={0}
					objective={feedbackData ? feedbackData.entity : {}}
					feedbackDetailId={feedbackData ? feedbackData.feedbackDetailId : 0}
					feedbackRequestId={feedbackData ? feedbackData.feedbackRequestId : 0}
					{...props}
					userDetail={userDetail}
					feedbackRedirection={feedbackRedirection}
					showGiveFeedback={feedbackType}
					notificationBy={notificationBy}
					resetNotificationData={resetNotificationData}
					setFeedback={() => {}}
				/>
			)}
		</Box>
	);
}
