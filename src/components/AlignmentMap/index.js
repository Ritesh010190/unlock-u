import React, { useEffect, useState } from 'react';
import Chart from '../Chart/Alignment/ChartContainer';
import MyNode from './Node';
import '../../styles/feedback.scss';
import '../../styles/alignment.scss';
import { ListItemText, ListItem, List, Link, Typography, Button } from '@material-ui/core';
import { AddIconWhite, DownloadIcon } from '../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';

export default function AlignmentMap(props) {
	console.log(props);
	const { alignResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [data, setData] = useState([]);
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		props.getAlignmentList(data);
	}, []);

	useEffect(() => {
		if (alignResult && alignResult.alignmentMapResponse && alignResult.alignmentMapResponse.length > 0) {
			setData(alignResult.alignmentMapResponse);
		}
	}, [alignResult]);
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
					draggable={true}
					NodeTemplate={MyNode}
					pan={true}
					zoom={true}
				/>
			)}
		</div>
	);
}
