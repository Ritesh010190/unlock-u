/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect } from 'react';
import { Typography, Button } from '@material-ui/core';
import { GoToButton } from '../../config/svg/Action';
import { PieChart } from 'react-minimal-pie-chart';
import '../../styles/dashboard.scss';
import { isModulePermission } from '../../config/utils';
import { MY_GOAL } from '../../config/app-url';
import { removeLocalStorageItem } from '../../services/StorageService';
import { useHistory } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Dashboard(props) {
	const {
		listOkrResult,
		listOkrStatusResult,
		filterMyGoalsHandler,
		resetOkr,
		updateRoute,
		updateCheckedOption,
		onSliceClick,
		filterCleared,
		isParentClicked,
	} = props;
	const { okrStatusDetails } = listOkrStatusResult;
	const { t } = useTranslation();
	const [selected, setSelected] = React.useState(-1);
	const [chartData, setChartData] = React.useState([]);
	const [isClicked, setIsClicked] = React.useState(0);
	const history = useHistory();

	useEffect(() => {
		if (filterCleared && !isParentClicked) {
			setIsClicked(0);
			setSelected(-1);
		}
	}, [filterCleared, isParentClicked]);
	useEffect(() => {
		if (props.clearDashboardFilter) {
			clearFilter();
		}
	}, [props.clearDashboardFilter]);

	useEffect(() => {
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
						value: dataValue ? dataValue : 0,
						color: `#${item.color}`,
					};
				});
			setChartData(details);
		}
	}, [listOkrResult, listOkrStatusResult]);

	const clearFilter = () => {
		setIsClicked(0);
		setSelected(-1);
		onSliceClick && onSliceClick(0);
		if (!props.clearDashboardFilter) {
			filterMyGoalsHandler({});
		}
	};
	const progressListItemClick = (item) => {
		//==== reset my goal filter ====//
		updateCheckedOption(false);
		//==============================//
		setIsClicked(item.id);
		setSelected(item.id - 1);
		filterMyGoalsHandler(item);
		onSliceClick && onSliceClick(item);
		props.setClearDashboardFilter(false);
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
						<div className='progress-card-content'>
							<div className='progress-title'>
								<Typography variant='h4' className=''>
									{item.statusName}
								</Typography>
								<Typography variant='body2'>{item.description}</Typography>
							</div>
							<div className={`pie-wrapper ${item.code}`}>
								<div className='csspie' data-value={dataValue}></div>
							</div>
						</div>
						<div className='okr-details'>
							<Typography variant='body2'>
								{t('objectivesLabel')}
								<span className='point'>{details.objectiveCount}</span>
							</Typography>
							{/* <Typography variant='body2' className=''>
								Key Result(s)<span className='point'>{details.keyResultCount}</span>
							</Typography> */}
						</div>
					</div>
				);
			})
		);
	};

	const updateCurrentRoute = (e, route) => {
		e.preventDefault();
		resetOkr();
		removeLocalStorageItem('currentUser');
		updateRoute(route);
		history.push(route);
	};

	return (
		<Fragment>
			<div className='my-progress'>
				{listOkrResult && (
					<Fragment>
						{chartData && (
							<Typography variant='h3' className='home-title'>
								{t('myProgressLabel')}
							</Typography>
						)}
						<div className='okr-progress-area'>
							<div className='donut-chart-dashboard'>
								<PieChart
									lineWidth={22}
									data={chartData}
									style={{ position: 'relative', overflow: 'visible' }}
									paddingAngle={1}
									animate
									segmentsStyle={(index) => (index === selected ? { strokeWidth: 16 } : 0)}
									segmentsShift={(index) => (index === selected ? 3 : 0)}
								>
									{chartData && (
										<g>
											<circle cx='50' cy='50' r='33%' fill='white' />
											<text x='40' y='50' style={{ fontSize: '12px', fontWeight: 700 }}>
												{listOkrResult.avgScore ? listOkrResult.avgScore : 0}%
											</text>
											<text x='33' y='60' style={{ fontSize: '6px' }}>
												{'OKRs Attained'}
											</text>
										</g>
									)}
								</PieChart>
							</div>
							<div className='okr-progress-filter'>{renderProgressPoint()}</div>
						</div>
					</Fragment>
				)}
			</div>
			<div className='dashboard-my-goals'>
				<div className='my-goal-title'>
					<Typography variant='h4' className='home-title'>
						{t('myGoals')}
					</Typography>
					{isModulePermission(1, 'MyGoal', 'View MyGoal') && (
						<Button className='go-to-link' onClick={(e) => updateCurrentRoute(e, MY_GOAL)}>
							<GoToButton />
						</Button>
					)}

					{/* 
					// Commented for - OP-1974
					 {isClicked > 0 && (
						<Button className='clear-filter-btn ' color='primary' onClick={clearFilter}>
							{t('clearFilterLabel')}
						</Button>
					)} */}
				</div>
			</div>
		</Fragment>
	);
}
