import React, { Fragment, useState, useEffect } from "react";
import { CssBaseline, Popover } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import OkrProgressView from "./OkrProgressView";

const OkrProgressChart = (props) => {
  const { getAvgOkrReport, getUserDetails } = props;
  const [anchorEl, setAnchorEl] = useState(null);
  const [highestSeries, setHighestSeries] = useState([]);
  const [lowestSeries, setLowestSeries] = useState([]);
  const [apiDetails, setAPIDetails] = useState([]);
  const [contributorDetails, setContributorDetails] = useState();

  useEffect(() => {
    getReportDetails();
  }, []);

  const getReportDetails = async () => {
    const avgOkrReportData = await getAvgOkrReport(getUserDetails());
    if (
      avgOkrReportData &&
      avgOkrReportData.data &&
      avgOkrReportData.data.entity
    ) {
      const details = avgOkrReportData.data.entity;
      const { okrScoreReportResponses } = details;
      const scoreReportData = okrScoreReportResponses.reduce(
        (arr, elem) => arr.concat(elem.contributorsDotResponses),
        []
      );
      const chartDetails = scoreReportData;
      const scoreRangeLowest =
        chartDetails &&
        chartDetails.length &&
        chartDetails.filter((item) => item.scoreRange === "Lowest");
      const scoreRangeHighest =
        chartDetails &&
        chartDetails.length &&
        chartDetails.filter((item) => item.scoreRange === "Highest");

      const lowRangeData =
        scoreRangeLowest &&
        scoreRangeLowest.length &&
        scoreRangeLowest.map((item, index) => ({
          x: item.goalObjectiveId,
          y: item.score,
          name: item.goalObjectiveId,
          id: item.goalObjectiveId,
        }));
      const hightRangeData =
        scoreRangeHighest &&
        scoreRangeHighest.length &&
        scoreRangeHighest.map((item, index) => ({
          x: item.goalObjectiveId,
          y: item.score,
          name: item.goalObjectiveId,
          id: item.goalObjectiveId,
        }));
      setAPIDetails(scoreReportData);
      setHighestSeries(hightRangeData);
      setLowestSeries(lowRangeData);
    }
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleMenuClickHandler = (event, actionName) => {
    setAnchorEl(null);
  };
  const openOkrProgressView = (event, category, yAxis) => {
    const { point } = event;
    const memberList =
      apiDetails && apiDetails.length
        ? apiDetails.find((item) => item.goalObjectiveId === point.id)
        : [];
    setContributorDetails(memberList);
    setAnchorEl(event);
  };

  const scatterChartData = {
    chart: {
      type: "scatter",
      zoomType: "xy",
    },
    title: {
      text: "",
    },
    credits: {
      enabled: false,
    },
    subtitle: {
      text: "",
    },
    xAxis: {
      title: {
        enabled: false,
        text: "",
      },
      visible: false,
      enabled: false,
      startOnTick: true,
      endOnTick: true,
      showLastLabel: true,
    },
    yAxis: {
      categories: ["", "20", "40", "60", "80", "100"],
      minTickInterval: 20,
      max: 100,
      labels: {
        formatter: function () {
          return this.value + `${this.value ? "%" : ""}`;
        },
      },
      // gridLineColor: "#CB00FF", // #e6e6e6 // High -- #BF3002
      title: {
        enabled: false,
        text: "",
      },
      startOnTick: true,
      endOnTick: true,
      showLastLabel: true,
      lineWidth: 1,
    },
    legend: {
      enabled: true,
      backgroundColor: Highcharts.defaultOptions.chart.backgroundColor,
      borderWidth: 1,
    },
    tooltip: {
      enabled: false,
    },
    plotOptions: {
      series: {
        cursor: "pointer",
        point: {
          events: {
            click: function (event) {
              openOkrProgressView(event, this.category, this.y);
            },
          },
        },
      },
      scatter: {
        marker: {
          radius: 5,
          states: {
            hover: {
              enabled: true,
              lineColor: "rgb(100,100,100)",
            },
          },
        },
        states: {
          hover: {
            marker: {
              enabled: false,
            },
          },
        },
      },
    },
    series: [
      {
        name: "Highest",
        color: "#39A3FA",
        marker: {
          symbol: "circle",
        },
        data: highestSeries,
      },
      {
        name: "Lowest",
        color: "#A1ABB9",
        marker: {
          symbol: "circle",
        },
        data: lowestSeries,
      },
    ],
  };

  return (
    <Fragment>
      <CssBaseline />
      <HighchartsReact highcharts={Highcharts} options={scatterChartData} />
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
        <OkrProgressView
          contributorDetails={contributorDetails}
          handleMenuClickHandler={handleMenuClickHandler}
          dueDate={new Date("30/9/2020")}
          isProgress={true}
          {...props}
        />
      </Popover>
    </Fragment>
  );
};

export default OkrProgressChart;
