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

const OkrProgressView = (props) => {
  const { handleMenuClickHandler, dueDate, score, isProgress } = props;
  const item = {
    imagePath: "",
    firstName: "Rashmi",
    lastName: "Tiwari",
    fullName: "Rashmi Tiwari",
    designation: "Sr. Software Engineer",
    department: "IT",
    objectiveCount: 100,
    keyResultCount: 100,
  };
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
  };
  const handleToggle = (e, currentTarget, item) => {
    console.log(e, currentTarget, item);
    handleClick(e);
  };

  return (
    <Fragment>
      <Card className="people-node-card">
        <CardHeader
          avatar={
            item.imagePath ? (
              <Avatar
                alignItems="flex-start"
                aria-label="user-image"
                src={item.imagePath}
                className="user-img"
              />
            ) : (
              <Avatar>{getUserName(item)}</Avatar>
            )
          }
          action={
            <Fragment>
              <IconButton
                aria-label="settings"
                className="more-action-btn"
                onClick={(e) => handleToggle(e, e.currentTarget, item)}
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
                <MenuItem
                  onClick={(e) => handleMenuClick(e, "View Alignment Map")}
                >
                  View Alignment Map
                </MenuItem>
                <MenuItem onClick={(e) => handleMenuClick(e, "View Profile")}>
                  View Profile
                </MenuItem>
                <MenuItem onClick={(e) => handleMenuClick(e, "Request 1:1")}>
                  Request 1:1
                </MenuItem>
              </Menu>
            </Fragment>
          }
          title={<Typography>{getFullName(item)}</Typography>}
          subheader={
            <Fragment>
              <Typography variant="body2">{item.designation}</Typography>
              <Typography variant="body2">{item.department}</Typography>
            </Fragment>
          }
        />
        <CardContent>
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
          <div className="people-okrs">
            {" "}
            {item.objectiveCount} Objectives, {item.keyResultCount} Key Results{" "}
          </div>
        </CardContent>
      </Card>
    </Fragment>
  );
};

export default OkrProgressView;
