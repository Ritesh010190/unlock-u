import React, { Fragment, useState } from "react";
import { CssBaseline } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import KRContributor from "../KRContributor";

const WeeklyKRChart = () => {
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
      headerFormat: "", //'<span style="font-size:10px">{point.key}</span><table>',
      pointFormat: "",
      // '<tr><td style="color:{series.color};padding:0">{series.name}: </td>' +
      // '<td style="padding:0"><b>{point.y:.1f} mm</b></td></tr>',
      footerFormat: "", //"</table>",
      shared: true,
      useHTML: true,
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
      column: {
        pointPadding: 0.2,
        borderWidth: 0,
      },
    },
    series: [
      {
        name: "",
        data: [49.9, 71.5, 106.4, 129.2, 144.0, 176.0],
      },
    ],
  };

  return (
    <Fragment>
      <CssBaseline />
      <HighchartsReact highcharts={Highcharts} options={basicColumnChartData} />
      <KRContributor
        contributorList={contributorList}
        anchorEl={anchorEl}
        onContributorNameClick={onContributorNameClick}
        handleClose={handleClose}
        isProgress={false}
      />
    </Fragment>
  );
};

export default WeeklyKRChart;
