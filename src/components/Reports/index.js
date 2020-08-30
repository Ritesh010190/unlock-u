import React, { Fragment, useState } from "react";
import {
  Box,
  Typography,
  Icon,
  Button,
  Menu,
  MenuItem,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import WbIncandescentOutlinedIcon from "@material-ui/icons/WbIncandescentOutlined";
import Header from "./Header";
import OkrProgressChart from "./OkrProgressChart/index";
import WeeklyKRChart from "./WeeklyKRChart/index";
import WeeklyKRGrowthChart from "./WeeklyKRGrowthChart/index";
import FeedbackChart from "./FeedbackChart/index";
import { getLocalStorageItem } from "../../services/StorageService";
import { getQuarterStartEnd } from "../../config/utils";
import ExpandMoreOutlinedIcon from "@material-ui/icons/ExpandMoreOutlined";
import { FullScreenIcon, ReCenterIcon } from "../../config/svg/GlobalSvg";

const useStyle = makeStyles((theme) => ({
  headerDisplay: {
    display: "flex",
  },
  fullScreen: {
    width: "100%",
  },
  chartSize: {
    width: "48%",
  },
  hideDisplay: {
    display: "none",
  },
}));

const Reports = (props) => {
  const { getAvgOkrReport, getMostWeeklyKrReport } = props;
  const classes = useStyle();
  const [anchorEl, setAnchorEl] = useState(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [chartIndex, setChartIndex] = useState(0);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getUserDetails = () => {
    const { currentYear } = getQuarterStartEnd();
    const userDetail = JSON.parse(getLocalStorageItem("userDetail"));
    const employeeId = userDetail ? userDetail.employeeId : 0;
    const selectedYear = getLocalStorageItem("year") || currentYear;
    const cycleId = getLocalStorageItem("cycleId") || 0;
    return `empId=${employeeId}&cycleId=${cycleId}&year=${selectedYear}`;
  };
  const clickFullScreenHandle = (event, index, chartName) => {
    console.log(event, index, chartName);
    setIsFullScreen((prev) => !prev);
    setChartIndex(index);
  };
  const clickExitFullScreenHandle = () => {
    setIsFullScreen(false);
    setChartIndex(0);
  };
  // const renderIcon = () => {
  //   retun
  // }

  return (
    <Fragment>
      <Box
        className={
          isFullScreen && chartIndex !== 0
            ? classes.hideDisplay
            : classes.headerDisplay
        }
      >
        <Header />
      </Box>
      <div className="wrapper" style={{ overflow: "auto", height: 300 }}>
        <Box
          height={50}
          className={isFullScreen ? classes.hideDisplay : ""}
        ></Box>
        <Box display="flex">
          <Box
            className={
              isFullScreen && chartIndex === 2
                ? classes.fullScreen
                : isFullScreen && chartIndex !== 2
                ? classes.hideDisplay
                : classes.chartSize
            }
            mr={2}
          >
            <Box
              display="flex"
              alignItems="center"
              justifyContent="left"
              mb={2}
            >
              <Typography variant="h3">Average OKR Score</Typography>
              <Icon style={{ marginLeft: 8 }}>
                <WbIncandescentOutlinedIcon
                  style={{ transform: "rotate(180deg)" }}
                />
              </Icon>
            </Box>
            <Box p={4} pt={1} style={{ background: "white" }}>
              <Box display="flex" justifyContent="flex-end">
                {isFullScreen && chartIndex === 2 ? (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickExitFullScreenHandle(event, 2, "OKRScore")
                    }
                  >
                    <ReCenterIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickFullScreenHandle(event, 2, "OKRScore")
                    }
                  >
                    <FullScreenIcon />
                  </IconButton>
                )}
              </Box>
              <OkrProgressChart
                {...props}
                getAvgOkrReport={getAvgOkrReport}
                getUserDetails={getUserDetails}
              />
              <Box display="flex" justifyContent="center">
                <Typography
                  variant="subtitle2"
                  style={{
                    paddingBottom: 0,
                    paddingRight: 16,
                    color: "#CB00FF",
                  }}
                >
                  Minimum Organizational Thrashold
                </Typography>
                <Typography
                  variant="subtitle2"
                  style={{ paddingBottom: 0, color: "#BF3002 " }}
                >
                  Average Organizational Score
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box
            className={
              isFullScreen && chartIndex === 3
                ? classes.fullScreen
                : isFullScreen && chartIndex !== 3
                ? classes.hideDisplay
                : classes.chartSize
            }
            ml={2}
          >
            <Box
              display="flex"
              alignItems="center"
              justifyContent="left"
              mb={2}
            >
              <Typography variant="h3">Most Weekly KR updates</Typography>
              <Icon style={{ marginLeft: 8 }}>
                <WbIncandescentOutlinedIcon
                  style={{ transform: "rotate(180deg)" }}
                />
              </Icon>
            </Box>
            <Box p={4} pt={1} style={{ background: "white" }}>
              <Box display="flex" justifyContent="flex-end">
                {isFullScreen && chartIndex === 3 ? (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickExitFullScreenHandle(event, 3, "KRUpdate")
                    }
                  >
                    <ReCenterIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickFullScreenHandle(event, 3, "KRUpdate")
                    }
                  >
                    <FullScreenIcon />
                  </IconButton>
                )}
              </Box>
              <WeeklyKRChart
                {...props}
                getMostWeeklyKrReport={getMostWeeklyKrReport}
                getUserDetails={getUserDetails}
              />
              <Box display="flex" justifyContent="center">
                <Typography variant="subtitle2" style={{ paddingBottom: 0 }}>
                  Top 6 KR with most updates in a week
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
          height={20}
          className={isFullScreen ? classes.hideDisplay : ""}
        ></Box>
        <Box display="flex">
          <Box
            className={
              isFullScreen && chartIndex === 4
                ? classes.fullScreen
                : isFullScreen && chartIndex !== 4
                ? classes.hideDisplay
                : classes.chartSize
            }
            mr={2}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography variant="h3" gutterBottom>
                Most weekly KR update Growth cycle/cycle{" "}
              </Typography>
              <Button
                aria-controls="simple-menu"
                aria-haspopup="true"
                onClick={handleClick}
                style={{ backgroundColor: "#fff" }}
              >
                Top 6 Key Results <ExpandMoreOutlinedIcon />
              </Button>
              <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose}>Top 8 Key Results</MenuItem>
                <MenuItem onClick={handleClose}>Top 10 Key Results</MenuItem>
                <MenuItem onClick={handleClose}>Top 12 Key Results</MenuItem>
              </Menu>
            </Box>
            <Box p={4} pt={1} style={{ background: "white" }}>
              <Box display="flex" justifyContent="flex-end">
                {isFullScreen && chartIndex === 4 ? (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickExitFullScreenHandle(event, 4, "MostKRUpdate")
                    }
                  >
                    <ReCenterIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickFullScreenHandle(event, 4, "MostKRUpdate")
                    }
                  >
                    <FullScreenIcon />
                  </IconButton>
                )}
              </Box>
              <WeeklyKRGrowthChart {...props} />
            </Box>
          </Box>
          <Box
            className={
              isFullScreen && chartIndex === 5
                ? classes.fullScreen
                : isFullScreen && chartIndex !== 5
                ? classes.hideDisplay
                : classes.chartSize
            }
            ml={2}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              mb={2}
            >
              <Typography
                variant="h3"
                gutterBottom
                style={{ paddingBottom: 8 }}
              >
                Most Feedback
              </Typography>
            </Box>
            <Box p={4} pt={1} style={{ background: "white" }}>
              <Box display="flex" justifyContent="flex-end">
                {isFullScreen && chartIndex === 5 ? (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickExitFullScreenHandle(event, 5, "Feedback")
                    }
                  >
                    <ReCenterIcon />
                  </IconButton>
                ) : (
                  <IconButton
                    className="fit-to-screen-icon"
                    onClick={(event) =>
                      clickFullScreenHandle(event, 5, "Feedback")
                    }
                  >
                    <FullScreenIcon />
                  </IconButton>
                )}
              </Box>
              <FeedbackChart {...props} />
            </Box>
          </Box>
        </Box>
        <Box
          height={200}
          className={isFullScreen ? classes.hideDisplay : ""}
        ></Box>
      </div>
    </Fragment>
  );
};

export default Reports;
