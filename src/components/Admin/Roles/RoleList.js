import React, {useState, Fragment}from 'react';
import '../../../styles/rolesList.scss'
import { Typography, ListItem, List, ListItemText, Button, Checkbox, 
    Fade, Menu, MenuItem, Table, TableRow,
    TableBody, TableHead, TableContainer, TableCell } from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import MoreMenu from '../../../images/kebab-icon.svg'
import AlertDialog from '../../Common/Dialog';
import _ from 'lodash';

export default function RoleList(props) {
    const { listMasterData, rolePermissionData, openDrawer, updateRoleStatus, updateRolePermission } = props;

    const [roleList, setRoleList] = useState(rolePermissionData);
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
        return permissions.find((item)=> (item.permissionId === perId  && item.status) );
    }

    /*========= Sorting ============*/
    const [sortOrder, setSortOrder] = useState('asc');
	const sortRoleList = (e, column) => {
		let list = _.orderBy(roleList, column, sortOrder);
		setRoleList(list);
		setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
	};
    /*========= Sorting End ============*/
    return (
        <Fragment>
<<<<<<< HEAD
            <div className="role-listing-head scrollbar">
=======
            <div className="role-listing-head">
>>>>>>> c34dc815ed735f1ad580a24d2ac774ec35890846
                <div className="list-main-wrapper">
                    <div className="list-inner-wrapper">
                        <Typography variant="h4" onClick={(e) => sortRoleList(e, 'roleName')}>
                            Role Name <SortIcon />
                        </Typography>
                        <div className="list-wrapper">
                            <List className="">
                                {roleList.map((role, idx) => (
                                    <ListItem className={role.status ? `role-col${idx+1}` : `role-col${idx+1} disabled`}>
                                        <ListItemText>
                                            <img src={MoreMenu} className="more-option" onClick={() => handleClick(role.roleId)} />
                                            <Menu
                                                id={`fade-menu${role.roleId}`}
                                                anchorEl={anchorEl}
                                                keepMounted
                                                open={openMenu === role.roleId}
                                                onClose={handleClose}
                                                TransitionComponent={Fade} className="roles-menu"
                                            >
                                                <MenuItem onClick={(e) => handleMenuClick(e, 'editRole', role)}>Edit</MenuItem>
                                                <MenuItem onClick={(e) => handleMenuClick(e, 'assignRole', role)}>Assign User(s)</MenuItem>
                                                <MenuItem onClick={(e) => handleMenuClick(e, 'updateStatus', role)}>{role.status ? `Inactive` : `Active`}</MenuItem>
                                            </Menu>
                                            <Typography variant="h3">{role.roleName}</Typography>
                                            <Typography variant="body2">{role.roleDescription}</Typography>
                                            <Button className="active">{role.status ? 'Active' : 'Inactive'}</Button>
                                            <Button className="users"><span className="bold">{role.totalAssignedUsers}</span> users</Button>
                                        </ListItemText>
                                    </ListItem>
                                ))
                                }
                            </List>
                        </div>
                    </div>
                    <div className="checklist-inner-wrapper scrollbar">
                        <div className="inner-view-wrapper">
                            <div className="listing-table">
                                <Table aria-label="simple table">
                                    <TableHead>
                                        <TableRow>
                                            {
                                                listMasterData.permissionMasters.map((per, idx) => (
                                                    <TableCell>{per.permission}</TableCell>
                                                ))
                                            }
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {
                                            roleList.map((role, idx) => (
                                                <TableRow>
                                                    {
                                                        listMasterData.permissionMasters.map((per, idx) => (
                                                            <TableCell align="right">
                                                                <Checkbox
                                                                    checked={getPermissionStatus(role.permission, per.permissionId)}
                                                                    color="primary"
                                                                    inputProps={{ 'aria-label': 'secondary checkbox' }}
                                                                    onChange={(e) => handleMenuClick(e, 'updatePermission', {roleId: role.roleId, permissionId: per.permissionId})}
                                                                />
                                                            </TableCell>
                                                        ))
                                                    }
                                                </TableRow>
                                            ))
                                        }
                                    
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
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

