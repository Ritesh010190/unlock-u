import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Tabs, Tab, IconButton, Badge, Drawer, Typography, Box } from '@material-ui/core';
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

export default function Notification() {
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
    return (
        <div className="notification-area">
            <IconButton className="notification-btn" aria-label="open notification" onClick={handleNotificationOpen}>
                <Badge
                    variant="dot"
                    showZero={false}
                ><NotificationIcon /></Badge>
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
                        <Tab label="Notification" {...a11yProps(0)} />
                        <Tab label="Alert" {...a11yProps(1)} />
                    </Tabs>
                    <NotificationTabPanel value={value} index={0}>
                        Item One
                    </NotificationTabPanel>
                    <NotificationTabPanel value={value} index={1}>
                        Item Two
                    </NotificationTabPanel>
                </div>
            </Drawer>
        </div>
    );
} 