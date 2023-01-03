import React from 'react';
import { Avatar, Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import NoTeamMemberImg from '../../../images/no-direct-reportees.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export const TeamLeaderBoard: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const handleClickAway = () => {
		setOpen(false);
	};
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};

	return (
		<Box className='team-leaderboard-box'>
			<Box className='team-leaderboard-head'>
				<Typography variant='h6'>Team Leaderboard</Typography>
			</Box>
			<Box className='team-list-head'>
				<Typography variant='h5'>{t('selectTeamLabel')}:</Typography>
				<Box className={`custom-dropdown custom-type-dropdown-top ${open ? 'active' : ''}`}>
					<OKRButton
						className={'dropdown-button button-placeholder'}
						text={'team name'}
						icon={<BottomArrowIcon />}
						handleClick={() => handleClick()}
					></OKRButton>
					{open && (
						<ClickAwayListener onClickAway={handleClickAway}>
							<Box className='ques-type-dropdown'>
								<List component='div' disablePadding>
									<ListItem
										component='div'
										//className={'active'}
									>
										<Typography>Team Name</Typography>
									</ListItem>
								</List>
							</Box>
						</ClickAwayListener>
					)}
				</Box>
			</Box>
			<Box className='team-member-list'>
				<Box className='team-list-head'>
					<List component='ul' disablePadding>
						<ListItem className='team-col1'></ListItem>
						<ListItem className='team-col2'>
							<Typography variant='h6'>{t('recogReceived')}</Typography>
						</ListItem>
						<ListItem className='team-col3'>
							<Typography variant='h6'>{t('recogGiven')}</Typography>
						</ListItem>
						<ListItem className='team-col4'>
							<Typography variant='h6'>{t('badgesReceived')}</Typography>
						</ListItem>{' '}
					</List>
				</Box>
				<Box className='team-list-area'>
					<Box className='team-list-row'>
						<List component='ul' disablePadding>
							<ListItem className='team-col1'>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar>PM</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>Pankaj Madhusudan</Typography>
										<Typography variant='subtitle2'>{'test@gmail.com'}</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='team-col2'>
								<Box className='recognize-badge-count'>10</Box>
							</ListItem>
							<ListItem className='team-col3'>
								<Box className='recognize-badge-count'>100</Box>
							</ListItem>
							<ListItem className='team-col4'>
								<Box className='recognize-badge-count'>50</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='team-list-row'>
						<List component='ul' disablePadding>
							<ListItem className='team-col1'>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar>RS</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>Ritesh Shrivastava</Typography>
										<Typography variant='subtitle2'>{'test@gmail.com'}</Typography>
									</Box>
								</Box>
							</ListItem>
							<ListItem className='team-col2'>
								<Box className='recognize-badge-count'>199</Box>
							</ListItem>
							<ListItem className='team-col3'>
								<Box className='recognize-badge-count'>10</Box>
							</ListItem>
							<ListItem className='team-col4'>
								<Box className='recognize-badge-count'>5</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box className='no-record'>
					<Typography variant='h2'>{t('noMemberFound')}</Typography>

					<AnimatedIcon
						className='no-record-img'
						width={'300'}
						type='image/svg+xml'
						alt={'No Conversation Available'}
						imagePath={NoTeamMemberImg}
					/>
				</Box>
			</Box>
		</Box>
	);
};
