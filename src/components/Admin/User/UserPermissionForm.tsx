import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab, Grid, Tooltip, Select, FormControl, InputLabel, MenuItem } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';

const UserPermissionForm: React.FC<any> = (props) => {
    const { openPermissionDrawer, selectedUser, getActiveRoles, rolesDataResult } = props;
    const { t } = useTranslation();
    const [selectedRole, setSelectedRole] = useState<number>(0);

    console.log(props.rolesDataResult);
    console.log(selectedUser);

    useEffect(() => {
        if (!rolesDataResult.length){
            getActiveRoles();
        } else {
            setSelectedRole(selectedUser.roleId);
        }
    }, []);

    useEffect(() => {
        if (rolesDataResult.length && selectedUser.roleId){
            setSelectedRole(selectedUser.roleId);
        }
    }, [rolesDataResult]);

    const handleResetAll = () => {

    }

    const handleRoleChange = (event: any) => {
        const { value } = event?.target;
        setSelectedRole(value);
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
                <FormControl className='users-fields-col2 role-name'>
                    <InputLabel id='role-select-label' required>
                        {t('roleLabel')}
                    </InputLabel>
                    <Select
                        labelId='role-select-label'
                        id='role-select'
                        value={selectedRole}
                        onChange={(e) => handleRoleChange(e)}
                        MenuProps={{
                            anchorOrigin: {
                                vertical: 'bottom',
                                horizontal: 'left',
                            },
                            transformOrigin: {
                                vertical: 'top',
                                horizontal: 'left',
                            },
                            PopoverClasses: { paper: 'okr-default-dropdown' },
                            getContentAnchorEl: null,
                        }}
                    >
                        {rolesDataResult &&
                            rolesDataResult.map((role: any) => (
                                <MenuItem key={`role${role.roleId}`} value={role.roleId}>
                                    {role.roleName}
                                </MenuItem>
                            ))}
                    </Select>
                </FormControl>

                <Box>{selectedUser.firstName} {selectedUser.lastName}</Box>
                <Box>Role Name {selectedUser.roleName}</Box>

                <Box className=''>
                    <OKRButton handleClick={handleResetAll}>Reset All</OKRButton>
                    <OKRButton handleClick={handleResetAll}>Reset All</OKRButton>
                </Box>
            </Box>
        </Fragment>
    );
}

export default UserPermissionForm;