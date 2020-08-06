import React from 'react';
import '../../../styles/rolesList.scss'
import { Typography, ListItem, List, ListItemText, Button, Checkbox, IconButton, Popper, Paper, Fade, Menu, MenuItem, Table, TableRow, TableBody, TableHead, TableContainer, TableCell } from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import { KebabIcon } from '../../../config/svg/globalSvg';
import MoreMenu from '../../../images/kebab-icon.svg'

export default function RoleList() {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div className="role-listing-head">
            <div className="list-main-wrapper">
                <div className="list-inner-wrapper">
                    <Typography variant="h4">
                        Role Name <SortIcon />
                    </Typography>
                    <div className="list-wrapper">
                        <List className="">
                            <ListItem className="role-col1">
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
                                        <MenuItem onClick={handleClose}>Edit</MenuItem>
                                        <MenuItem onClick={handleClose}>Assign User(s)</MenuItem>
                                        <MenuItem onClick={handleClose}>Inactive</MenuItem>
                                    </Menu>
                                    <Typography variant="h3">
                                        Super Admin
                                    </Typography>
                                    <Typography variant="body2">
                                        Lorem ipsum dolor sit amet, consectetur
                                    </Typography>
                                    <Button className="active">Active</Button>
                                    <Button className="users"><span className="bold">2</span> users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col2 disabled">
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
                                        <MenuItem onClick={handleClose}>Edit</MenuItem>
                                        <MenuItem onClick={handleClose}>Assign User(s)</MenuItem>
                                        <MenuItem onClick={handleClose}>Active</MenuItem>
                                    </Menu>
                                    <Typography variant="h3">
                                        Admin
                                    </Typography>
                                    <Typography variant="body2">
                                        Lorem ipsum dolor sit amet
                                    </Typography>
                                    <Button className="inactive">Inactive</Button>
                                    <Button className="users"><span className="bold">10</span> users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col3">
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
                                        <MenuItem onClick={handleClose}>Edit</MenuItem>
                                        <MenuItem onClick={handleClose}>Assign User(s)</MenuItem>
                                        <MenuItem onClick={handleClose}>Inactive</MenuItem>
                                    </Menu>
                                    <Typography variant="h3">
                                        User
                                    </Typography>
                                    <Typography variant="body2">
                                        Lorem ipsum dolor sit amet
                                    </Typography>
                                    <Button className="active">Active</Button>
                                    <Button className="users"><span className="bold">269</span> users</Button>
                                </ListItemText>
                            </ListItem>
                        </List>
                    </div>
                </div>
                <div className="checklist-inner-wrapper scrollbar">
                    <div className="inner-view-wrapper">
                        <div className="listing-table">
                            <Table aria-label="simple table">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Edit Admin</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                        <TableCell>View Objective</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="right" className="disabled">
                                            <Checkbox
                                                defaultChecked
                                                disabled
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Checkbox
                                                defaultChecked
                                                color="primary"
                                                inputProps={{ 'aria-label': 'secondary checkbox' }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

