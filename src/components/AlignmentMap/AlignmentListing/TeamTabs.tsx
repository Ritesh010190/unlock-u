import React, { Fragment } from 'react';
import { Box, Typography } from '@material-ui/core';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AlignmentImage from '../../../images/alignment-bg.svg';
import TeamMap from '../TeamMap';
import CompactViewTeamMap from '../CompactViewTeamMap';

export const TeamTabs: React.FC<any> = (props) => {
	const { tabValue, userDetail, teamStatus, teamResult, tabFilter, t } = props;
	return (
		<Fragment>
			{teamStatus === 'success' && teamResult && teamResult.length > 0 ? (
				<>
					{tabFilter === 'relaxed' ? (
						<Box className='relaxed-tab team-relaxed-tab'>
							<TeamMap
								{...props}
								userDetail={userDetail}
								tabValue={tabValue}
								tabFilter={tabFilter}
								handleDeleteOkr={props.handleDeleteOkr}
								setOpenDrawer={props.setOpenDrawer}
								setModalProps={props.setModalProps}
								updateProgress={props.updateProgress}
								showEditLoader={props.showEditLoader}
								currentUser={props.currentUser}
							/>
						</Box>
					) : tabFilter === 'compact' ? (
						<Box className='compact-tab'>
							<CompactViewTeamMap
								{...props}
								userDetail={userDetail}
								tabValue={tabValue}
								tabFilter={tabFilter}
								handleDeleteOkr={props.handleDeleteOkr}
								setOpenDrawer={props.setOpenDrawer}
								setModalProps={props.setModalProps}
								updateProgress={props.updateProgress}
								showEditLoader={props.showEditLoader}
								currentUser={props.currentUser}
							/>
						</Box>
					) : tabFilter === 'ultracompact' ? (
						<Box className='ultraCompact-tab team-ultraCompact-tab'>
							<TeamMap
								{...props}
								userDetail={userDetail}
								tabValue={tabValue}
								tabFilter={tabFilter}
								handleDeleteOkr={props.handleDeleteOkr}
								setOpenDrawer={props.setOpenDrawer}
								setModalProps={props.setModalProps}
								updateProgress={props.updateProgress}
								showEditLoader={props.showEditLoader}
								currentUser={props.currentUser}
							/>
						</Box>
					) : (
						<></>
					)}
					<TeamMap
						{...props}
						userDetail={userDetail}
						tabValue={tabValue}
						tabFilter={tabFilter}
						handleDeleteOkr={props.handleDeleteOkr}
						setOpenDrawer={props.setOpenDrawer}
						setModalProps={props.setModalProps}
						updateProgress={props.updateProgress}
						showEditLoader={props.showEditLoader}
						currentUser={props.currentUser}
					/>
				</>
			) : teamStatus === 'pending' ? (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>{t('loading')}</Typography>
					</Box>
				</Box>
			) : teamStatus === 'success' ? (
				<Fragment>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='519'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							<Typography variant='h2'>{t('teamNoDataMsg1')}</Typography>
							<Typography>{t('teamNoDataMsg2')}</Typography>
						</Box>
					</Box>
				</Fragment>
			) : (
				<></>
			)}
		</Fragment>
	);
};
