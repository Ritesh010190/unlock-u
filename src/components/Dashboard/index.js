/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment } from 'react';
import { Typography, Grid, Button } from '@material-ui/core';
import { GoalIcon } from '../../config/svg/DashboardSvg';
import { PieChart } from 'react-minimal-pie-chart';
import '../../styles/dashboard.scss';

export default function Dashboard(props) {
	const { listOkrResult, listOkrStatusResult, filterMyGoalsHandler } = props;
	const { okrStatusDetails } = listOkrStatusResult;
	const [selected, setSelected] = React.useState(-1);
	const [chartData, setChartData] = React.useState([]);
	const [isClicked, setIsClicked] = React.useState(0);
	const defaultLabelStyle = {
		fontSize: '4px',
		fill: '#ffffff',
	};

	React.useEffect(() => {
		if (listOkrResult) {
			const details =
				Boolean(okrStatusDetails) &&
				okrStatusDetails.length &&
				okrStatusDetails.map((item) => {
					const data = listOkrResult[item.code];
					const details = Boolean(data) && data.length && data[0];
					const okrCount = listOkrResult.okrCount;
					const dataValue = Math.round((details.objectiveCount / okrCount) * 100);
					return {
						value: dataValue,
						color: `#${item.color}`,
					};
				});
			setChartData(details);
		}
	}, [listOkrResult, listOkrStatusResult]);

	const clearFilter = () => {
		setIsClicked(0);
		setSelected(-1);
		filterMyGoalsHandler({});
	};
	const progressListItemClick = (item) => {
		setIsClicked(item.id);
		setSelected(item.id - 1);
		filterMyGoalsHandler(item);
	};

	const renderProgressPoint = () => {
		return (
			Boolean(okrStatusDetails) &&
			okrStatusDetails.length &&
			okrStatusDetails.map((item) => {
				const data = listOkrResult[item.code];
				const details = Boolean(data) && data.length && data[0];
				const okrCount = listOkrResult.okrCount;
				const dataValue = Math.round((details.objectiveCount / okrCount) * 100);
				return (
					<div
						className={isClicked === item.id ? 'progress-card clicked' : 'progress-card'}
						onClick={() => progressListItemClick(item)}
					>
						<div className={`pie-wrapper ${item.code}`}>
							<div className='csspie' data-value={dataValue}></div>
						</div>
						<div className='progress-card-content'>
							<Typography variant='h4' className=''>
								{item.statusName}
							</Typography>
							<div className='okr-details'>
								<Typography variant='body2'>Objective(s)<span className='point'>{details.objectiveCount}</span></Typography>
								<Typography variant='body2' className=''>Key Result(s)<span className='point'>{details.keyResultCount}</span></Typography>
							</div>
						</div>
					</div>
				);
			})
		);
	};

	return (
		<Fragment>
			<div className='my-progress'>
				<Typography variant='h4' className="home-title">
					My Progress
				</Typography>
				{listOkrResult && listOkrResult.avgScore && (
					<Fragment>
						<div className="okr-progress-area">
							<div className='donut-chart-dashboard'>
								<PieChart
									lineWidth={20}
									data={chartData}
									labelStyle={{ ...defaultLabelStyle }}
									style={{ position: 'relative', overflow: 'visible' }}
									paddingAngle={1}
									animate
									segmentsStyle={(index) => (index === selected ? 6 : 0)}
									segmentsShift={(index) => (index === selected ? 6 : 0)}
								>
									<circle cx='50' cy='50' r='35%' fill='white' />
									<text x='40' y='50' style={{ fontSize: '10px', fontWeight: 700 }}>
										{listOkrResult.avgScore}%
									</text>
									<text x='33' y='60' style={{ fontSize: '5px' }}>
										{'OKRs Attained'}
									</text>
								</PieChart>
							</div>
							<div className='okr-progress-filter'>
								{renderProgressPoint()}
							</div>
						</div>
					</Fragment>
				)}
			</div>
			<div className='dashboard-my-goals'>
				<div className="my-gaol-title">
					<Typography variant='h4' className="home-title">
						My Goals
					</Typography>
					{isClicked === 0 && (
						<Button className='download-btn ' color='primary'>
							<GoalIcon />
						</Button>
					)}
					{isClicked > 0 && (
						<Button className='clear-filter-btn ' color='primary' onClick={clearFilter}>
							Clear Filter
						</Button>
					)}
				</div>
			</div>
		</Fragment >
	);
}
