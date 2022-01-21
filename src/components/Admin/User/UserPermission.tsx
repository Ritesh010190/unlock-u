import React, { Fragment, useEffect, useState } from 'react';
import { MainDrawer } from '../CommonComponent/MainDrawer';
import { useTranslation } from 'react-i18next';
import UserPermissionForm from './UserPermissionForm';

interface UserPermissionProps {

}

const UserPermission: React.FC<any> = (props) => {
    const { openPermissionDrawer } = props;
    const { t } = useTranslation();
    const [loader, setLoader] = useState(false);

    const handleDrawerClose = (e: any, type: string) => {

    }

    return (
        <MainDrawer
            open={openPermissionDrawer}
            transitionDuration={{ enter: 500, exit: 1000 }}
            headerTitle={t('manageRolesAndUsers')}
            loader={loader}
            children={
                <UserPermissionForm
                    {...props}
                />
            }
            saveButtonText={t('saveBtn')}
            handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
            handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
            handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
        />
    );
}

export default UserPermission;