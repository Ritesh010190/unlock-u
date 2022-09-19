/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';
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
	Button,
	Collapse,
	Tooltip,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	MenuList,
	MenuItem,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { DeleteIcon, KebabIcon } from '../../config/svg/CommonSvg';
import { NotificationIcon } from '../../config/svg/HeaderActionSvg';
import { getQuarterStartEnd, getSelectedCycle, getTime, getUserName } from '../../config/utils';
import AlertDialog from '../Common/Dialog';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { useSnackbar } from 'notistack';
import Feedback from '../Feedback';
import { HOME, USER_VIEW } from '../../config/app-url';
import { useHistory } from 'react-router-dom';
import PersonalFeedbackMenu from '../PersonalFeedback';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import NotificationImage from '../../images/notification.svg';
import NoNotificationImage from '../../images/notification-blank.svg';
import { Enums } from '../../config/enums';
import LinearLoader from '../Common/Loader';
import { OKRButton } from '../Common/OKRButton';
import { MarkReadIcon } from '../../config/svg/DrawerSvg';
import { fetchNotificationForTabs } from '../../action/notification';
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
			{value === index && <Box>{children}</Box>}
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

export default function Notification(props) {
	const history = useHistory();
	const dispatch = useDispatch();
	const { notificationTabData } = useSelector((state) => state.notificationReducer);
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [openNotification, setOpenNotification] = useState(false);
	const [value, setValue] = useState(0);
	const [modalOpen, setModalOpen] = useState({ open: false, message: null, type: null, data: null });
	// const [notificationId, setNotificationId] = useState(0);
	const [feedbackRedirection, setFeedbackRedirection] = useState(false);
	const [feedbackData, setFeedbackData] = useState();
	const [feedbackType, setFeedbackType] = useState(0);
	const [notificationBy, setNotificationBy] = useState(0);
	const [pfRedirection, setPFRedirection] = useState(false);
	const [showPersonalFeedback, setShowPersonalFeedback] = useState('');
	const { t } = useTranslation();
	const { deleteNotificationSuccess, resetNotification, personalFeedbackAcceptReject } = props;
	const { enqueueSnackbar } = useSnackbar();
	const isLocked = props.listOkrResult && props.listOkrResult.isLocked;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const [notSameCycleId, setNotSameCycleId] = useState(false);
	// const [isCancel, setIsCancel] = useState(false);
	const [cycleYear, setCycleYear] = useState(null);
	const [quarterSymbol, setQuarterSymbol] = useState(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [openNotificationMenu, setOpenNotificationMenu] = useState(false);
	const [pageIndex, setPageIndex] = useState(0);
	const pageSize = 10;
	const [notificationData, setNotificationData] = useState([]);
	// const [alertData, setAlertData] = useState([]);
	const [loader, setLoader] = useState(false);
	const [showLoadMore, setShowLoadMore] = useState(false);
	// const [allAlertRead, setAllAlertRead] = useState(false);

	useEffect(() => {
		if (notificationTabData) {
			getNotificationTabData(notificationTabData, pageIndex - 1);
		}
	}, [notificationTabData]);
	/** call fetch notification at initial loading */
	useEffect(() => {
		const data = `EmployeeId=${userDetail.employeeId}`;
		props.userUnreadNotification(data);
		// setAllAlertRead(false);
		redirectToUrl();
		return () => {
			setModalOpen({ open: false, message: null, type: null, data: null });
			resetNotification();
		};
	}, []);

	/** delete notification tracking to show snackbar */
	useEffect(() => {
		if (deleteNotificationSuccess) {
			enqueueSnackbar(t('deleteNotification'), {
				variant: 'success',
				autoHideDuration: 5000,
				transitionDuration: { enter: 500, exit: 500 },
				TransitionComponent: Collapse,
			});
			resetNotification();
		}
	}, [deleteNotificationSuccess]);

	const redirectToCycle = (cycleId, redirect = '') => {
		const cycleDetails = JSON.parse(getLocalStorageItem('cycleDetail'));
		// if (isPeopleView === 'peopleView') {
		// 	history.push(USER_VIEW);
		// }
		if (props.teamCycleDetails1?.length) {
			let cycleObj = getSelectedCycle(cycleId, props.teamCycleDetails1);
			if (cycleObj?.quarter) {
				removeLocalStorageItem('isPeopleViewRedirectionInProgress', true);
				props.updateCurrentCycleId(cycleObj?.quarter);
				// history.push(HOME);
			}
		} else if (cycleDetails?.cycleDetails.length) {
			let cycleObj = getSelectedCycle(cycleId, cycleDetails?.cycleDetails);
			if (cycleObj?.quarter) {
				removeLocalStorageItem('isPeopleViewRedirectionInProgress', true);
				props.updateCurrentCycleId(cycleObj?.quarter);
			}
		}
		if (redirect === 'home') {
			setTimeout(() => {
				history.push(HOME);
			}, 1000);
		}
	};

	/** fetch notifications */
	const fetchNotifications = async (pgIndex, tabType) => {
		if (userDetail && userDetail.employeeId) {
			setLoader(true);
			setPageIndex(pgIndex + 1);
			const queryParams = `NotificationTabID=${tabType + 1}&pageIndex=${pgIndex}&pageSize=${pageSize}`;
			console.log('queryParams', queryParams);
			const currentQueryParams = `EmployeeId=${userDetail.employeeId}&NotificationType=1&pageIndex=${
				pgIndex + 1
			}&pageSize=${pageSize}`;
			// const response = await props.fetchNotification(currentQueryParams);
			dispatch(fetchNotificationForTabs(currentQueryParams));
		}
	};
	const getNotificationTabData = (response, pgIndex) => {
		if (response?.data?.status === Enums.STATUS_SUCCESS) {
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
		setTimeout(() => {
			redirectToUrl();
		}, 1000);
	};

	/** fetch alerts */
	// const fetchAlerts = async (pgIndex) => {
	// 	if (userDetail && userDetail.employeeId) {
	// 		setLoader(true);
	// 		setPageIndex(pgIndex + 1);
	// 		const response = await props.fetchNotification(
	// 			`EmployeeId=${userDetail.employeeId}&NotificationType=2&pageIndex=${pgIndex + 1}&pageSize=${pageSize}`
	// 		);
	// 		if (response.data.status === Enums.STATUS_SUCCESS) {
	// 			if (
	// 				response?.data?.entity.totalPages > 1 &&
	// 				response?.data?.entity.totalPages > response?.data?.entity.pageIndex
	// 			) {
	// 				setShowLoadMore(true);
	// 			} else {
	// 				setShowLoadMore(false);
	// 			}

	// 			if (pgIndex === 0) {
	// 				setAlertData(response?.data?.entity.records);
	// 			} else {
	// 				setAlertData([...alertData, ...response?.data?.entity.records]);
	// 			}
	// 		}
	// 		setLoader(false);
	// 	}
	// };

	/** redirect from the notification*/
	const redirectToUrl = () => {
		let redirectUrl = getLocalStorageItem('redirectUrl');
		if (Boolean(redirectUrl)) {
			redirectUrl = JSON.parse(redirectUrl);
			if (redirectUrl.url && redirectUrl.url.includes('/')) {
				if (redirectUrl.url && redirectUrl.url.includes('krAssignmentOpenDrawer')) {
					//it's for email redirection to open accept/decline KR
				} else {
					readNotifications('', redirectUrl);
					removeLocalStorageItem('redirectUrl');
				}
			}
		}
	};

	/** open notification drawer */
	const handleNotificationOpen = () => {
		props.showNotification(false);
		setNotificationData([]);
		// setAlertData([]);
		// if (
		// 	props?.userUnreadNotificationResult.notificationCount === 0 &&
		// 	props?.userUnreadNotificationResult.alertCount > 0
		// ) {
		// 	setValue(1);
		// 	setAllAlertRead(false);
		// 	setShowLoadMore(false);
		// 	fetchAlerts(0);
		// } else {
		setValue(0);
		setShowLoadMore(false);
		fetchNotifications(0, 0);
		// }
		// setNotificationId(0);
		setFeedbackRedirection(false);
		setFeedbackData({});
		setFeedbackType(0);
		setNotificationBy(0);
		setOpenNotification(true);
	};

	/** close notification drawer */
	const handleNotificationClose = () => {
		setModalOpen({ open: false, message: null, type: null, data: null });
		setOpenNotification(false);
	};

	/** tab change */
	const handleTabChange = (event, newValue) => {
		event.preventDefault();
		setValue(newValue);
	};

	/** deleting notification */
	const deleteNotification = (event, id) => {
		event.preventDefault();
		// setNotificationId(id);
		setNotSameCycleId(false);
		const data = {
			records: notificationData,
			id,
		};
		setModalOpen({
			open: true,
			message: t('notificationDeleteMessage'),
			type: 'Single Delete',
			data,
		});
	};

	const markAsReadNotification = (event, item) => {
		event.preventDefault();
		// setNotificationId(id);
		setNotSameCycleId(false);
		readNotificationAPICall('Single', item, value + 1);
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		e.stopPropagation();
		if (type === 2) {
			console.log(modalOpen);
			if (modalOpen.type === 'Single Delete') {
				const { id, records } = modalOpen.data || {};
				console.log(id, records);
				// All Call to delete single record
				// props.deleteNotification(id);

				// const element = document.getElementById(`notification-${notificationId}`);
				// if (element) {
				// 	element.parentNode.removeChild(element);
				// }
				const updatedData = notificationData.filter((item) => item.id !== id);
				setNotificationData([...updatedData]);
			} else if (modalOpen.type === t('deleteAllLevel')) {
				const { NotificationTabID, records, tab } = modalOpen.data || {};
				console.log(NotificationTabID, records, tab);
			}
		}
		setQuarterSymbol(null);
		setCycleYear(null);
		setModalOpen({ open: false, message: null, type: null, data: null });
		// setNotificationId(0);
	};

	const resetNotificationData = () => {
		setFeedbackRedirection(false);
		setFeedbackData({});
		setNotificationBy(0);
		setFeedbackType(0);
		setPFRedirection(false);
		setShowPersonalFeedback('');
	};

	const openPersonalFeedback = (type) => {
		handleNotificationClose();
		setPFRedirection(true);
		setShowPersonalFeedback(type);
	};

	const handleNotesDifferentCycleItem = async (e, item) => {
		const cycleId = getLocalStorageItem('cycleId') || 0;
		const itemArray = item.url && item.url.split('/');
		const noteId = itemArray[1] ? parseInt(itemArray[1]) : 0;
		const goalType = itemArray[2] ? parseInt(itemArray[2]) : 0;
		const goalId = itemArray[3] ? parseInt(itemArray[3]) : 0;
		const notesCycleId = itemArray[4] ? parseInt(itemArray[4]) : 0;
		let employeeId = null;
		handleReadNotification(item);
		// if (item?.url.toLowerCase().includes('notes') && parseInt(notesCycleId) < parseInt(currentCycleId)) {
		// 	const cycleDetails = JSON.parse(getLocalStorageItem('cycleDetail'));
		// 	let quarter = null;
		// 	const cycle = cycleDetails.cycleDetails.find(item => {
		// 		const q = item.quarterDetails.find(it => it.organisationCycleId === notesCycleId);
		// 		if (q) {
		// 			quarter = q;
		// 			return true;
		// 		}
		// 		return false;
		// 	});
		// 	if (cycle && quarter) {
		// 		setCycleYear(cycle.year);
		// 		setQuarterSymbol(quarter.symbol);
		// 	}
		// 	setIsCancel(true)
		// 	setNotSameCycleId(true)
		// 	setModalOpen({ open: true, message: null, type: null, data: null })
		// } else

		if (item?.url.toLowerCase().includes('notes') && parseInt(notesCycleId) !== parseInt(cycleId)) {
			setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
			props.resetOkr();
			history.push(USER_VIEW);
			removeLocalStorageItem('currentUser');
			// redirectToCycle(notesCycleId);
			const data = `empId=${employeeId ? employeeId : item.notificationsBy}`;
			const resp = await props.getUserById(data);
			if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
				if (resp.data.entityList) {
					setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
					history.push(USER_VIEW);
				}
				setLocalStorageItem(
					'notesHighlight',
					JSON.stringify({
						noteId: noteId,
						goalType: goalType,
						goalId: goalId,
						employeeId: item.notificationsBy,
					})
				);
				redirectToCycle(notesCycleId, 'peopleView');
			}
		} else if (item?.url.toLowerCase().includes('notes')) {
			removeLocalStorageItem('currentUser');
			const data = `empId=${employeeId ? employeeId : item.notificationsBy}`;
			const resp = await props.getUserById(data);
			if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
				if (resp.data.entityList) {
					setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
				}
				props.resetOkr();
				handleNotificationClose();
				setLocalStorageItem(
					'notesHighlight',
					JSON.stringify({
						noteId: noteId,
						goalType: goalType,
						goalId: goalId,
						employeeId: item.notificationsBy,
					})
				);
				history.push(USER_VIEW);
			}
		}
	};

	const handleConversationsDifferentCycleItem = async (e, item) => {
		const cycleId = getLocalStorageItem('cycleId') || 0;
		const itemArray = item.url && item.url.split('/');
		const conversationId = itemArray[1] ? parseInt(itemArray[1]) : 0;
		const conversationGoalType = itemArray[2] ? parseInt(itemArray[2]) : 0;
		const conversationGoalId = itemArray[3] ? parseInt(itemArray[3]) : 0;
		const employeeId = itemArray[4] ? parseInt(itemArray[4]) : 0;
		const conversationsCycleId = itemArray[5] ? parseInt(itemArray[5]) : 0;
		handleReadNotification(item);

		if (item?.url.toLowerCase().includes('conversations') && parseInt(conversationsCycleId) !== parseInt(cycleId)) {
			if (employeeId === userDetail.employeeId) {
				setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
				removeLocalStorageItem('currentUser');
				//if request one to one Done on other's OKR
				props.resetOkr();
				setLocalStorageItem(
					'conversationHighlight',
					JSON.stringify({
						conversationId: conversationId,
						goalType: conversationGoalType,
						goalId: conversationGoalId,
						employeeId: employeeId,
					})
				);

				handleNotificationClose();
				setTimeout(() => {
					redirectToCycle(conversationsCycleId, 'home');
				}, 0);
			} else {
				setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
				props.resetOkr();
				history.push(USER_VIEW);
				removeLocalStorageItem('currentUser');
				//if request one to one Done on self OKR
				const data = `empId=${employeeId}`;
				const resp = await props.getUserById(data);
				if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
					if (resp.data.entityList) {
						setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
					}
					history.push(USER_VIEW);
					setLocalStorageItem(
						'conversationHighlight',
						JSON.stringify({
							conversationId: conversationId,
							goalType: conversationGoalType,
							goalId: conversationGoalId,
							employeeId: employeeId,
						})
					);
					redirectToCycle(conversationsCycleId);
				}
			}
		} else if (item?.url.toLowerCase().includes('conversations')) {
			if (employeeId === userDetail.employeeId) {
				//if request one to one Done on other's OKR
				removeLocalStorageItem('currentUser');
				props.resetOkr();
				setLocalStorageItem(
					'conversationHighlight',
					JSON.stringify({
						conversationId: conversationId,
						goalType: conversationGoalType,
						goalId: conversationGoalId,
						employeeId: employeeId,
					})
				);
				handleNotificationClose();
				history.push(HOME);
			} else {
				//if request one to one Done on self OKR
				const data = `empId=${employeeId}`;
				const resp = await props.getUserById(data);
				if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
					if (resp.data.entityList) {
						setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
					}
					handleNotificationClose();
					props.resetOkr();
					setLocalStorageItem(
						'conversationHighlight',
						JSON.stringify({
							conversationId: conversationId,
							goalType: conversationGoalType,
							goalId: conversationGoalId,
							employeeId: employeeId,
						})
					);
					history.push(USER_VIEW);
				}
			}
		}
	};

	const handleNotesDifferentCycle = (notification) => {
		const itemArray = notification.url && notification.url.split('/');
		if (itemArray && itemArray.length > 1) {
			const type = itemArray[4] ? parseInt(itemArray[4]) : 0;
			let flag = false;
			if (notification.url && notification.url.toLowerCase().includes('notes') && type > 0) {
				flag = true;
			} else {
				flag = false;
			}
			return flag;
		}
		return false;
	};

	const handleConversationsDifferentCycle = (notification) => {
		const itemArray = notification.url && notification.url.split('/');
		if (itemArray && itemArray.length > 1) {
			const type1 = itemArray[5] ? parseInt(itemArray[5]) : 0;
			let flag = false;
			if (notification.url && notification.url.toLowerCase().includes('conversations') && type1 > 0) {
				flag = true;
			} else {
				flag = false;
			}
			return flag;
		}
		return false;
	};

	const redirectToSelectedCycle = (cycleId) => {
		if (props.teamCycleData && props.teamCycleData.length && props.updateCurrentCycleId) {
			let cycleObj = getSelectedCycle(cycleId, props.teamCycleData);
			if (cycleObj.quarter) {
				props.updateCurrentCycleId(cycleObj.quarter);
			}
		} else if (getLocalStorageItem('cycleDetail')) {
			const cycleDetails = JSON.parse(getLocalStorageItem('cycleDetail'));
			if (cycleDetails.cycleDetails.length) {
				let cycleObj = getSelectedCycle(cycleId, cycleDetails.cycleDetails);
				if (cycleObj.quarter) {
					props.updateCurrentCycleId(cycleObj.quarter);
				}
			}
		}
	};

	const handleReadNotification = (item) => {
		props.readSingleNotification(item.id).then((resp) => {
			if (resp) {
				const element = document.getElementById(`notification${item.id}`);
				if (element) {
					element.classList.remove('unread-message');
				}
			}
			const data = `EmployeeId=${userDetail.employeeId}`;
			props.userUnreadNotification(data);
		});
	};

	/** read single notification */
	const readNotifications = async (e, item) => {
		if (Boolean(e)) {
			e.preventDefault();
		}
		try {
			callReadNotificationAPI(item);

			if (item.url && item.url.includes('teamOkr')) {
				removeLocalStorageItem('notificationRedirection');
				const itemArray = item.url && item.url.split('/');
				const goalId = itemArray[2] ? itemArray[2].trim() : 0;
				const cycleId = itemArray[3] ? itemArray[3].trim() : 0;
				const year = itemArray[4] ? itemArray[4].trim() : 0;
				const goalDetail = await props.getGoalsDetails(`goalObjectiveId=${goalId}&cycle=${cycleId}&year=${year}`);
				if (goalDetail.status === 200) {
					removeLocalStorageItem('currentUser');
					setLocalStorageItem(
						'notificationRedirection',
						JSON.stringify({
							url: HOME,
							tabToOpen: 'TEAMSOKR',
							data: item.url,
						})
					);
					handleNotificationClose();
					props.updateRoute(HOME);
					history.push(HOME);
				}
			} else if (item.url && item.url.includes('PersonalFeedback')) {
				const itemArray = item.url && item.url.split('/');
				const type = itemArray[1] ? parseInt(itemArray[1]) : 0;
				if (type === 1) {
					//1 --- give drawer --- if requested
					const feedbackRequestId = itemArray[2] ? parseInt(itemArray[2]) : 0;
					openPersonalFeedback('give');
					const pfDetail = await props.personalFeedbackDetail(`feedbackRequestId=${feedbackRequestId}`);
					if (pfDetail.status === 200) {
						setFeedbackData(pfDetail.data.entity);
					}
				} else if (type === 2) {
					//2 --- view drawer -- if gave feedback
					const feedbackDetailId = itemArray[2] ? parseInt(itemArray[2]) : 0;
					openPersonalFeedback('view');
					setFeedbackData({ feedbackDetailId: feedbackDetailId });
				} else if (type === 4) {
					//4 --- given PF listing drawer -- if commented on feedback
					const feedbackDetailId = itemArray[2] ? parseInt(itemArray[2]) : 0;
					openPersonalFeedback('viewListing');
					setFeedbackData({ feedbackDetailId: feedbackDetailId });
				}
			} else if (item.url && item.url.includes('Feedback')) {
				const itemArray = item.url && item.url.split('/');
				const type = itemArray[1] ? parseInt(itemArray[1]) : 0;
				const id = itemArray[2] ? parseInt(itemArray[2]) : 0;
				const orgCycleId = itemArray[5] ? parseInt(itemArray[5]) : 0;
				if (type && type === 3) {
					removeLocalStorageItem('currentUser');
					const employeeId = Boolean(itemArray[4]) ? parseInt(itemArray[4]) : 0;
					const goalType = Boolean(itemArray[3]) ? itemArray[3] : 0;
					if (employeeId === userDetail.employeeId) {
						//if request one to one Done on other's OKR
						setLocalStorageItem('goalType', goalType);
						setLocalStorageItem('highlightGoal', id);
						handleNotificationClose();
						if (orgCycleId !== parseInt(currentCycleId)) {
							redirectToSelectedCycle(orgCycleId);
							// history.push(HOME);
						} else {
							history.push(HOME);
						}
					} else {
						//if request one to one Done on self OKR
						const data = `empId=${employeeId}`;
						const goalId = id;
						const resp = await props.getUserById(data);
						if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
							if (resp.data.entityList) {
								setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
							}
							setLocalStorageItem('goalType', goalType);
							setLocalStorageItem('highlightGoal', goalId);
							setLocalStorageItem('highlightGoalKey', id);
							handleNotificationClose();
							props.resetOkr();
							if (orgCycleId !== parseInt(currentCycleId)) {
								redirectToSelectedCycle(orgCycleId);
								history.push(USER_VIEW);
							} else {
								history.push(USER_VIEW);
							}
						}
					}
				} else if (id && id !== 0 && type && type !== 0) {
					setNotificationBy(item.notificationsBy);
					setFeedbackType(type);
					const feedbackDetail = await props.redirectToFeedback(`feedbckRequestId=${id}`);
					if (feedbackDetail.status === 200) {
						setFeedbackRedirection(true);
						setFeedbackData({ ...feedbackDetail.data, feedbackRequestId: id, feedbackItem: item });
						handleNotificationClose();
					}
				}
			} else if (item.url && item.url.includes('Comments')) {
				const itemArray = item.url && item.url.split('/');
				const type = itemArray[1] ? itemArray[1].trim() : 0;
				const id = itemArray[2] ? itemArray[2].trim() : 0;
				const feedbackDetailId = itemArray[3] ? itemArray[3].trim() : 0;
				if (id && id !== 0 && type && type !== 0) {
					setNotificationBy(item.notificationsBy);
					setFeedbackType(type);
					const feedbackDetail = await props.redirectToFeedback(`feedbckRequestId=${id}`);
					if (feedbackDetail.status === 200) {
						setFeedbackRedirection(true);
						setFeedbackData({ ...feedbackDetail.data, feedbackRequestId: id, feedbackDetailId: feedbackDetailId });
						handleNotificationClose();
					}
				}
			} else if (item.url && item.url.includes('Contributors')) {
				const itemArray = item.url && item.url.split('/');
				const goalId = itemArray[1] ? itemArray[1].trim() : 0;
				let { currentYear } = getQuarterStartEnd();
				const year = getLocalStorageItem('year') || currentYear;
				const cycleId = getLocalStorageItem('cycleId') || 0;
				const goalDetail = await props.getGoalsDetails(`goalObjectiveId=${goalId}&cycle=${cycleId}&year=${year}`);
				if (goalDetail.status === 200) {
					removeLocalStorageItem('currentUser');
					setLocalStorageItem('highlightGoal', goalId);
					handleNotificationClose();
					history.push(HOME);
					props.updateRoute(HOME);
				}
			} else if (item.url && item.url.includes('Alignment')) {
				const itemArray = item.url && item.url.split('/');
				const goalId = itemArray[2] ? itemArray[2].trim() : 0;
				let { currentYear } = getQuarterStartEnd();
				const year = getLocalStorageItem('year') || currentYear;
				const cycleId = getLocalStorageItem('cycleId') || 0;
				const goalDetail = await props.getGoalsDetails(`goalObjectiveId=${goalId}&cycle=${cycleId}&year=${year}`);
				if (goalDetail.status === 200) {
					removeLocalStorageItem('currentUser');
					setLocalStorageItem('currentKey', goalId);
					setLocalStorageItem('highlightGoal', goalId);
					handleNotificationClose();
					history.push(HOME);
					props.updateRoute(HOME);
				}
			} else if (item.url && item.url.includes('KRAcceptDecline')) {
				// const krCycle = itemArray[5] ? parseInt(itemArray[5]) : 0;
				// redirectToCycle(krCycle);
				removeLocalStorageItem('currentUser');
				const itemArray = item.url && item.url.split('/');
				const krId = itemArray[2] ? parseInt(itemArray[2]) : 0; // this is objective id
				const objId = itemArray[3] ? parseInt(itemArray[3]) : 0; // this is kr id
				// props.resetOkr();
				setLocalStorageItem('highlightGoal', krId);
				setLocalStorageItem('highlightGoalKey', objId);
				setLocalStorageItem('goalType', objId);
				handleNotificationClose();
				history.push(HOME);
			} else if (item.url && item.url.includes('unlockaccount')) {
				// handles redirection click from email
				setLocalStorageItem('unlockUser', true);
				removeLocalStorageItem('redirectUrl');
				// history.push(HOME);
				window.history.replaceState(null, '', 'unlock-me'); //added this because page is getting refreshed twice
			} else if (item.url && item.url.includes('ChangeLeader')) {
				handleNotificationClose();
				history.push(HOME);
				props.updateRoute(HOME);
			} else if (item.url && item.url.includes('hightlightOKR')) {
				const itemArray = item.url && item.url.split('/');
				const id = itemArray[1] ? parseInt(itemArray[1]) : 0; // Objective id
				const goalType = Boolean(itemArray[2]) ? itemArray[2] : 0;
				removeLocalStorageItem('currentUser');
				setLocalStorageItem('goalType', goalType);
				setLocalStorageItem('highlightGoal', id);
				setLocalStorageItem('highlightGoalKey', id);
				// props.resetOkr();
				handleNotificationClose();
				history.push(HOME);
				props.updateRoute(HOME);
			} else if (item.url && item.url.includes('conversations')) {
				const itemArray = item.url && item.url.split('/');
				const conversationId = itemArray[1] ? parseInt(itemArray[1]) : 0;
				const conversationGoalType = itemArray[2] ? parseInt(itemArray[2]) : 0;
				const conversationGoalId = itemArray[3] ? parseInt(itemArray[3]) : 0;
				const employeeId = itemArray[4] ? parseInt(itemArray[4]) : 0;
				removeLocalStorageItem('currentUser');
				if (employeeId === userDetail.employeeId) {
					//if request one to one Done on other's OKR
					setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
					// props.resetOkr();
					// history.push(HOME);
					setLocalStorageItem(
						'conversationHighlight',
						JSON.stringify({
							conversationId: conversationId,
							goalType: conversationGoalType,
							goalId: conversationGoalId,
							employeeId: employeeId,
						})
					);
					removeLocalStorageItem('isPeopleViewRedirectionInProgress');
					handleNotificationClose();
					// if (item.cycleId !== currentCycleId) {
					// 	// setTimeout(() => {
					// 	redirectToCycle(parseInt(item.cycleId), 'home');
					// 	// }, 0);
					// }
				} else {
					//if request one to one Done on self OKR
					const data = `empId=${employeeId}`;
					const resp = await props.getUserById(data);
					// setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
					if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
						if (resp.data.entityList) {
							setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
						}
						props.resetOkr();
						setLocalStorageItem(
							'conversationHighlight',
							JSON.stringify({
								conversationId: conversationId,
								goalType: conversationGoalType,
								goalId: conversationGoalId,
								employeeId: employeeId,
							})
						);
						removeLocalStorageItem('isPeopleViewRedirectionInProgress');
						history.push(USER_VIEW);
					}
				}
			} else if (item.url && item.url.includes('notes')) {
				const itemArray = item.url && item.url.split('/');
				const noteId = itemArray[1] ? parseInt(itemArray[1]) : 0;
				const goalType = itemArray[2] ? parseInt(itemArray[2]) : 0;
				const goalId = itemArray[3] ? parseInt(itemArray[3]) : 0;
				const employeeId = itemArray[4] ? parseInt(itemArray[4]) : 0;
				// history.push(USER_VIEW);
				// removeLocalStorageItem('currentUser');
				props.resetOkr();
				const data = `empId=${employeeId ? employeeId : item.notificationsBy}`;
				const resp = await props.getUserById(data);
				// setLocalStorageItem('isPeopleViewRedirectionInProgress', true);
				if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
					if (resp.data.entityList) {
						setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
					}
					// props.resetOkr();
					setLocalStorageItem(
						'notesHighlight',
						JSON.stringify({
							noteId: noteId,
							goalType: goalType,
							goalId: goalId,
							employeeId: employeeId,
						})
					);
					removeLocalStorageItem('isPeopleViewRedirectionInProgress');
					history.push(USER_VIEW);
				}
			} else if (item.url && item.url.includes('people-view')) {
				setLocalStorageItem('LoginAs', 'user');
				if (item.noteId && item.noteId > 0) {
					setLocalStorageItem('notesHighlight', JSON.stringify(item));
				}
				if (item.conversationId && item.conversationId > 0) {
					setLocalStorageItem('conversationHighlight', JSON.stringify(item));
				}
				const data = 'empId=' + item.employeeId;
				const goalId = item.objectiveId;
				const resp = await props.getUserById(data);
				if (resp && resp.status === 200 && resp.data && resp.data.status === 200) {
					if (resp.data.entityList) {
						setLocalStorageItem('currentUser', JSON.stringify(resp.data.entityList[0]));
					}
					setLocalStorageItem('goalType', item.goalType);
					setLocalStorageItem('highlightGoal', goalId);
					removeLocalStorageItem('redirectUrl');
					if (parseInt(item.cycleId) !== parseInt(currentCycleId)) {
						redirectToSelectedCycle(parseInt(item.cycleId));
						history.push(USER_VIEW);
					} else {
						history.push(USER_VIEW);
					}
				}
			}
		} catch (err) {}
	};

	// const readAlerts = async (e) => {
	// 	e.preventDefault();
	// 	try {
	// 		if (userDetail && userDetail.employeeId) {
	// 			const data = `employeeId=${userDetail.employeeId}`;
	// 			const resp = await props.readAlerts(data);
	// 			if (resp) {
	// 				props.userUnreadNotification(data);
	// 				// setAllAlertRead(true);
	// 			}
	// 		}
	// 	} catch (err) {}
	// };

	/** render notification tab */
	// const getNotificationTab = (tab, text) => {
	// 	const count =
	// 		tab === 0
	// 			? parseInt(props?.userUnreadNotificationResult.notificationCount)
	// 			: parseInt(props?.userUnreadNotificationResult.alertCount);
	// 	return count ? (
	// 		<Badge color='secondary' variant='dot' invisible={count === 0}>
	// 			{text}
	// 		</Badge>
	// 	) : (
	// 		text
	// 	);
	// };

	const checkKrAssignment = (notification) => {
		const itemArray = notification.url && notification.url.split('/');
		if (itemArray && itemArray.length > 1) {
			const type = itemArray[4] ? parseInt(itemArray[4]) : 0; //=== 0 = action already been taken yet
			let flag = false;
			if (notification.url && notification.url.toLowerCase().includes('krassignment')) {
				if (type > 0) {
					flag = true;
				} else {
					flag = false;
				}
			} else {
				flag = false;
			}
			return flag;
		}
		return false;
	};

	const checkRequestOneOnOneIfAccpetedOrDeclined = (notification) => {
		const itemArray = notification.url && notification.url.split('/');
		if (itemArray && itemArray.length > 1) {
			const type = itemArray[1] ? parseInt(itemArray[1]) : 0;
			let flag = false;
			if (notification.url && notification.url.includes('PersonalFeedback')) {
				if (type === 3 && (notification.notificationTypeId === 6 || notification.notificationTypeId === 5)) {
					flag = true;
				} else {
					flag = false;
				}
			} else {
				flag = false;
			}
			return flag;
		}
		return false;
	};

	const checkRequestOneOnOneType = (notification) => {
		const itemArray = notification.url && notification.url.split('/');
		if (itemArray && itemArray.length > 1) {
			const type = itemArray[1] ? parseInt(itemArray[1]) : 0;
			let flag = false;
			if (notification.url && notification.url.includes('PersonalFeedback')) {
				if (type === 3 && notification.notificationTypeId === 4) {
					flag = true;
				} else {
					flag = false;
				}
			} else {
				flag = false;
			}
			return flag;
		}
		return false;
	};

	const requestOneOnOneAcceptOrReject = (_event, notification, status) => {
		try {
			const itemArray = notification.url && notification.url.split('/');
			const notificationsDetailId = notification.id ? notification.id : 0;
			const oneToOneDetailId = Boolean(itemArray) && itemArray.length && itemArray[2] ? parseInt(itemArray[2]) : 0;
			const requestData = {
				oneToOneDetailId,
				status, // 0=Reject, 1=Approve
				notificationsDetailId,
			};
			personalFeedbackAcceptReject(requestData)
				.then((response) => {
					if (Boolean(response) && response.data && response.data.status === 200) {
						const customMessage = `${t('NotificationRequestOneOnOneCustomMessage')} ${
							status === 1 ? t('NotificationAccepted') : t('NotificationRejected')
						} successfully`;
						enqueueSnackbar(customMessage, {
							variant: 'success',
							autoHideDuration: 5000,
						});
						readNotifications('', notification);
						setTimeout(() => {
							// Added notification API call for OP-10771
							fetchNotifications(0, value);
						}, 500);
					} else {
						const responseAPI = Boolean(response) && response.data && response.data.messageList;
						const keys = Boolean(responseAPI) && Object.keys(responseAPI);
						const messages = Boolean(keys) && keys.length && keys.map((item) => responseAPI[item]);
						enqueueSnackbar(messages, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				})
				.catch((error) => {
					console.error(error);
				});
		} catch (error) {
			console.error(error);
		}
	};

	const requestKrAssignment = async (notification, status) => {
		try {
			const itemArray = notification.url && notification.url.split('/');
			const krId = itemArray[2] ? parseInt(itemArray[2]) : 0;
			const okrId = itemArray[3] ? parseInt(itemArray[3]) : 0;
			const orgCycleId = itemArray[5] ? parseInt(itemArray[5]) : 0;
			if (krId > 0) {
				handleNotificationClose();
				removeLocalStorageItem('currentUser');
				setLocalStorageItem(
					'redirectUrl',
					JSON.stringify({
						url: `krAssignmentOpenDrawer/${krId}/${okrId}/${status}`,
					})
				);
				history.push(HOME);
				props.updateRoute(HOME);
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleNotificationMenuToggle = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(e.currentTarget);
		setOpenNotificationMenu((prev) => !prev);
	};

	const handleNotificationMenuClose = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(null);
		setOpenNotificationMenu(false);
	};

	/**
	 * @function  handleHeaderMenuClick
	 * @param {Object} e | Component Click event
	 * @param {Number} actionType | It will have 1 or 2, 1 === Mark All Read & 2 === Delete All
	 */
	const handleHeaderMenuClick = (e, actionType) => {
		e.preventDefault();
		e.stopPropagation();
		/* NotificationTabID { All = 1, Unread = 2, Actionable = 3 } */
		const NotificationTabID = value + 1;
		if (actionType === 1) {
			// Mark All Read
			// console.log(actionType, NotificationTabID, notificationData);
			readNotificationAPICall('All', notificationData, NotificationTabID);
		} else if (actionType === 2) {
			// Delete All
			let message = t('notificationDeleteMessage');
			const data = {
				records: notificationData,
				NotificationTabID,
			};
			if (NotificationTabID === 1) {
				message = t('notificationAllDeleteMessage');
				data.tab = 'All';
			} else if (NotificationTabID === 2) {
				message = t('notificationUnreadDeleteMessage');
				data.tab = 'Unread';
			} else if (NotificationTabID === 3) {
				message = t('notificationActionDeleteMessage');
				data.tab = 'Actionable';
			}
			setModalOpen({ open: true, message: message, type: t('deleteAllLevel'), data });
		}
	};
	const readNotificationAPICall = (type, data, notificationTabId) => {
		console.log('Read Notification ==>', type, data, notificationTabId);
		if (type === 'Single') {
			// Make APi call for Single Notification Read
			callReadNotificationAPI(data);
		} else if (type === 'All') {
			// Make APi call for All Notification Read
		}
	};

	const callReadNotificationAPI = (item) => {
		if (item && Boolean(item.id)) {
			props.readSingleNotification(item.id).then((resp) => {
				if (resp) {
					const updatedData =
						notificationData && notificationData.length
							? [...notificationData].map((rec) => {
									if (rec.id === item.id) {
										rec.isRead = true;
									}
									return rec;
							  })
							: [];
					setNotificationData([...updatedData]);
				}
				const data = `EmployeeId=${userDetail.employeeId}`;
				props.userUnreadNotification(data);
			});
		}
	};

	const GetNotificationList = ({ tabType, listData }) => {
		return listData && listData.length ? (
			listData.map((item) => (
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
					{checkRequestOneOnOneType(item) ? (
						<ListItemText onClick={(e) => readNotifications(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							<Typography id={`created-on-${item.id}`} variant='h6'>
								{getTime(item.createdOn)}
							</Typography>
							<Box className='notification-actions'>
								<Button
									className='btn-primary'
									id={`accept-btn-${item.id}`}
									color='primary'
									onClick={(event) => requestOneOnOneAcceptOrReject(event, item, 1)}
								>
									{t('acceptLabel')}
								</Button>
								<Button
									className='btn-link'
									id={`decline-btn-${item.id}`}
									color='primary'
									onClick={(event) => requestOneOnOneAcceptOrReject(event, item, 0)}
								>
									{t('decline')}
								</Button>
							</Box>
						</ListItemText>
					) : checkKrAssignment(item) && !isLocked ? (
						<ListItemText onClick={(e) => readNotifications(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							<Box className='notification-actions'>
								<Button
									className='btn-primary'
									id={`accept-btn-${item.id}`}
									color='primary'
									onClick={() => requestKrAssignment(item, 'accept')}
								>
									{t('acceptLabel')}
								</Button>
								<Button
									className='btn-link'
									id={`decline-btn-${item.id}`}
									color='primary'
									onClick={() => requestKrAssignment(item, 'decline')}
								>
									{t('decline')}
								</Button>
							</Box>
							<Typography variant='h6' id={`created-on-${item.id}`}>
								{getTime(item.createdOn)}
							</Typography>
						</ListItemText>
					) : handleNotesDifferentCycle(item) ? (
						<ListItemText onClick={(e) => handleNotesDifferentCycleItem(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							{item.url.includes('ChangeLeader') && (
								<Box className='notification-actions'>
									<Button className='btn-primary' color='primary' id={`view-okr-${item.id}`}>
										{t('viewOkr')}
									</Button>
								</Box>
							)}
							<Typography variant='h6' id={`created-on-${item.id}`}>
								{getTime(item.createdOn)}
							</Typography>
						</ListItemText>
					) : handleConversationsDifferentCycle(item) ? (
						<ListItemText onClick={(e) => handleConversationsDifferentCycleItem(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							{item.url.includes('ChangeLeader') && (
								<Box className='notification-actions'>
									<Button className='btn-primary' color='primary' id={`view-okr-${item.id}`}>
										{t('viewOkr')}
									</Button>
								</Box>
							)}
							<Typography variant='h6' id={`created-on-${item.id}`}>
								{getTime(item.createdOn)}
							</Typography>
						</ListItemText>
					) : checkRequestOneOnOneIfAccpetedOrDeclined(item) ? (
						<ListItemText onClick={(e) => readNotifications(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							<Typography variant='h6' id={`created-on-${item.id}`}>
								{getTime(item.createdOn)}
							</Typography>
							<Box className='notification-actions'>
								{item.notificationTypeId === 6 ? (
									<Button className='btn-primary' id={`accept-btn-${item.id}`} color='primary' disabled>
										{t('NotificationAccepted')}
									</Button>
								) : (
									<Button className='btn-primary' id={`decline-btn-${item.id}`} color='primary' disabled>
										{t('NotificationRejected')}
									</Button>
								)}
							</Box>
						</ListItemText>
					) : (
						<ListItemText onClick={(e) => readNotifications(e, item)}>
							<Typography
								id={`notification-msg-${item.id}`}
								component='p'
								dangerouslySetInnerHTML={{ __html: item.notificationsMessage }}
							/>
							{item.url.includes('ChangeLeader') && (
								<Box className='notification-actions'>
									<Button className='btn-primary' color='primary' id={`view-okr-${item.id}`}>
										{t('viewOkr')}
									</Button>
								</Box>
							)}
							<Typography variant='h6' id={`created-on-${item.id}`}>
								{getTime(item.createdOn)}
							</Typography>
						</ListItemText>
					)}
					<Box className='notification-action-btn' id={`notification-action-${item.id}`}>
						<Tooltip arrow title={`${t('markAsReadLevel')}`}>
							<IconButton
								id={`mark-read-${item.id}`}
								className='action-btn'
								role='button'
								onClick={(e) => markAsReadNotification(e, item)}
							>
								<MarkReadIcon />
							</IconButton>
						</Tooltip>
						<Tooltip arrow title={`${t('delete')}`}>
							<IconButton
								id={`notification-delete-${item.id}`}
								className='action-btn'
								role='button'
								onClick={(e) => deleteNotification(e, item.id)}
							>
								<DeleteIcon />
							</IconButton>
						</Tooltip>
					</Box>
				</ListItem>
			))
		) : loader ? (
			<></>
		) : (
			<ListItem className='no-notification'>
				<Box className='no-notification-msg'>
					<Box className='no-msg'>
						<Typography component='p'>{t('noMessage')}</Typography>
						<img src={NoNotificationImage} alt={'notification-msg'} />
					</Box>
				</Box>
			</ListItem>
		);
	};

	return (
		<Box className='notification-area' id='notification-area'>
			<Tooltip title={t('notificationLabel')} arrow>
				<IconButton
					className={
						parseInt(props?.userUnreadNotificationResult.notificationCount) +
							parseInt(props?.userUnreadNotificationResult.alertCount) >
						0
							? 'notification-btn notification-btn-alert'
							: 'notification-btn'
					}
					aria-label='open notification'
					onClick={handleNotificationOpen}
					id='notification-btn'
				>
					{props.notificationHighLight ? (
						<Badge
							variant={'dot'}
							className='chat-bubble'
							color='secondary'
							overlap='rectangular'
							invisible={
								!props.notificationHighLight &&
								parseInt(props?.userUnreadNotificationResult.notificationCount) +
									parseInt(props?.userUnreadNotificationResult.alertCount) ===
									0
							}
						>
							<NotificationIcon />
							<AnimatedIcon
								className=''
								width='16'
								type='image/svg+xml'
								alt='UserImage'
								imagePath={NotificationImage}
							/>
						</Badge>
					) : (
						<>
							<NotificationIcon />
							<AnimatedIcon
								className=''
								width='16'
								type='image/svg+xml'
								alt='UserImage'
								imagePath={NotificationImage}
							/>
						</>
					)}
				</IconButton>
			</Tooltip>
			<Drawer
				className='notification-drawer'
				anchor='right'
				open={openNotification}
				// onEscapeKeyDown={handleNotificationClose}
				// onBackdropClick={handleNotificationClose}
				onClose={handleNotificationClose}
			>
				<IconButton
					className='drawer-close-btn'
					id='drawer-close-btn'
					aria-label='open notification'
					onClick={handleNotificationClose}
				>
					<RightArrowIcon />
				</IconButton>

				<Box className='notification-tabs-area' id='notification-tabs-area'>
					<Box className='notification-tabs'>
						<Box className='notification-tabs-left'>
							<Tabs value={value} onChange={handleTabChange} aria-label='notification tabs'>
								<Tab
									label={t('AllTabLabel')} //getNotificationTab(0, 'All')
									{...a11yProps(0)}
									onClick={(e) => {
										setNotificationData([]);
										// setAlertData([]);
										setShowLoadMore(false);
										fetchNotifications(0, 0);
									}}
									id='all-tab'
								/>
								<Tab
									label={t('unreadLabel')} // getNotificationTab(1, 'Unread')
									{...a11yProps(1)}
									onClick={(e) => {
										setNotificationData([]);
										// setAlertData([]);
										// setAllAlertRead(false);
										setShowLoadMore(false);
										// fetchAlerts(0);
										fetchNotifications(0, 1);
										// readAlerts(e);
									}}
									id='unread-tab'
								/>
								<Tab
									label={t('actionableLabel')} //getNotificationTab(1, 'Actionable')
									{...a11yProps(2)}
									onClick={(e) => {
										setNotificationData([]);
										// setAlertData([]);
										// setAllAlertRead(false);
										setShowLoadMore(false);
										// fetchAlerts(0);
										fetchNotifications(0, 2);
										// readAlerts(e);
									}}
									id='actionable-tab'
								/>
							</Tabs>
						</Box>
						<Box className='notification-tabs-right'>
							<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleNotificationMenuToggle} />
							<Popper
								className='popper-menu-list notification-menu-list'
								open={openNotificationMenu}
								anchorEl={anchorEl}
								placement='bottom-start'
								transition
							>
								{({ TransitionProps }) => (
									<Grow {...TransitionProps}>
										<Paper>
											<ClickAwayListener onClickAway={handleNotificationMenuClose}>
												<MenuList id='notification-menu-list-grow'>
													<MenuItem onClick={(e) => handleHeaderMenuClick(e, 1)}>
														<MarkReadIcon />
														{t('markAllReadLevel')}
													</MenuItem>
													<MenuItem onClick={(e) => handleHeaderMenuClick(e, 2)}>
														<DeleteIcon /> {t('deleteAllLevel')}
													</MenuItem>
												</MenuList>
											</ClickAwayListener>
										</Paper>
									</Grow>
								)}
							</Popper>
						</Box>
						{loader && (
							<Box className='loader-area'>
								<LinearLoader data={props.listNotificationSuccess} />
							</Box>
						)}
					</Box>

					<Box className='notification-tabs-panel'>
						<NotificationTabPanel value={value} index={0} id='notification-tab-content'>
							{notificationData && notificationData.length && props?.userUnreadNotificationResult.notificationCount ? (
								<Typography className='unread-message-count'>
									{t('unreadMessages', { unreadCount: props?.userUnreadNotificationResult.notificationCount })}
								</Typography>
							) : (
								<></>
							)}
							<List autoFocusItem={openNotification} id='menu-list-grow'>
								<GetNotificationList tabType={0} listData={notificationData} />

								{notificationData && notificationData.length && showLoadMore && (
									<ListItem className='load-more-link'>
										<ListItemText
											onClick={(e) => {
												fetchNotifications(pageIndex || 0, 0);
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
						<NotificationTabPanel value={value} index={1} id='unread-tab-content'>
							{notificationData && notificationData.length && props?.userUnreadNotificationResult.notificationCount ? (
								<Typography className='unread-message-count'>
									{t('unreadMessages', { unreadCount: props?.userUnreadNotificationResult.notificationCount })}
								</Typography>
							) : (
								<></>
							)}
							<List autoFocusItem={openNotification} id='menu-list-grow'>
								<GetNotificationList tabType={1} listData={notificationData} />
								{notificationData && notificationData.length && showLoadMore && (
									<ListItem className='load-more-link'>
										<ListItemText
											onClick={(e) => {
												fetchNotifications(pageIndex || 0, 1);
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
						<NotificationTabPanel value={value} index={2} id='unread-tab-content'>
							{notificationData && notificationData.length && props?.userUnreadNotificationResult.notificationCount ? (
								<Typography className='unread-message-count'>
									{t('unreadMessages', { unreadCount: props?.userUnreadNotificationResult.notificationCount })}
								</Typography>
							) : (
								<></>
							)}
							<List autoFocusItem={openNotification} id='menu-list-grow'>
								<GetNotificationList tabType={2} listData={notificationData} />
								{notificationData && notificationData.length && showLoadMore && (
									<ListItem className='load-more-link'>
										<ListItemText
											onClick={(e) => {
												fetchNotifications(pageIndex || 0, 2);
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
					</Box>
				</Box>

				{modalOpen && modalOpen.open && !notSameCycleId && (
					<AlertDialog
						module='deleteMyObjective'
						message={modalOpen?.message || t('notificationDeleteMessage')}
						handleCloseModal={handleCloseModal}
						modalOpen={modalOpen.open}
					/>
				)}

				{modalOpen && notSameCycleId && (
					<AlertDialog
						message={t('notSameCycle', { notSameCycle: `${quarterSymbol}, ${cycleYear}` })}
						handleCloseModal={handleCloseModal}
						modalOpen={modalOpen}
						isCancel={false}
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
					feedbackOnData={feedbackData}
				/>
			)}
			{pfRedirection && Boolean(showPersonalFeedback) && (
				<PersonalFeedbackMenu
					{...props}
					loggedInUser={true}
					feedbackRedirection={pfRedirection}
					showPersonalFeedback={showPersonalFeedback}
					userDetail={userDetail}
					resetPFData={resetNotificationData}
					feedbackData={feedbackData}
					setFeedbackData={setFeedbackData}
				/>
			)}
		</Box>
	);
}
