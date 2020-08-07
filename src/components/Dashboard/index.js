import React, { Fragment } from 'react';
import { Typography, Grid, Button } from '@material-ui/core';
import { DownloadIcon } from '../../config/svg/MyGoalSvg';
import { GoalIcon } from '../../config/svg/DashboardSvg';
import DonutChart from 'react-donut-chart';
import '../../styles/dashboard.scss';
import reactDonutChart from 'react-donut-chart';

export default function Dashboard(props) {
	//   console.log(props);
	const { listOkrResult, listOkrStatusResult, filterMyGoalsHandler } = props;
	const { okrStatusDetails } = listOkrStatusResult;
	const [chartData, setChartData] = React.useState([]);
	const [isClicked, setIsClicked] = React.useState(0);
	React.useEffect(() => {
		if (listOkrResult) {
			const details =
				Boolean(okrStatusDetails) &&
				okrStatusDetails.length &&
				okrStatusDetails.map((item) => {
					const data = listOkrResult[item.code];
					const details = Boolean(data) && data.length && data[0];
					const okrCount = listOkrResult.okrCount;
					const dataValue = (details.objectiveCount / okrCount) * 100;
					return {
						label: item.statusName,
						value: dataValue,
						className: `${item.code}`,
					};
				});
			setChartData(details);
		}
	}, [listOkrResult, listOkrStatusResult]);
	const progressListItemClick = (item) => {
		setIsClicked((prev) => (item.id === prev ? 0 : item.id));
		filterMyGoalsHandler(item);
		const element = document.querySelector(`.${item.code}`);
		console.log(element);
		element.class = 'selected';
	};
	const renderProgressPoint = () => {
		return (
			Boolean(okrStatusDetails) &&
			okrStatusDetails.length &&
			okrStatusDetails.map((item) => {
				const data = listOkrResult[item.code];
				const details = Boolean(data) && data.length && data[0];
				const okrCount = listOkrResult.okrCount;
				const dataValue = (details.objectiveCount / okrCount) * 100;
				return (
					<div
						className={isClicked === item.id ? 'progress-card clicked' : 'progress-card'}
						onClick={() => progressListItemClick(item)}
					>
						<div className={`pie-wrapper ${item.code}`}>
							<div className='csspie' data-value={dataValue}></div>
						</div>
						<div className='margin-left1'>
							<Typography variant='h4' className='margin-bot5'>
								{item.statusName}
							</Typography>
							<div className='flex'>
								<Typography variant='body2'>
									Objective(s)
									<span className='point'>{details.objectiveCount}</span>
								</Typography>
								<Typography variant='body2' className='margin-left1'>
									Key Result(s)
									<span className='point'>{details.keyResultCount}</span>
								</Typography>
							</div>
						</div>
					</div>
				);
			})
		);
	};

	return (
		<Fragment>
			<div className='dashboard-bg'>
				<div className='my-progress margin-bot15 common-section'>
					<Typography variant='h4' className='margin-bot15 font-weight-300'>
						My Progress
					</Typography>
					<Grid container spacing={3} alignItems='center'>
						<Grid item xs={3}>
							<DonutChart
								data={chartData}
								colors={['#DAE0EA', '#FF0000', '#FF9401', '#60A917']}
								height={240}
								width={240}
								strokeColor={'white'}
								legend={false}
								selectedOffset={0.08}
								startAngle={-95}
							/>
						</Grid>
						<Grid item xs={6} className='okr-progress-filter'>
							{renderProgressPoint()}
						</Grid>
					</Grid>
				</div>
			</div>
			<div className="common-section">
				<div className="flex margin-bot15">
					<Typography variant='h4' className='font-weight-300'>My Goals</Typography>
					<Button className='download-btn margin-left1' color='primary'>
						<GoalIcon />
					</Button>
					<Button className='clear-filter-btn margin-left1' color='primary'>
						Clear Filter
					</Button>
				</div>
			</div>
		</Fragment>
	);
}
