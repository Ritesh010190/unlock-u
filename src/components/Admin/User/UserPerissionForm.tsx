import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab, Grid, Tooltip } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';

const UserPermissionForm: React.FC<any> = (props) => {
    const { openPermissionDrawer, selectedUser } = props;
    const { t } = useTranslation();

    const handleResetAll = () => {

    }
    
    return (
        <Fragment>
            <Tabs
				className='admin-tabs drawer-tabs'
				value={1}
				aria-label='Admin Tabs'
			>
                <Tab label={t('PermissionsText')} value={0} />   
            </Tabs>

            <Box className='drawer-tabs-panel'>
                <Box>{selectedUser.firstName} {selectedUser.lastName}</Box>
                <Box>Role Name {selectedUser.roleName}</Box>

                <Box className=''>  
                    <OKRButton handleClick={handleResetAll}>Reset All</OKRButton>
                </Box>
            </Box>
        </Fragment>
    );
}

export default UserPermissionForm;