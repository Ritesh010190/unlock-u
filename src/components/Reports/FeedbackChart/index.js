import React, { Fragment } from "react";
import { Box, CssBaseline } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

const FeedbackChart = (props) => {
  const columnWithGroupedChartData = {
    chart: {
      type: "column",
    },
    title: {
      text: "",
    },
    credits: {
      enabled: false,
    },
    xAxis: {
      categories: ["User 1", "User 2", "User 3", "User 4", "User 5", "User 6"],
    },
    yAxis: {
      allowDecimals: false,
      min: 0,
      title: {
        text: "Number of Feedback",
      },
      lineWidth: 1,
    },
    tooltip: {
      formatter: function () {
        return (
          "<b>" +
          this.x +
          "</b><br/>" +
          this.series.name +
          ": " +
          this.y +
          "<br/>" +
          "Total: " +
          this.point.stackTotal
        );
      },
    },
    plotOptions: {
      column: {
        stacking: "normal",
      },
      series: {
        cursor: "pointer",
        point: {
          events: {
            click: function () {
              console.log("Category: " + this.category + ", value: " + this.y);
            },
          },
        },
      },
    },
    series: [
      {
        name: "Team",
        data: [5, 3, 4, 7, 2, 8],
        stack: "male",
      },
      {
        name: "Team",
        data: [5, 3, 4, 7, 2, 8],
        stack: "male",
      },
      {
        name: "Organization",
        data: [3, 4, 4, 2, 5, 9],
        stack: "male",
      },
      {
        name: "Shared",
        data: [2, 5, 6, 2, 1, 10],
        stack: "female",
      },
      {
        name: "Requested",
        data: [3, 0, 4, 4, 3, 11],
        stack: "female",
      },
      {
        name: "1 on 1 Requested",
        data: [3, 0, 4, 4, 3, 14],
        stack: "female",
      },
    ],
  };

  return (
    <Fragment>
      <CssBaseline />
      <HighchartsReact
        highcharts={Highcharts}
        options={columnWithGroupedChartData}
      />
    </Fragment>
  );
};

export default FeedbackChart;
