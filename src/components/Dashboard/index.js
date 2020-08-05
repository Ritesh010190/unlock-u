import React, { Fragment } from 'react';
import { Typography, Grid } from '@material-ui/core';
import DonutChart from 'react-donut-chart';
import '../../styles/dashboard.scss';

export default function Dashboard(props) {
	return (
		<Fragment>
			<div className='dashboard-bg'>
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
			</div>
		</Fragment>
	);
}
