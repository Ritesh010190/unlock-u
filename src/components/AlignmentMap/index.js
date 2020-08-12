/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import Chart from '../Chart/Alignment/ChartContainer';
import MyNode from './Node';
import '../../styles/mygoal.scss';
import '../../styles/alignment.scss';
import { ListItemText, ListItem, List, Link, Typography, Button } from '@material-ui/core';
import { AddIconWhite, DownloadIcon } from '../../config/svg/MyGoalSvg';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';
import { useHistory } from 'react-router-dom';

export default function AlignmentMap(props) {
	const { alignResult, getAlignmentList, getAlignmentObjectivesList, resetAlignment } = props;
	let userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const history = useHistory();
	console.log(history);
	if (getLocalStorageItem('currentUser')) {
		userDetail = JSON.parse(getLocalStorageItem('currentUser'));
	}

	const [data, setData] = useState([]);
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		getAlignmentList(data);
		return () => {
			removeLocalStorageItem('currentUser');
			resetAlignment();
		};
	}, [history.location]);

	useEffect(() => {
		const { state } = history?.location;
		//	console.log(alignResult);
		if (alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0) {
			if (state && state.objective) {
				updateAlignmentList(
					alignResult.myGoalOkrResponses.filter((item) => item.goalObjectiveId === state.objective?.goalObjectiveId)
				);
			} else {
				updateAlignmentList(alignResult.myGoalOkrResponses);
			}
		}
	}, [alignResult]);

	const updateAlignmentList = (arr, current, child) => {
		//	console.log(arr, current, child);

		const list = arr.map((item) => {
			if (item.isAssigned && item.contributors.length > 0) {
				item.isChild = true;
				item.isParent = false;
			}
			if (!item.isAssigned && item.importedId !== 0) {
				item.isChild = false;
				item.isParent = true;
			}

			return item;
		});
		setData(list);
	};

	const getChildOrParent = async (item, type, isExpand) => {
		console.log(item, type, isExpand);
		if (!isExpand) {
			const isAligned = !item.isAssigned;
			let objId = item.goalObjectiveId;
			if (isAligned) {
				objId = item.importedId;
			}
			const param = `objId=${objId}&cycle=${cycleId}&orgId=${userDetail.organisationId}&year=${selectedYear}&isAligned=${isAligned}`;
			const response = await getAlignmentObjectivesList(param);
			if (response.data && response.data.entity) {
				const list = response.data.entity.map((ele) => {
					if (ele.isAssigned && ele.contributors.length > 0) {
						ele.isChild = true;
						ele.isParent = false;
					} else if (!ele.isAssigned && ele.importedId !== 0 && ele.employeeId === userDetail.employeeId) {
						ele.isChild = false;
						ele.isParent = true;
					}
					return ele;
				});
				if (item.isAssigned) {
					item.children = list;
				} else if (!item.isAssigned && item.importedId !== 0) {
					item.parent = list;
				}
				updateAlignmentList(data, item, list);
			}
		} else {
			item[type] = [];
			updateAlignmentList(data, item, []);
		}
	};

	console.log(data);

	return (
		<div className='alignemnt-bg'>
			<div className='global-header'>
				<div className='global-head-info'>
					<div className='global-head-title'>
						<Typography variant='h2'>Alignment Map</Typography>
						<List className=''>
							<ListItem>
								<ListItemText>
									<Typography>
										Objectives <span>{alignResult && alignResult.okrCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
							<ListItem>
								<ListItemText>
									<Typography>
										Key Results <span>{alignResult && alignResult.keyCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
						</List>
					</div>
				</div>

				<div className='global-head-action'>
					<Button className='download-btn' color='primary'>
						<DownloadIcon />
					</Button>
					<Button color='primary' className='add-btn'>
						<AddIconWhite />
					</Button>
				</div>
			</div>

			<div className='align-center'>
				<Typography variant='body1'>
					See how you aligned to your Organization’s Objectives.
					<br />2 of these Objectives are aligned with others.
				</Typography>
			</div>

			{data && data.length > 0 && (
				<Chart
					isChildrenCollapsed={true}
					datasource={data}
					chartClass='myChart'
					draggable={false}
					NodeTemplate={MyNode}
					pan={true}
					zoom={true}
					getChildOrParent={getChildOrParent}
					alignResult={alignResult}
					resetFeedback={props.resetFeedback}
				/>
			)}
		</div>
	);
}
