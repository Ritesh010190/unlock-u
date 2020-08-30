import React, { Fragment } from "react";
import {
  Card,
  CardHeader,
  Avatar,
  IconButton,
  CardContent,
  Typography,
  Menu,
  MenuItem,
} from "@material-ui/core";
import { KebabIcon } from "../../../config/svg/GlobalSvg";
import { getUserName, getFullName } from "../../../config/utils";
import OkrProgress from "../../MyGoal/OkrProgress";
import { ALIGNMENT_MAP, USER_VIEW } from "../../../config/app-url";
import { setLocalStorageItem } from "../../../services/StorageService";
import { useHistory } from "react-router-dom";

const OkrProgressView = (props) => {
  const { contributorDetails, handleMenuClickHandler, isProgress } = props;
  const history = useHistory();
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleMenuClick = (e, actionName) => {
    handleClose();
    handleMenuClickHandler && handleMenuClickHandler();
    if (actionName !== 3) {
      changeRoute(e, contributorDetails, actionName);
    }
  };
  const handleToggle = (e, currentTarget) => {
    console.log(e, currentTarget, contributorDetails);
    handleClick(e);
  };
  const changeRoute = (e, option, type) => {
    e.preventDefault();
    e.stopPropagation();
    setLocalStorageItem("currentUser", JSON.stringify(option));
    if (type === 1) {
      props.resetAlignment();
      history.push(ALIGNMENT_MAP);
      props.updateRoute(ALIGNMENT_MAP);
    } else if (type === 2) {
      props.resetOkr();
      history.push(USER_VIEW);
      props.updateRoute(USER_VIEW);
    }
  };

  return (
    <Fragment>
      <Card className="people-node-card">
        <CardHeader
          avatar={
            contributorDetails.imagePath ? (
              <Avatar
                alignItems="flex-start"
                aria-label="user-image"
                src={contributorDetails.imagePath}
                className="user-img"
              />
            ) : (
              <Avatar>{getUserName(contributorDetails)}</Avatar>
            )
          }
          action={
            <Fragment>
              <IconButton
                aria-label="settings"
                className="more-action-btn"
                onClick={(e) => handleToggle(e, e.currentTarget)}
              >
                <KebabIcon />
              </IconButton>
              <Menu
                id="menu-list-grow"
                anchorEl={anchorEl}
                keepMounted
                open={open}
                onClose={handleClose}
              >
                <MenuItem onClick={(e) => handleMenuClick(e, 1)}>
                  View Alignment Map
                </MenuItem>
                <MenuItem onClick={(e) => handleMenuClick(e, 2)}>
                  View Profile
                </MenuItem>
                <MenuItem onClick={(e) => handleMenuClick(e, 3)}>
                  Request 1:1
                </MenuItem>
              </Menu>
            </Fragment>
          }
          title={<Typography>{getFullName(contributorDetails)}</Typography>}
          subheader={
            <Fragment>
              <Typography variant="body2">
                {contributorDetails.designation}
              </Typography>
              <Typography variant="body2">
                {contributorDetails.department}
              </Typography>
            </Fragment>
          }
        />
        <CardContent>
          {isProgress ? (
            <OkrProgress
              type="okr"
              id={contributorDetails.goalObjectiveId}
              okr={contributorDetails}
              value={contributorDetails.score}
              dueDate={new Date("30/9/2020")}
            />
          ) : (
            ""
          )}
          <div className="people-okrs">
            {" "}
            {contributorDetails.objectiveCount || 0} Objectives,{" "}
            {contributorDetails.krCount || 0} Key Results{" "}
          </div>
        </CardContent>
      </Card>
    </Fragment>
  );
};

export default OkrProgressView;
