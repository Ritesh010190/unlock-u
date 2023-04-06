import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, Grow, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { SettingsIcon, StrategicGoalIcon } from '../../../config/svg/MyGoalSvg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { Skeleton } from '@material-ui/lab';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { DeleteIcon } from '../../../config/svg/CommonSvg';

export const SoListing: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='so-okr-card-list'>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Increase employee retention from 75% to 90%</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={40} colorCode={'#ff0000'} score={'40%'} />
							</Box>
						</Box>
						<Box className='so-okr-card-actions'>
							<PopperMenu
								popperClassName={'popper-menu manage-form-popper-menu'}
								includeKebabMenu={true}
								//anchorEl={anchorEl}
								//handleClose={handleClose}
								//menuClicked={popperMenuClicked}
								//setPopperMenuClicked={setPopperMenuClicked}
								{...props}
								children={
									<>
										<ListItem>
											<ListItemAvatar>
												<DeleteIcon />
											</ListItemAvatar>
											<ListItemText primary={t('delete')} />
										</ListItem>
									</>
								}
							/>
						</Box>
					</Box>
					<Box className='so-okr-card-mid'>
						<OKRButton className='settings-btn' icon={<SettingsIcon />} title={t('strategicObjAttributesLabel')} />
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Customer' />
							<Chip label='Internal Process' />
							<Box className='no-of-tags'>2</Box>
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Establish a Wonderful Employee Wellness Program</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={50} colorCode={'#ff0000'} score={'50%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Customer' />
							<Chip label='Internal Process' />
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Implement Continuous Performance Management</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={20} colorCode={'#ff0000'} score={'20%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Customer' />
							<Chip label='Internal Process' />
							<Box className='no-of-tags'>2</Box>
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Design Irresistible Employee Benefits Program</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={62} colorCode={'#ff0000'} score={'62%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Internal Process' />
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Make our Product Management team even better</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={58} colorCode={'#ff0000'} score={'58%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Internal Process' />
							<Chip label='Learning & Growth' />
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card so-okr-not-created'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<Skeleton animation={false} variant='circle' width={22} height={22}>
									<Avatar />
								</Skeleton>
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>
									<Skeleton variant='text' animation={false} width={200} height={22}>
										<Typography>.</Typography>
									</Skeleton>
								</Typography>
								<Typography variant='h4'>
									<Skeleton variant='text' animation={false} width={100} height={22}>
										<Typography>.</Typography>
									</Skeleton>
								</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<Skeleton animation={false} variant='circle' width={50} height={50}>
									<CircularProgress percentage={0} />
								</Skeleton>
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Skeleton animation={false} width={80} height={30}>
								<Chip />
							</Skeleton>
							<Skeleton animation={false} width={100} height={30}>
								<Chip />
							</Skeleton>
							<Skeleton animation={false} variant='circle' width={20} height={20}>
								<Chip />
							</Skeleton>
						</Box>
					</Box>
				</Box>
			</Grow>
		</Box>
	);
};
