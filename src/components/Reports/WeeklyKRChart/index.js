import React, { Fragment, useState, useEffect } from "react";
import { CssBaseline } from "@material-ui/core";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import KRContributor from "../KRContributor";

const WeeklyKRChart = ({ getMostWeeklyKrReport, getUserDetails }) => {
  // const contributorList = [
  //   {
  //     id: "293672",
  //     imagePath: "",
  //     firstName: "Rashmi",
  //     lastName: "Tiwari",
  //     fullName: "Rashmi Tiwari",
  //     designation: "Sr. Software Engineer",
  //     department: "IT",
  //     objectiveCount: 100,
  //     keyResultCount: 100,
  //   },
  // ];
  const [anchorEl, setAnchorEl] = useState(null);
  const [chartDetails, setChartDetails] = useState([]);
  const [apiDetails, setAPIDetails] = useState([]);
  const [contributorList, setContributorList] = useState([]);

  useEffect(() => {
    getReportDetails();
  }, []);

  const getReportDetails = async () => {
    const mostWeeklyKrReportData = await getMostWeeklyKrReport(
      getUserDetails()
    );
    if (
      mostWeeklyKrReportData &&
      mostWeeklyKrReportData.data &&
      mostWeeklyKrReportData.data.entityList
    ) {
      const details = mostWeeklyKrReportData.data.entityList;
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
      setChartDetails(ChartData);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const openOkrProgressView = (event, category, yAxis) => {
    // console.log(category, yAxis, apiDetails);
    // console.log(chartDetails);
    const { point } = event;
    const memberList =
      apiDetails && apiDetails.length
        ? apiDetails.find((item) => item.goalKeyId === point.id)
        : [];
    // console.log(memberList);
    setContributorList(memberList.keyContributorsResponses || []);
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
      crosshair: false,
      title: {
        text: "Top 6 KR with most updates in a week",
      },
      visible: false,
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
      column: {
        pointPadding: 0.2,
        borderWidth: 0,
      },
    },
    series: [
      {
        name: "",
        data: chartDetails,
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
