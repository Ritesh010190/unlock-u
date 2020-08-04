import React from 'react';
import '../../../styles/rolesList.scss'
import { Typography, ListItem, List, ListItemText, Button, Checkbox, IconButton, Popper, Paper, Fade, Menu, MenuItem } from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import MoreVertIcon from '@material-ui/icons/MoreVert';

export default function RoleList() {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClick3 = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClick2 = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <div className="okr-listing-head">
            <div className="list-main-wrapper">
                <div className="list-inner-wrapper">
                    <Typography variant="h4">
                        Role Name <SortIcon />
                    </Typography>
                    <div className="list-wrapper">
                        <List className="">
                            <ListItem className="role-col1">
                                <ListItemText>
                                    <IconButton className="more-option"
                                        aria-label="more"
                                        aria-controls="long-menu"
                                        aria-haspopup="true"
                                        onClick={handleClick}
                                    >
                                        <MoreVertIcon />
                                    </IconButton>
                                    <Popper open={open} anchorEl={anchorEl} transition onClose={handleClose}>
                                        {({ TransitionProps }) => (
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
                                        )}
                                    </Popper>
                                    <Typography variant="h3">
                                        Super Admin 
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetur
                                    </Typography>
                                    <Button className="active">Active</Button>
                                    <Button className="users"><span className="bold">2</span> users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col2 disabled">
                                <ListItemText>
                                    <IconButton className="more-option"
                                            aria-label="more"
                                            aria-controls="long-menu"
                                            aria-haspopup="true"
                                            onClick={handleClick2}
                                        >
                                            <MoreVertIcon />
                                        </IconButton>
                                        <Popper open={open} anchorEl={anchorEl} transition onClose={handleClose}>
                                            {({ TransitionProps }) => (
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
                                            )}
                                        </Popper>
                                    <Typography variant="h3">
                                        Admin
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet
                                    </Typography>
                                    <Button className="inactive">Inactive</Button>
                                    <Button className="users"><span className="bold">10</span> users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col3">
                                <ListItemText>
                                    <IconButton className="more-option"
                                            aria-label="more"
                                            aria-controls="long-menu"
                                            aria-haspopup="true"
                                            onClick={handleClick3}
                                        >
                                            <MoreVertIcon />
                                    </IconButton>
                                        <Popper open={open} anchorEl={anchorEl} transition onClose={handleClose}>
                                            {({ TransitionProps }) => (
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
                                            )}
                                        </Popper>
                                    <Typography variant="h3">
                                        User
                                    </Typography>
                                    <Typography>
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
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                View Objective
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Give Feedback
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            color="primary"
                                            disabled
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                    <div className="inner-view-wrapper">
                        <div className="list-header">
                            <Typography variant="h4">
                                Edit Admin
                            </Typography>
                        </div>
                        <div className="list-wrapper">
                            <List className="">
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="disabled">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                                <ListItem className="">
                                    <ListItemText>
                                        <Checkbox
                                            defaultChecked
                                            disabled
                                            color="primary"
                                            inputProps={{ 'aria-label': 'secondary checkbox' }}
                                        />
                                    </ListItemText>
                                </ListItem>
                            </List>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

