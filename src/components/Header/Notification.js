import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
    AppBar, Badge, Toolbar, Button, Box, IconButton, Drawer,
    Popper, MenuList, MenuItem, Avatar, ButtonGroup, ListItemText, Typography, Tabs, Tab, List, ListItem
} from '@material-ui/core';
import { NotificationIcon, RightArrowIcon } from '../../config/svg/NotificationSvg';

function NotificationTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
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
    const token = localStorage.getItem('tokenId');

    const [openNotification, setOpenNotification] = useState(false);
    const [value, setValue] = useState(0);
    const [notificationMessages, setNotificationMessages] = useState([]);
    const [notificationAlert, setNotificationAlert] = useState([]);
    const [notificationCount, setNotificationCount] = useState(0);
    const [unreadAlertCount, setUnreadAlertCount] = useState(0);
    const [unreadMsgCount, setUnreadMsgCount] = useState(0);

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
        const APPID =3;
        const data = `employeeId=${userDetail.employeeId}&appid=${APPID}`;
        props.fetchNotification(data);
    }, []);

    useEffect(() => {
        if (props.listNotificationSuccess) {
            setNotificationCount(props.listNotificationResult.totalUnreadNotifications);
            setNotificationMessages(props.listNotificationResult.getMessage);
            setNotificationAlert(props.listNotificationResult.getSystem);
            try {
                setUnreadMsgCount(props.listNotificationResult.unreadNotifications[0].countUnreadNotifications);
                setUnreadAlertCount(props.listNotificationResult.unreadNotifications[1].countUnreadNotifications);
            } catch (e) { }
        }
      }, [props.listNotificationSuccess]);

    return (
        <div className="notification-area">
            <IconButton className="notification-btn" aria-label="open notification" onClick={handleNotificationOpen}>
                <Badge
                    variant="dot"
                    badgeContent={notificationCount}
                    className="chat-bubble"
                    color="secondary"
                    showZero={false}
                >
                    <NotificationIcon />
                </Badge>
            </IconButton>
            <Drawer
                className="notification-drawer"
                anchor="right"
                open={openNotification}
            >
                <IconButton className="notification-btn" aria-label="open notification" onClick={handleNotificationClose}>
                    <RightArrowIcon />
                </IconButton>
                <div className="notification-tabs-area" role="Notification and Alert">
                    <Tabs value={value} onChange={handleTabChange} aria-label="notification tabs">
                        <Tab label={unreadMsgCount > 0 ?
                                <Badge color="secondary" variant="dot" invisible={unreadMsgCount === 0}>Notification</Badge> : 'Notification'} {...a11yProps(0)} />
                        <Tab label={unreadAlertCount > 0 ?
                            <Badge color="secondary" variant="dot" invisible={unreadAlertCount === 0}>Alerts</Badge> : 'Alerts'} {...a11yProps(1)} />
                    </Tabs>
                    <NotificationTabPanel value={value} index={0}>
                        <List autoFocusItem={openNotification} id="menu-list-grow">
                            {notificationMessages && notificationMessages.length > 0 ?
                                notificationMessages.map(item => (
                                    <ListItem key={item.id} style={{ cursor: 'pointer' }} className={item.isRead === false ? 'unread-background' : ''}>
                                        <ListItemText
                                            primary={
                                                <div dangerouslySetInnerHTML={{ __html: item.notificationsMessage }} />
                                            }
                                        />
                                    </ListItem>
                                ))
                                :
                                <ListItem>
                                    <ListItemText>
                                        <Typography component="p">{'No New Notification'}</Typography>
                                    </ListItemText>
                                </ListItem>
                            }
                        </List>
                    </NotificationTabPanel>
                    <NotificationTabPanel value={value} index={1}>
                        <List>
                            {notificationAlert && notificationAlert.length > 0 ?
                                notificationAlert.map(item => (
                                    <ListItem key={item.id} className={item.isRead === false ? 'unread-background' : ''}>
                                        <ListItemText
                                            primary={
                                                <div dangerouslySetInnerHTML={{ __html: item.notificationsMessage }} />
                                            }
                                        />
                                    </ListItem>
                                ))
                                :
                                <ListItem>
                                    <ListItemText>
                                        <Typography component="p">{'No New Alerts'}</Typography>
                                    </ListItemText>
                                </ListItem>
                            }
                        </List>
                    </NotificationTabPanel>
                </div>
            </Drawer>
        </div>
    );
} 