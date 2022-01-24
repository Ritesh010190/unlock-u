import React, { Fragment, useEffect, useState } from 'react';
import { MainDrawer } from '../CommonComponent/MainDrawer';
import { useTranslation } from 'react-i18next';
import UserPermissionForm from './UserPermissionForm';
import { DialogComponent } from '../CommonComponent/DialogComponent';
import { useSnackbar } from 'notistack';
interface UserPermissionProps {

}

const UserPermission: React.FC<any> = (props) => {
    const { openPermissionDrawer, setOpenPermissionDrawer, selectedUser, getActiveRoles, rolesDataResult, getUserPermissionsStatus, userPermissions } = props;
    const { t } = useTranslation();
    const [loader, setLoader] = useState(false);
    const [isFormEdited, setIsFormEdited] = useState(false);
    const [permissionsTree, setPermissionsTree] = useState<any>([]);
    const [selectedRole, setSelectedRole] = useState<number>(0);
    const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
    const [permissionsCopy, setPermissionsCopy] = useState<any>([]);
    const { enqueueSnackbar } = useSnackbar();

    useEffect(() => {
        if (getUserPermissionsStatus !== 'success') {
            setLoader(true);
        } else {
            setLoader(false);
        }
    }, [getUserPermissionsStatus])

    useEffect(() => {
        if (!rolesDataResult.length) {
            // getActiveRoles();
        } else {
            setSelectedRole(selectedUser.roleId);
        }
        props.getEmployeePermissionsById(selectedUser.employeeId);
    }, []);

    useEffect(() => {
        if (userPermissions && userPermissions.length) {
            setPermissionsCopy(JSON.parse(JSON.stringify(userPermissions)));
            let permissionTree = maintainPermissionTree(userPermissions);
            setPermissionsTree(permissionTree);
        }
    }, [userPermissions]);

    useEffect(() => {
        if (rolesDataResult.length && selectedUser.roleId) {
            setSelectedRole(selectedUser.roleId);
        }
    }, [rolesDataResult]);

    const maintainPermissionTree = (userPermissions: any) => {
        let permissions = userPermissions.map((items: any) => {
            let findLength = items.permissions.filter((permissions: any) => permissions.isActive).length;
            let findCustomPermissions = items.permissions.filter((permissions: any) => permissions.isIndividual).length;
            if (findLength === items.permissions.length) {
                return {
                    ...items,
                    isActive: true,
                    isIndividual: findCustomPermissions > 0 ? true : false
                }
            } else if (findLength < 1) {
                return {
                    ...items,
                    isActive: false,
                    isIndividual: findCustomPermissions > 0 ? true : false,
                }
            } else {
                return {
                    ...items,
                    isActive: null,
                    isIndividual: findCustomPermissions > 0 ? true : false,
                }
            }
        });
        return permissions;
    }

    const handleDrawerClose = (e: any, type: string) => {
        if (type === 'cancel' || type === 'close' || !isFormEdited) {
            setOpenPermissionDrawer(false);
            return;
        }

        if (type === 'save') {
            handleSavePermission();
        }
    }

    const handleSavePermission = async () => {
        const response = await props.savePermssions(permissionsTree);
        if (response && response.data && response.status === 200) {
            setOpenDeleteDialog(false);
            enqueueSnackbar(t('userPermissionSuccessMsg'), { variant: 'success', autoHideDuration: 3000 });
        } else {
            const responseAPI = response.data.messageList;
            const keys = Object.keys(responseAPI);
            const messages = keys.map((item) => responseAPI[item]);
            enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 3000 });
        }
    }

    const handleRoleChange = (event: any) => {
        const { value } = event?.target;
        setSelectedRole(value);
    }

    const handleChangePermissions = (event: any, moduleIndex: number, permissionIndex: number) => {
        const { checked } = event?.target;
        let permissionItems = [...permissionsTree];
        permissionItems[moduleIndex].permissions[permissionIndex].isActive = checked;

        let updatedTree = maintainPermissionTree(permissionItems);
        setPermissionsTree(updatedTree);
        setIsFormEdited(true);
    }

    const handleChangeModule = (e: any, index: number) => {
        setIsFormEdited(true);
    }

    const handleDialogCancelClick = () => {

    }

    const handleModuleReset = (e: any, moduleId?: Number) => {
        e.preventDefault();
        let userPermissionsclone = JSON.parse(JSON.stringify(permissionsCopy));
        let updateModule = userPermissionsclone.map((item: any) => {
            if(moduleId) {
                if (item.moduleId === moduleId) {
                    item.permissions.map((permission: any) => {
                        if (permission.isIndividual) {
                            permission.isActive = permission.individualPermissionType === 0 ? true : false;
                        } else {
                            permission.isActive = permission.isActive; 
                        }
                    });
                }
                return item;
            } else {
                item.permissions.map((permission: any) => {
                    if (permission.isIndividual) {
                        permission.isActive = permission.individualPermissionType === 0 ? true : false;
                    } else {
                        permission.isActive = permission.isActive; 
                    }
                });
                return item;
            }
        });

        let updatedData = maintainPermissionTree(updateModule);
        setPermissionsTree(updatedData);
    }

    return (
        <Fragment>
            <MainDrawer
                open={openPermissionDrawer}
                transitionDuration={{ enter: 500, exit: 1000 }}
                headerTitle={t('manageRolesAndUsers')}
                loader={loader}
                children={
                    <UserPermissionForm
                        {...props}
                        handleRoleChange={handleRoleChange}
                        selectedRole={selectedRole}
                        handleChangePermissions={handleChangePermissions}
                        handleChangeModule={handleChangeModule}
                        permissionsTree={permissionsTree}
                        handleModuleReset={handleModuleReset}
                    />
                }
                saveButtonText={t('saveBtn')}
                handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
                handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
                handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
            />

            {/* Alert Dialog */}
            {/* <DialogComponent
				module='information'
				modalOpen={openDeleteDialog}
				handleCloseModal={handleDialogCancelClick}
				handleConfirmClick={handleConfirmClick}
			/> */}
        </Fragment>
    );
}

export default UserPermission;