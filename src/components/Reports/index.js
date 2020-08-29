import React, { Fragment } from "react";
import { Box, Typography } from "@material-ui/core";
import Header from "./Header";
import OkrProgressChart from "./OkrProgressChart/index";
import WeeklyKRChart from "./WeeklyKRChart/index";
import WeeklyKRGrowthChart from "./WeeklyKRGrowthChart/index";
import FeedbackChart from "./FeedbackChart/index";

const Reports = () => {
  return (
    <Fragment>
      <Box style={{ display: "flex" }}>
        <Header />
      </Box>
      <div className="wrapper" style={{ overflow: "auto", height: 300 }}>
        <Box height={200}></Box>
        <Box display="flex">
          <Box width={"48%"} mr={2}>
            <Typography>Average OKR Score</Typography>
            <Box p={4} style={{ background: "white" }}>
              <OkrProgressChart />
            </Box>
          </Box>
          <Box width={"48%"} ml={2}>
            <Typography>Most Weekly KR updates</Typography>
            <Box p={4} style={{ background: "white" }}>
              <WeeklyKRChart />
            </Box>
          </Box>
        </Box>
        <Box height={20}></Box>
        <Box display="flex">
          <Box width={"48%"} mr={2}>
            <Typography>Most weekly KR update Growth cycle/cycle </Typography>
            <Box p={4} style={{ background: "white" }}>
              <WeeklyKRGrowthChart />
            </Box>
          </Box>
          <Box width={"48%"} ml={2}>
            <Typography>Most Feedback</Typography>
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
