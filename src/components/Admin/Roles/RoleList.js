import React from 'react';
import '../../../styles/rolesList.scss'
import { Typography, ListItem, List, ListItemText, Button, Checkbox, IconButton, Popper, Paper, Fade, Menu, MenuItem, Table, TableRow, TableBody, TableHead, TableContainer, TableCell } from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import MoreMenu from '../../../images/kebab-icon.svg'

export default function RoleList(props) {
    const { listMasterData, rolePermissionData } = props;

    console.log('rolePermissionData', rolePermissionData);
    console.log('listMasterData', listMasterData);

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const getPermissionStatus = (permissions, perId) => {
        return permissions.find((item)=> (item.permissionId === perId  && item.status) );
    }

    return (
        <div className="role-listing-head">
            <div className="list-main-wrapper">
                <div className="list-inner-wrapper">
                    <Typography variant="h4">
                        Role Name <SortIcon />
                    </Typography>
                    <div className="list-wrapper">
                        <List className="">
                            {rolePermissionData.map((role, idx) => (
                                <ListItem className={role.status ? `role-col${idx+1}` : `role-col${idx+1} disabled`}>
                                    <ListItemText>
                                        <img src={MoreMenu} className="more-option" onClick={handleClick} />
                                        <Menu
                                            id="fade-menu"
                                            anchorEl={anchorEl}
                                            keepMounted
                                            open={open}
                                            onClose={handleClose}
                                            TransitionComponent={Fade} className="roles-menu"
                                        >
                                            <MenuItem onClick={(e) => props.openDrawer(e, 'editRole', role)}>Edit</MenuItem>
                                            <MenuItem onClick={(e) => props.openDrawer(e, 'assignRole', role)}>Assign User(s)</MenuItem>
                                            <MenuItem >{role.status ? `${role.roleName} Inactive` : `${role.roleName} Active`}</MenuItem>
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
                                    rolePermissionData.map((role, idx) => (
                                        <TableRow>
                                            {
                                                listMasterData.permissionMasters.map((per, idx) => (
                                                    <TableCell align="right">
                                                        <Checkbox
                                                            checked={getPermissionStatus(role.permission, per.permissionId)}
                                                            color="primary"
                                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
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
    )
}

