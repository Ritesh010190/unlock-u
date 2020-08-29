import React, { Fragment, useState, useEffect } from "react";
import { CssBaseline, Popover } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import OkrProgressView from "./OkrProgressView";

const OkrProgressChart = ({ getAvgOkrReport, getUserDetails }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [chartDetails, setChartDetails] = useState([]);

  useEffect(() => {
    // getReportDetails();
  }, []);

  const getReportDetails = async () => {
    const avgOkrReportData = await getAvgOkrReport(getUserDetails());
    debugger;
    console.log(avgOkrReportData);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleMenuClickHandler = (event, actionName) => {
    setAnchorEl(null);
  };
  const openOkrProgressView = (event, category, yAxis) => {
    console.log(category, yAxis);
    setAnchorEl(event.currentTarget);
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
      enabled: false,
      startOnTick: true,
      endOnTick: true,
      showLastLabel: true,
    },
    yAxis: {
      title: {
        enabled: false,
        text: "",
      },
      startOnTick: true,
      endOnTick: true,
      showLastLabel: true,
      labels: {
        format: "{value} %",
      },
      lineColor: "#CB00FF", // High -- #BF3002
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
    // tooltip: {
    //   enabled: false,
    // },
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
              console.log(event, event.currentTarget);
              console.log(event.point, event.point.id);
              console.log("Category: " + this.category + ", value: " + this.y);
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
        data: [
          // [
          //   {
          //     x: 161.2,
          //     y: 51.6,
          //     id: "sr-1-nav",
          //     name: "Point1",
          //     color: "#FF00FF",
          //   },
          // ],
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
        ],
      },
      {
        name: "Lowest",
        color: "#A1ABB9",
        marker: {
          symbol: "circle",
        },
        data: [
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
        ],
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
      >
        <OkrProgressView handleMenuClickHandler={handleMenuClickHandler} />
      </Popover>
    </Fragment>
  );
};

export default OkrProgressChart;
