import React, { Fragment, useState, useEffect } from "react";
import { CssBaseline, Popover } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import OkrProgressView from "./OkrProgressView";

const high = [
  [161.2, 51.6],
  [167.5, 59.0],
  [159.5, 49.2],
  [157.0, 63.0],
  [155.8, 53.6],
  [170.0, 59.0],
  [159.1, 47.6],
  [166.0, 69.8],
  [176.2, 66.8],
  [160.2, 75.2],
];
const low = [
  [174.0, 39],
  [175.3, 38],
  [193.5, 37],
  [186.5, 36],
  [187.2, 35],
  [181.5, 20],
  [184.0, 19],
  [184.5, 18],
  [175.0, 25],
  [184.0, 15],
];
const OkrProgressChart = ({ getAvgOkrReport, getUserDetails }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [highestSeries, setHighestSeries] = useState(high);
  const [lowestSeries, setLowestSeries] = useState(low);
  const [apiDetails, setAPIDetails] = useState([]);

  useEffect(() => {
    getReportDetails();
  }, []);

  const getReportDetails = async () => {
    const avgOkrReportData = await getAvgOkrReport(getUserDetails());
    console.log(avgOkrReportData);
    if (
      avgOkrReportData &&
      avgOkrReportData.data &&
      avgOkrReportData.data.entity
    ) {
      const details = avgOkrReportData.data.entity;
      const { okrScoreReportResponses } = details;
      const newArr = okrScoreReportResponses.map((item) => {
        const nextArr = item.contributorsDotResponses.map((it) => it);
        return nextArr;
      });
      console.log(newArr);
      const ChartData =
        details &&
        details.length &&
        details.map((item, index) => ({
          x: index,
          y: item.krUpdate,
          name: item.goalKeyId,
          id: item.goalKeyId,
        }));
      setAPIDetails(details);
      console.log(ChartData);
      setHighestSeries(high);
      setLowestSeries(low);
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
    console.log(category, yAxis, point);
    console.log(apiDetails);
    setAnchorEl(event);
  };
  window.showMoreDetails = () => {
    console.log("showMoreDetails");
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
      //   layout: "vertical",
      //   align: "center",
      //   verticalAlign: "top",
      //   x: 100,
      //   y: 70,
      //   floating: true,
      backgroundColor: Highcharts.defaultOptions.chart.backgroundColor,
      borderWidth: 1,
    },
    tooltip: {
      enabled: false,
      useHTML: true,
      backgroundColor: "#000000",
      borderRadius: 6,
      borderColor: "#000000",
      valueDecimals: 2,
      animation: true,
      style: {
        color: "white",
        opacity: 0.75,
        shadow: "0px 3px 6px #000000",
        pointerEvents: "auto",
      },
      hideDelay: 1000,
      formatter() {
        const { point } = this;
        return `<span>
        <span>Rating = ${point.y}</span>
        <button type="button" onclick="showMoreDetails()">More Details</button>
       </span>`;
      },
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
          handleMenuClickHandler={handleMenuClickHandler}
          dueDate={new Date("30/9/2020")}
          score={60}
          isProgress={true}
        />
      </Popover>
    </Fragment>
  );
};

export default OkrProgressChart;
