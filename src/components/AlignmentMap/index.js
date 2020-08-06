import React, { useEffect } from 'react';
import Chart from '../Chart/Alignment/ChartContainer';
import MyNode from './Node';
import '../../styles/feedback.scss';
import '../../styles/alignment.scss';
import { ListItemText, ListItem, List, Link, Typography, Button } from '@material-ui/core';
import { AddIconWhite, DownloadIcon } from '../../config/svg/MyGoalSvg';
import { getLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd } from '../../config/utils';

const ds = {
	id: 'n1',
	name: 'Siraj Mallik',
	title: 'Objective-1',
	children: [
		{
			id: 'n3',
			name: 'Arun',
			title: 'Objective-1',
			children: [
				{ id: 'n4', name: 'Himashu', title: 'Objective-1' },
				{
					id: 'n5',
					name: 'Rajnees',
					title: 'Objective-1',
					children: [
						{ id: 'n6', name: 'Moin', title: 'Objective-1' },
						{ id: 'n7', name: 'Rajeev', title: 'Objective-1' },
					],
				},
				{ id: 'n8', name: 'Pradeep', title: 'Objective-1' },
			],
		},
		{
			id: 'n10',
			name: 'John',
			title: 'Objective-1',
			children: [{ id: 'n11', name: 'Ajey', title: 'Objective-1' }],
		},
		{
			id: 'n12',
			name: 'Anurag',
			title: 'Objective-1',
			children: [{ id: 'n13', name: 'Yue Yue', title: 'Objective-1' }],
		},
	],
};

export default function AlignmentMap(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}&year=${selectedYear}`;
		props.getAlignmentList(data);
		return () => { };
	}, []);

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
										Objectives <span>5</span>
									</Typography>
								</ListItemText>
							</ListItem>
							<ListItem>
								<ListItemText>
									<Typography>
										Key Results <span>15</span>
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

			<Chart
				isChildrenCollapsed={true}
				datasource={ds}
				chartClass='myChart'
				draggable={true}
				NodeTemplate={MyNode}
				pan={true}
				zoom={true}
			/>
		</div>
	);
}
