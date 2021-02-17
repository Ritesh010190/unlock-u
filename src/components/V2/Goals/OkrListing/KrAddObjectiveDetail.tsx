import React from 'react';
import { Box, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
<<<<<<< HEAD
=======

>>>>>>> 38acde6b8718c350b4aec5187fb9ef218fcdf5a8
import { AddIconSvg } from '../../../../config/svg/CommonSvg';

export const KrAddObjectiveDetail: React.FC<any> = (props) => {
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<Typography variant='body1'>Pick an existing Objective to associate your Key Result with</Typography>
				<Box className='kr-add-objective-drawer'>
					<List component='ul' className=''>
						<ListItem className=''>
							<Box className='kr-add-objective-left'>
								<Tooltip title={'Achieve 9/10 rating on candidate exper'} arrow>
									<Typography variant='h4'>
										Achieve 9/10 rating on candidate experience sur Achieve 9/10 rating on candidate experience sur
										Achieve 9/10 rating on candidate experience sur
									</Typography>
								</Tooltip>
								<Box className='kr-short-info'>
									<OKRButton className='btn-grey-border' text={'O3 Key Results'} />
									<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
								</Box>
							</Box>
							<Box className='kr-add-objective-right'></Box>
						</ListItem>
						<ListItem className=''>
							<Box className='kr-add-objective-left'>
								<Tooltip title={'Achieve 9/10 rating on '} arrow>
									<Typography variant='h4'>Achieve 9/10 rating on candidate experience sur...</Typography>
								</Tooltip>
								<Box className='kr-short-info'>
									<OKRButton className='btn-grey-border' text={'O3 Key Results'} />
									<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
								</Box>
							</Box>
							<Box className='kr-add-objective-right'></Box>
						</ListItem>
						<ListItem className=''>
							<Box className='kr-add-objective-left'>
								<Tooltip title={'candidate exper'} arrow>
									<Typography variant='h4'>Achieve 9/10 rating on candidate experience sur...</Typography>
								</Tooltip>
								<Box className='kr-short-info'>
									<OKRButton className='btn-grey-border' text={'O3 Key Results'} />
									<Typography variant='body2'>Mar 25, Cycle: Q1, 2021</Typography>
								</Box>
							</Box>
							<Box className='kr-add-objective-right'></Box>
						</ListItem>
					</List>
					<Box className='create-new-object'>
						<OKRButton
							className='create-obj-btn'
							icon={<AddIconSvg />}
							text={'Create New Objective to associate with.'}
							title={'Align with Goal or Create new'}
						/>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
