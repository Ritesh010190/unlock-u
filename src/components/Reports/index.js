import React, { Fragment, useEffect } from "react";
import { Box, Typography, Icon } from "@material-ui/core";
import WbIncandescentOutlinedIcon from "@material-ui/icons/WbIncandescentOutlined";
import Header from "./Header";
import OkrProgressChart from "./OkrProgressChart/index";
import WeeklyKRChart from "./WeeklyKRChart/index";
import WeeklyKRGrowthChart from "./WeeklyKRGrowthChart/index";
import FeedbackChart from "./FeedbackChart/index";
import { getLocalStorageItem } from "../../services/StorageService";
import { getQuarterStartEnd } from "../../config/utils";

const Reports = (props) => {
  const { getAvgOkrReport, getMostWeeklyKrReport } = props;

  const getUserDetails = () => {
    const { currentYear } = getQuarterStartEnd();
    const userDetail = JSON.parse(getLocalStorageItem("userDetail"));
    const employeeId = userDetail ? userDetail.employeeId : 0;
    const selectedYear = getLocalStorageItem("year") || currentYear;
    const cycleId = getLocalStorageItem("cycleId") || 0;
    return `empId=${employeeId}&cycleId=${cycleId}&year=${selectedYear}`;
  };

  return (
    <Fragment>
      <Box style={{ display: "flex" }}>
        <Header />
      </Box>
      <div className="wrapper" style={{ overflow: "auto", height: 300 }}>
        <Box height={50}></Box>
        <Box display="flex">
          <Box width={"48%"} mr={2}>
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
            <Box p={4} style={{ background: "white" }}>
              <OkrProgressChart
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
          <Box width={"48%"} ml={2}>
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
            <Box p={4} style={{ background: "white" }}>
              <WeeklyKRChart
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
        <Box height={20}></Box>
        <Box display="flex">
          <Box width={"48%"} mr={2}>
            <Typography variant="h3" gutterBottom>
              Most weekly KR update Growth cycle/cycle{" "}
            </Typography>
            <Box p={4} style={{ background: "white" }}>
              <WeeklyKRGrowthChart />
            </Box>
          </Box>
          <Box width={"48%"} ml={2}>
            <Typography variant="h3" gutterBottom>
              Most Feedback
            </Typography>
            <Box p={4} style={{ background: "white" }}>
              <FeedbackChart />
            </Box>
          </Box>
        </Box>
        <Box height={200}></Box>
      </div>
    </Fragment>
  );
};

export default Reports;
