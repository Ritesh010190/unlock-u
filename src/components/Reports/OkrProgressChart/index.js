import React, { Fragment, useState } from "react";
import {
  Grow,
  Paper,
  ClickAwayListener,
  Popper,
  CssBaseline,
  Popover,
} from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import OkrProgressView from "./OkrProgressView";

const OkrProgressChart = () => {
  const [anchorEl, setAnchorEl] = useState(null);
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
        tooltip: {
          // enabled: false,
          headerFormat: "", //"<b>{series.name}</b><br>",
          pointFormat: "", //"{point.x} cm, {point.y}",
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

      {/* <Popper
        className="popper-menu-list"
        open={Boolean(anchorEl)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        anchorEl={anchorEl}
        transition
        placement="bottom-end"
      >
        {({ TransitionProps }) => (
          <Grow {...TransitionProps}>
            <ClickAwayListener onClickAway={handleClose}>
              <Paper>
                <OkrProgressView
                  handleMenuClickHandler={handleMenuClickHandler}
                />
              </Paper>
            </ClickAwayListener>
          </Grow>
        )}
      </Popper> */}
    </Fragment>
  );
};

export default OkrProgressChart;
