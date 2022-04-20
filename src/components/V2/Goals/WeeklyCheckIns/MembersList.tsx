import { Avatar, Box, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';

import NotesImg from '../../../../images/no-direct-reportees.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const MembersList: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='reportees-members'>
			<Typography variant='h5'>My Team</Typography>

			<List component='ul' disablePadding className='reportees-members-list'>
				<ListItem>
					<Box className='member-info-wrap'>
						<Box className='member-img'>
							<Avatar alt={''} src={''}>
								SG
							</Avatar>
						</Box>
						<Box className='member-info'>
							<Tooltip arrow title={''}>
								<Typography variant='h4'>Samuel Olukoju</Typography>
							</Tooltip>
							<Tooltip arrow title={''}>
								<Typography variant='body2'>Human Resource Manager</Typography>
							</Tooltip>
						</Box>
					</Box>
					<Box className='member-status'>
						<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status not-yet-checked'></Typography>
						</Tooltip>
						<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-in-missed'></Typography>
						</Tooltip>
						<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-in'></Typography>
						</Tooltip>

						<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-in-missed'></Typography>
						</Tooltip>
					</Box>
				</ListItem>
				<ListItem>
					<Box className='member-info-wrap'>
						<Box className='member-img'>
							<Avatar alt={''} src={''}>
								SG
							</Avatar>
						</Box>
						<Box className='member-info'>
							<Tooltip arrow title={'SMAMUEL SAMUEL DFR SMAMUEL SAMUEL DFR'} classes={{ popper: 'tooltip-layout4' }}>
								<Typography variant='h4'>SMAMUEL SAMUEL DFR...</Typography>
							</Tooltip>
							<Tooltip
								arrow
								title={'Human Resource Manager SDER >Human Resource Manager SDER'}
								classes={{ popper: 'tooltip-layout4' }}
							>
								<Typography variant='body2'>Human Resource Manager SDER...</Typography>
							</Tooltip>
						</Box>
					</Box>
					<Box className='member-status'>
						<Tooltip arrow title={`${t('notYetCheckedInLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status not-yet-checked'></Typography>
						</Tooltip>
						<Tooltip arrow title={`${t('checkedInLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-in'></Typography>
						</Tooltip>
						<Tooltip arrow title={`${t('checkedInMissedLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-in-missed'></Typography>
						</Tooltip>
						<Tooltip arrow title={`${t('checkedInNoDataLabel')}`} classes={{ popper: 'tooltip-layout4' }}>
							<Typography className='week-status checked-no-data'></Typography>
						</Tooltip>
					</Box>
				</ListItem>
			</List>

			<Box className='no-record'>
				<Typography variant='h2'>No Direct Reportees</Typography>
				<Typography>However you can search for anyone and view their check-ins</Typography>
				<AnimatedIcon
					className='no-record-img'
					width={'300'}
					type='image/svg+xml'
					alt={'No Conversation Available'}
					imagePath={NotesImg}
				/>
			</Box>
		</Box>
	);
};
