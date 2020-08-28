import React, { Fragment } from "react";
import { Box, CssBaseline } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import Header from "./Header";

const Reports = () => {
  const splineChartData = {
    chart: {
      type: "spline",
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
      categories: [
        "Week 2",
        "Week 4",
        "Week 6",
        "Week 8",
        "Week 10",
        "Week 12",
      ],
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        formatter: function () {
          return this.value + "%";
        },
      },
    },
    tooltip: {
      crosshairs: false,
      shared: true,
    },
    plotOptions: {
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
      //   spline: {
      //     marker: {
      //       radius: 4,
      //       lineColor: "#666666",
      //       lineWidth: 1,
      //     },
      //   },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "",
        lineColor: "#F3431D",
        lineWidth: 5,
        marker: {
          symbol: "circle",
          radius: 4,
          lineColor: "#F3431D",
          lineWidth: 10,
          fillCOlor: "#F3431D",
        },
        data: [
          20,
          85,
          40,
          {
            y: 90,
            marker: {
              symbol: "",
            },
          },
          28,
          90,
        ],
      },
      {
        name: "",
        lineColor: "#18D1BC",
        marker: {
          symbol: "circle",
          radius: 4,
          lineColor: "#18D1BC",
          lineWidth: 10,
        },
        data: [
          {
            y: 30,
            marker: {
              symbol: "",
            },
          },
          72,
          25,
          98,
          35,
          97,
        ],
      },
    ],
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
    },
    legend: {
      enabled: false,
      layout: "vertical",
      align: "center",
      verticalAlign: "top",
      x: 100,
      y: 70,
      floating: true,
      backgroundColor: Highcharts.defaultOptions.chart.backgroundColor,
      borderWidth: 1,
    },
    plotOptions: {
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
          headerFormat: "<b>{series.name}</b><br>",
          pointFormat: "{point.x} cm, {point.y} kg",
        },
      },
    },
    series: [
      {
        name: "",
        color: "rgba(223, 83, 83, .5)",
        marker: {
          symbol: "circle",
        },
        data: [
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
        name: "",
        color: "rgba(119, 152, 191, .5)",
        marker: {
          symbol: "circle",
        },
        data: [
          [174.0, 65.6],
          [175.3, 71.8],
          [193.5, 80.7],
          [186.5, 72.6],
          [187.2, 78.8],
          [181.5, 74.8],
          [184.0, 86.4],
          [184.5, 78.4],
          [175.0, 62.0],
          [184.0, 81.6],
        ],
      },
    ],
  };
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
        data: [5, 3, 4, 7, 2, 5],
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
  const basicColumnChartData = {
    chart: {
      type: "column",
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
    //   categories: [
    //     "Jan",
    //     "Feb",
    //     "Mar",
    //     "Apr",
    //     "May",
    //     "Jun",
    //   ],
      crosshair: false,
      title: {
        text: "Top 6 KR with most updates in a week",
      },
    },
    yAxis: {
	  min: 0,
      title: {
        text: "",
      },	  
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      headerFormat: '<span style="font-size:10px">{point.key}</span><table>',
      pointFormat:
        '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
        '<td style="padding:0"><b>{point.y:.1f} mm</b><a href="https://google.com" target="_blank">Click</a></td></tr>',
      footerFormat: "</table>",
      shared: true,
      useHTML: true,
    },
    plotOptions: {
      series: {
        cursor: "pointer",
        point: {
          events: {
            click: function (event) {
              console.log("Category: " + this.category + ", value: " + this.y, event);
            },
          },
        },
      },
      column: {
        pointPadding: 0.2,
        borderWidth: 0,
      },
    },
    series: [
      {
        name: "Tokyo",
        data: [
          49.9,
          71.5,
          106.4,
          129.2,
          144.0,
          176.0
        ],
      },
    ],
  };

  return (
    <Fragment>
      <Box style={{ display: "none" }}>
        <Header />
      </Box>
      <div className="wrapper" style={{ overflow: "auto", height: 300 }}>
        <Box display="flex" justifyContent="space-between">
          <Box p={4} style={{ background: "white" }}>
            <CssBaseline />
            <HighchartsReact
              highcharts={Highcharts}
              options={scatterChartData}
            />
          </Box>
          <Box p={4} style={{ background: "white" }}>
            <CssBaseline />
            <HighchartsReact
              highcharts={Highcharts}
              options={basicColumnChartData}
            />
          </Box>
        </Box>
        <br />
        <br />
        <Box display="flex" justifyContent="space-between">
          <Box p={4} style={{ background: "white" }}>
            <CssBaseline />
            <HighchartsReact
              highcharts={Highcharts}
              options={splineChartData}
            />
          </Box>
          <Box p={4} style={{ background: "white" }}>
            <CssBaseline />
            <HighchartsReact
              highcharts={Highcharts}
              options={columnWithGroupedChartData}
            />
          </Box>
        </Box>
      </div>
    </Fragment>
  );
};

export default Reports;
