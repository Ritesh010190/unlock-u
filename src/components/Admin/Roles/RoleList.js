import React from 'react';
import '../../../styles/rolesList.scss'
import { Typography, ListItem, List, ListItemText, Button, Checkbox, IconButton } from '@material-ui/core';
import { SortIcon } from '../../../config/svg/MyGoalSvg';
import { MoreVertIcon } from '@material-ui/icons/MoreVert';

export default function RoleList() {
    // const [checked, setChecked] = React.useState(true);

    // const handleChange = (event) => {
    //   setChecked(event.target.checked);
    // };
  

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
                                    <Typography variant="h3">
                                        Super Admin 
                                        <IconButton
                                            aria-label="more"
                                            aria-controls="long-menu"
                                            aria-haspopup="true"
                                        >
                                            <MoreVertIcon />
                                        </IconButton>
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet, consectetur
                                    </Typography>
                                    <Button className="active">Active</Button>
                                    <Button className="users">2 users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col2 disabled">
                                <ListItemText>
                                    <Typography variant="h3">
                                        Admin
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet
                                    </Typography>
                                    <Button className="inactive">Active</Button>
                                    <Button className="users">2 users</Button>
                                </ListItemText>
                            </ListItem>
                            <ListItem className="role-col3">
                                <ListItemText>
                                    <Typography variant="h3">
                                        User
                                    </Typography>
                                    <Typography>
                                        Lorem ipsum dolor sit amet
                                    </Typography>
                                    <Button className="active">Active</Button>
                                    <Button className="users">2 users</Button>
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
                </div>
            </div>
        </div>
    )
}

