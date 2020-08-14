import React, { useState, Fragment, useEffect } from 'react';
import '../../../styles/rolesList.scss'
import {
    Typography, ListItem, List, ListItemText, Button, Checkbox,
    Fade, Menu, MenuItem, Table, TableRow,
    TableBody, TableHead, TableContainer, TableCell
} from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import MoreMenu from '../../../images/kebab-icon.svg'
import AlertDialog from '../../Common/Dialog';

export default function RoleList(props) {
    const { listMasterData, rolePermissionData, openDrawer, updateRoleStatus,
        sortRoleList, updateRolePermission } = props;

    const [anchorEl, setAnchorEl] = useState(null);
    const [openMenu, setOpenMenu] = useState(0);
    const [modalProps, setModalProps] = useState({ open: false, message: '', roleDetail: {} });

    const handleClick = (roleId) => {
        setOpenMenu(roleId);
    };
    const handleCloseModal = (e, type) => {
        e.preventDefault();
        if (type === 1) {
            updateRoleStatus(modalProps.roleDetail)
        }
        setModalProps({ open: false, message: '', roleDetail: {} });
    }

    const handleClose = () => {
        setAnchorEl(null);
        setOpenMenu(0);
    };

    const handleMenuClick = (e, type, roleDetail) => {
        handleClose();
        if (type === 'editRole') {
            openDrawer(e, type, roleDetail);
        } else if (type === 'assignRole') {
            openDrawer(e, type, roleDetail);
        } else if (type === 'updateStatus') {
            if (roleDetail.status) {
                setModalProps({ open: true, roleDetail: roleDetail, message: 'Are you sure you want to in-activate the user?' });
            } else {
                setModalProps({ open: true, roleDetail: roleDetail, message: 'Are you sure you want to activate the user?' });
            }
        } else if (type === 'updatePermission') {
            updateRolePermission(roleDetail, e.target.checked);
        }
    }

    const getPermissionStatus = (permissions, perId) => {
        return permissions.find((item) => (item.permissionId === perId && item.status));
    }

    return (
        <Fragment>
            <div className="role-listing-head scrollbar">
                <div className="list-main-wrapper">
                    <div className="list-inner-wrapper">

                    </div>
                </div>
            </div>

            {modalProps.open && (
                <AlertDialog
                    module='myGoal'
                    message={modalProps.message}
                    handleCloseModal={handleCloseModal}
                    modalOpen={modalProps.open}
                />
            )}
        </Fragment>
    )
}