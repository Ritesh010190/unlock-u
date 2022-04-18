import { Avatar, Box, Link, MenuItem, Select, Typography } from '@material-ui/core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import '../../../../styles/weeklyCheckins.scss';
import GlobalSearch from '../../../Common/GlobalSearch';
import { MembersList } from './MembersList';
import { QuesAns } from './QuesAns';
import { WeekRangeSelect } from './WeekRangeSelect';

export const WeeklyCheckIns: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='weekly-check-ins-wrap'>
			<Box className='check-ins-head'>
				<Typography variant='h3'>{t('weeklyCheckInsHead')}</Typography>
				<Typography variant='h5'>{t('daysRemaining', { totalDays: 7 })}</Typography>
				{/* //add class red for 2 Days Remaining" & "Last Day to submit */}
			</Box>
			<Box className='check-ins-content'>
				<Box className='col-two-third'>
					<Box className='user-info'>
						<Avatar className='user-avatar' key={`user-avtar`} src={''}>
							SG
						</Avatar>
						<Box className='user-info-details'>
							<Box className='back-to-main'>
								<Typography variant='body2'>
									<Link className='back-to-main-link'>
										<BackArrow /> {t('back')}
									</Link>
									{t('watchingCheckins', { name: 'User Name' })}
								</Typography>
							</Box>
							<Typography variant='h4'>Natelie Smith</Typography>
							<Typography variant='body2'>Direct Sales Manager</Typography>
							<WeekRangeSelect {...props} />
						</Box>
					</Box>
					<QuesAns />
				</Box>
				<Box className='col-one-third'>
					<GlobalSearch
						{...props}
						module={'weeklycheckin'}
						fetchCycleUsers={true}
						customClass={'check-in-search'}
						placeHolderText={t('searchPeopleText')}
					/>
					<MembersList {...props} />
				</Box>
			</Box>
		</Box>
	);
};
