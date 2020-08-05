import React, { Fragment } from 'react';
import { Typography, Grid, Paper, Button } from '@material-ui/core';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import DonutChart from 'react-donut-chart';
import { DownloadIcon, AddIcon, SortIcon } from '../../config/svg/MyGoalSvg';
import '../../styles/dashboard.scss';

export default function Dashboard() {
	return (
		<Fragment>
			<div className='dashboard-bg'>
				<div className='global-header'>
					<div className='global-head-info'>
						<Typography variant='h2' className='margin-bot5'>
							Hey Steve
						</Typography>
						<Typography variant='subtitle1'>
							Have a nice day at work! Quam posuere orci etiam nisi elementum laoreet vehicula massanunc.
						</Typography>
					</div>

					<div className='global-head-action'>
						<Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button>
						<Button className='add-btn' color='primary'>
							<AddIcon />
						</Button>
					</div>
				</div>

				<div className='inner-wrapper' id='custom-scroll'>
					<div className='my-progress margin-bot15'>
						<Typography variant='h4' className='margin-bot15'>
							My Progress
						</Typography>
						<Grid container spacing={3} alignItems='center'>
							<Grid item xs={3}>
								<DonutChart
									data={[]}
									colors={['#FF9401', '#60A917', '#DAE0EA', '#FF0000']}
									height={240}
									width={240}
									strokeColor={'white'}
									legend={false}
									//outerRadius= {0.10}
									selectedOffset={0.08}
									startAngle={-95}
								/>
							</Grid>
							<Grid item xs={3}>
								<div className='progress-card'>
									<div className='pie-wrapper green'>
										<div className='csspie' data-value='20'></div>
									</div>
									<div className='margin-left1'>
										<Typography variant='h4' className='margin-bot5'>
											On Track
										</Typography>
										<div className='flex'>
											<Typography variant='body2'>
												Objective(s)<span className='point'>1</span>
											</Typography>
											<Typography variant='body2' className='margin-left1'>
												Key Result(s)<span className='point'>1</span>
											</Typography>
										</div>
									</div>
								</div>
								<div className='progress-card'>
									<div className='pie-wrapper orange'>
										<div className='csspie' data-value='20'></div>
									</div>
									<div className='margin-left1'>
										<Typography variant='h4' className='margin-bot5'>
											On Track
										</Typography>
										<div className='flex'>
											<Typography variant='body2'>
												Objective(s)<span className='point'>1</span>
											</Typography>
											<Typography variant='body2' className='margin-left1'>
												Key Result(s)<span className='point'>1</span>
											</Typography>
										</div>
									</div>
								</div>
							</Grid>
							<Grid item xs={3}>
								<div className='progress-card'>
									<div className='pie-wrapper red'>
										<div className='csspie' data-value='20'></div>
									</div>
									<div className='margin-left1'>
										<Typography variant='h4' className='margin-bot5'>
											On Track
										</Typography>
										<div className='flex'>
											<Typography variant='body2'>
												Objective(s)<span className='point'>1</span>
											</Typography>
											<Typography variant='body2' className='margin-left1'>
												Key Result(s)<span className='point'>1</span>
											</Typography>
										</div>
									</div>
								</div>
								<div className='progress-card'>
									<div className='pie-wrapper grey'>
										<div className='csspie' data-value='20'></div>
									</div>
									<div className='margin-left1'>
										<Typography variant='h4' className='margin-bot5'>
											On Track
										</Typography>
										<div className='flex'>
											<Typography variant='body2'>
												Objective(s)<span className='point'>1</span>
											</Typography>
											<Typography variant='body2' className='margin-left1'>
												Key Result(s)<span className='point'>1</span>
											</Typography>
										</div>
									</div>
								</div>
							</Grid>
						</Grid>
					</div>

					<div className='my-goals'>
						<div className='flex margin-bot15'>
							<Typography variant='h4'>My Goals</Typography>
							<Button className='download-btn margin-left1' color='primary'>
								<DownloadIcon />
							</Button>
						</div>
						<div className='okr-listing-head'>
							<List component='ul'>
								<ListItem className='okr-col1'>
									<Typography>Objective(s)</Typography>
								</ListItem>
								<ListItem className='okr-col2'>
									<Typography>
										Contributor(s)
										<SortIcon />
									</Typography>
								</ListItem>
								<ListItem className='okr-col3'>
									<Typography>
										Due date
										<SortIcon />
									</Typography>
								</ListItem>
								<ListItem className='okr-col4'>
									<Typography>
										Progress
										<SortIcon />
									</Typography>
								</ListItem>
							</List>
						</div>

						<div className='my-goal-content-area'>
							<div className='okr-listing-content'>
								<List component='ul'>
									<ListItem className='okr-col1'>
										<Typography variant='body2'>Organizational</Typography>
										<Typography variant='body1'>
											WIN Team: Ensure brand promises are woven into as measurable outcomes in all proposals going o...
										</Typography>
									</ListItem>
									<ListItem className='okr-col2'>item 1</ListItem>
									<ListItem className='okr-col3'>item 1</ListItem>
									<ListItem className='okr-col4'>item 1</ListItem>
								</List>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
