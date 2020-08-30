import React, { Fragment, useState } from "react";
import {
  Popover,
  Typography,
  makeStyles,
  Divider,
  Box,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemSecondaryAction,
  ListItemText,
  Avatar,
} from "@material-ui/core";
import { getUserName, getFullName } from "../../config/utils";
import OkrProgress from "../MyGoal/OkrProgress";
import { USER_VIEW } from "../../config/app-url";
import { setLocalStorageItem } from "../../services/StorageService";
import { useHistory } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  paperMain: {
    width: 350,
  },
  mainListItem: {
    padding: theme.spacing(0.5),
  },
}));

const KRContributor = (props) => {
  const {
    contributorList,
    anchorEl,
    onContributorNameClick,
    handleClose,
    dueDate,
    score,
    isProgress,
  } = props;
  const classes = useStyles();
  const history = useHistory();

  const onContributorClick = (event, contributorDetails) => {
    event.preventDefault();
    onContributorNameClick && onContributorNameClick(event, contributorDetails);
    changeRoute(event, contributorDetails);
  };
  const changeRoute = (e, option) => {
    e.preventDefault();
    e.stopPropagation();
    setLocalStorageItem("currentUser", JSON.stringify(option));
    props.resetOkr();
    history.push(USER_VIEW);
    props.updateRoute(USER_VIEW);
  };

  return (
    <Fragment>
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        anchorReference="anchorPosition"
        anchorPosition={{
          top: anchorEl ? anchorEl.clientY : 0,
          left: anchorEl ? anchorEl.clientX : 0,
        }}
      >
        <Box className={classes.paperMain}>
          <Box p={1}>
            <Typography color="secondary" variant="body2">
              Ensure brand promises are woven into as..
            </Typography>
            <Typography color="primary" variant="body1">
              Find-tune and roll out the customer service program with Marketing
              and Sales teams
            </Typography>
          </Box>
          <Divider component="div" />
          {isProgress ? (
            <OkrProgress
              type="kr"
              id={"19293"}
              okr={{}}
              value={score}
              dueDate={dueDate}
            />
          ) : (
            ""
          )}
          {isProgress ? <Divider component="div" /> : ""}
          <List>
            {contributorList &&
              contributorList.length > 0 &&
              contributorList.map((item) => (
                <ListItem key={item.id} className={classes.mainListItem}>
                  <ListItemAvatar>
                    <Avatar
                      alignItems="flex-start"
                      aria-label="user-image"
                      src={item.imagePath || ""}
                      className={item.imagePath ? "user-img" : ""}
                    >
                      {getUserName(item)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Link
                        href="#"
                        onClick={(event) => onContributorClick(event, item)}
                      >
                        {getFullName(item)}
                      </Link>
                    }
                  />
                  <ListItemSecondaryAction>
                    {item.krUpdates}
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
          </List>
        </Box>
      </Popover>
    </Fragment>
  );
};

export default KRContributor;
