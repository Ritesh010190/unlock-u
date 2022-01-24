import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, Switch, TextField, Typography, Tabs, Tab, Grid, Tooltip, Select, FormControl, InputLabel, MenuItem, Checkbox } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { CheckedIcon } from '../svg/formElementIcons';

const UserPermissionForm: React.FC<any> = (props) => {
    const { selectedRole, selectedUser, handleRoleChange, 
        rolesDataResult, userPermissions, handleChangePermissions, 
        handleModuleReset, handleChangeModule, permissionsTree } = props;
        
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
                <FormControl className='users-fields-col2 role-name'>
                    <InputLabel id='role-select-label' required>
                        {t('roleLabel')}
                    </InputLabel>
                    <Box className='drawer-input-field'>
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
                    </Box>
                </FormControl>

                <Box>{selectedUser.firstName} {selectedUser.lastName}</Box>
                <Box>Role Name {selectedUser.roleName}</Box>

                <Box className=''>
                    <OKRButton handleClick={handleResetAll}>Reset All</OKRButton>
                    <button onClick={(e) => handleModuleReset(e)}>Reset All</button>

                    {permissionsTree && permissionsTree.length > 0 &&
                        permissionsTree.map((role: any, roleIndex: number) => (
                            <Box key={role.moduleId}>
                                <Box className='roleHeading'>
                                    <Checkbox
                                        checkedIcon={<CheckedIcon />}
                                        // icon={<PartialCheckedIcon />}
                                        // indeterminateIcon={<UnCheckedIcon />}
                                        aria-label='Permission Checkbox'
                                        // key={permission.moduleId}
                                        // className={findModuleClass(roles, permission.moduleId)}
                                        // name={`module-${permission.moduleId}-${roles.roleId}`}
                                        indeterminate={role.isActive === null}
                                        checked={role.isActive}
                                        onChange={(e) => handleChangeModule(e, role.moduleId)}
                                    />
                                    <Typography>{role.moduleName} {role.isIndividual && '*'}</Typography>
                                    <Typography>{role.description}</Typography>
                                    {role.isIndividual &&
                                        <button onClick={(e) => handleModuleReset(e, role.moduleId)}>Reset</button>
                                    }
                                </Box>
                                <Box className='re'>
                                    {role.permissions.length > 0 && role.permissions.map((permission: any, permissionIndex: number) => (
                                        <Fragment>
                                            <Checkbox
                                                checkedIcon={<CheckedIcon />}
                                                // icon={<PartialCheckedIcon />}
                                                // indeterminateIcon={<UnCheckedIcon />}
                                                aria-label='Permission Checkbox'
                                                // key={permission.moduleId}
                                                // className={findModuleClass(roles, permission.moduleId)}
                                                // name={`module-${permission.moduleId}-${roles.roleId}`}
                                                // indeterminate={checkModuleSelection(roles, permission.moduleId, permission) === null}
                                                checked={permission.isActive}
                                                onChange={(e) => handleChangePermissions(e, roleIndex, permissionIndex)}
                                            />
                                            {permission.permissionName}
                                        </Fragment>
                                    ))
                                    }
                                </Box>
                            </Box>
                        ))
                    }
                </Box>
            </Box>
        </Fragment>
    );
}

export default UserPermissionForm;