import { Box } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import { checkPermission } from '../../../config/rolePermission';
import { ConversationIcon, EditIcon, NotesIcon, TasksIcon } from '../../../config/svg/CommonSvg';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { removeLocalStorageItem } from '../../../services/StorageService';
import { editOkrs } from '../../Admin/AdminConstant';
import { OKRButton } from '../../Common/OKRButton';
import { OKRDrawer } from '../../Common/OKRDrawer';
import { Cfr } from './Cfr';
import './style.scss';

export const Conversation: React.FC<any> = (props) => {
    const [open, setOpen] = useState<boolean>(false);
    const handleOpen = (event: any) => {
        setOpen(true);
    };
    const handleDrawerClose = (event: any) => {
        event.preventDefault();
        setOpen(false);
    };
    
    return (
        <>
            <OKRButton handleClick={(e) => handleOpen(e)} className={`conversation-btn`} icon={<ConversationIcon />} title={'Conversations'} />
            <OKRDrawer
                open={open}
                drawerClassName='okr-right-panel ok-cfr-panel'
                transitionDuration={{ enter: 500, exit: 1000 }}
                headerTitle={''}
                drawerHead={false}
                // loader={loader}
                children={<Cfr {...props} />}
                moreButton={false}
                handleDrawerClose={(event: any) => handleDrawerClose(event)}
                handleSaveClick={(event: any) => handleDrawerClose(event)}
                handleCancelClick={(event: any) => handleDrawerClose(event)}
                hideDefaultButton={true}
            />
        </>
    );
};
