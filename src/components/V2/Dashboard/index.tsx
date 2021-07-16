import React, { useState } from 'react';
import { Box, Slider, Typography } from '@material-ui/core';
import '../../../styles/dashboard.scss';
import './style.scss';
import { ProfileIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { ProgressUpArrow } from '../../../config/svg/ArrowSvg';
import { ContributorsListPopover } from '../../Common/ContributorsListPopover';
import { getUserDetails } from '../../../config/utils';

export const Dashboard: React.FC<any> = (props) => {
	const { listOkrResult } = props;
	const { progressCode, avgScore, okrCount, keyCount, atRisk, lagging, notStarted, onTrack } = listOkrResult;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);

	const contributorDetails = listOkrResult.contributorsLastSevenDaysProgress;
	const userDetail = getUserDetails();

	const getCardColor = (progress: any) => {
		let colorClass = 'grey';
		if (progress) {
			if (progress?.toLowerCase() === 'ffc200') {
				colorClass = 'yellow';
			} else if (progress?.toLowerCase() === 'ff2200') {
				colorClass = 'red';
			} else if (progress?.toLowerCase() === '60a917') {
				colorClass = 'green';
			}
		}
		return colorClass;
	};
	const handleProgressOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const ProgressCard = (cardDetails: any) => {
		const { cardName, cardData, cardClassName } = cardDetails;

		return (
			<Box className='progress-card'>
				<Box className='progress-card-top'>
					{cardData[0] && cardData[0].score ? (
						<Box className='user-progress-text'>
							<Typography className='bold-text' variant='h3'>
								{`${cardData[0].score}%`}
							</Typography>
							{cardData[0]?.isDeltaVisible &&
								(cardData[0].lastSevenDaysProgress && cardData[0].lastSevenDaysProgress > 0 ? (
									<Typography variant='body2' className='progress-started'>
										<ProgressUpArrow />
										{`${cardData[0].lastSevenDaysProgress}%`}
									</Typography>
								) : (
									<></>
								))}
						</Box>
					) : (
						<></>
					)}
					<Typography variant='h3'>{cardName}</Typography>
					{cardData[0] && cardData[0].score === 0 && (
						<Typography variant='h5'>Quickly Start to achieve your Objective(s)</Typography>
					)}
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='okrs-count'>
						<Typography variant='body2'>OKRs</Typography>
						<Typography variant='h5'>
							{cardData[0] && cardData[0].objectiveCount ? cardData[0].objectiveCount : 0}
						</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider
							className={cardClassName || ''}
							value={cardData[0] && cardData[0].score ? cardData[0].score : 0}
							aria-label=''
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</Box>
				</Box>
			</Box>
		);
	};

	return (
		<Box className='progress-cards'>
			<Box className='progress-main-card'>
				<Box className='progress-card-top'>
					<Box className='progress-card-title'>
						<Typography variant='h2'>{t('myProgressLabel')}</Typography>
						<Typography variant='h2'>{avgScore}%</Typography>
					</Box>
					<Box className='progress-bar'>
						<Slider
							className={getCardColor(progressCode)}
							aria-label=''
							value={avgScore || 0}
							valueLabelDisplay='off'
							marks={false}
							disabled
						/>
					</Box>
				</Box>
				<Box className='progress-card-bottom'>
					<Box className='user-progress-text'>
						{listOkrResult?.keyCount && listOkrResult?.keyCount > 0 ? (
							listOkrResult?.isDeltaVisible &&
							(listOkrResult?.lastSevenDaysProgress > 0 ? (
								<Typography variant='body2' className='progress-started' onClick={handleProgressOpen}>
									<ProgressUpArrow />
									{listOkrResult.lastSevenDaysProgress}% Progress in last 7 Days
								</Typography>
							) : (
								<Typography variant='body2' className='progress-not-started'>
									0% Progress in last 7 Days
								</Typography>
							))
						) : (
							<Typography variant='body2'>{`OKRs not yet created`}</Typography>
						)}
					</Box>
					<Box className='tabpanel-okr-counts'>
						<Box className='okr-counts-text'>
							<Typography variant='body2'>{`${okrCount || 0} Objective(s)`}</Typography>
							<Typography variant='body2'>{`${keyCount || 0} Key Result(s)`}</Typography>
						</Box>
						<Box className='user-count-txt'>
							<ProfileIcon />
							<Typography variant='body2'>{listOkrResult?.contributorsCount || 0}</Typography>
						</Box>
					</Box>
				</Box>
			</Box>
			<ProgressCard cardName={'On Track'} cardData={onTrack} cardClassName={'green'} />
			<ProgressCard cardName={'Lagging'} cardData={lagging} cardClassName={'yellow'} />
			<ProgressCard cardName={'At Risk'} cardData={atRisk} cardClassName={'red'} />
			<ProgressCard cardName={'Not Started'} cardData={notStarted} cardClassName={'grey'} />
			{open && (
				<ContributorsListPopover
					{...props}
					open={open}
					setOpen={setOpen}
					anchorEl={anchorEl}
					setAnchorEl={setAnchorEl}
					contributorDetails={contributorDetails}
					loginUserAvatar={false}
					poperContainer={false}
				/>
			)}
		</Box>
	);
};
