import React, { Fragment, useState } from "react";
import { CssBaseline } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import KRContributor from "../KRContributor";

const WeeklyKRGrowthChart = () => {
  const contributorList = [
    {
      id: "293672",
      imagePath: "",
      firstName: "Rashmi",
      lastName: "Tiwari",
      fullName: "Rashmi Tiwari",
      designation: "Sr. Software Engineer",
      department: "IT",
      objectiveCount: 100,
      keyResultCount: 100,
    },
  ];
  const [anchorEl, setAnchorEl] = useState(null);
  const handleClose = () => {
    // setAnchorEl(null);
  };
  const openOkrProgressView = (event, category, yAxis) => {
    console.log(category, yAxis);
    setAnchorEl(event.currentTarget);
  };
  const onContributorNameClick = (event, contributorDetails) => {
    event.preventDefault();
    setAnchorEl(null);
  };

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
            click: function (event) {
              console.log(event, event.currentTarget);
              console.log(event.point);
              console.log("Category: " + this.category + ", value: " + this.y);
              openOkrProgressView(event, this.category, this.y);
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

  return (
    <Fragment>
      <CssBaseline />
      <HighchartsReact highcharts={Highcharts} options={splineChartData} />
      <KRContributor
        contributorList={contributorList}
        anchorEl={anchorEl}
        onContributorNameClick={onContributorNameClick}
        handleClose={handleClose}
        dueDate={new Date('30/9/2020')}
        score={60}
        isProgress={true}
      />
    </Fragment>
  );
};

export default WeeklyKRGrowthChart;
