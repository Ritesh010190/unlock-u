import { Avatar, Box, Link, MenuItem, Select, Typography } from '@material-ui/core';
import * as React from 'react';
import { Fragment, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import '../../../../styles/weeklyCheckins.scss';
import GlobalSearch from '../../../Common/GlobalSearch';
import { MembersList } from './MembersList';
import { QuesAns } from './QuesAns';
import { WeekRangeSelect } from './WeekRangeSelect';
import { getUserName } from '../../../../config/utils';

import { WeekRangeTabPanel, WeekRangeTabs } from './WeekRangeTabsScrollar';

export const WeeklyCheckIns: React.FC<any> = (props) => {
	const { userDetail } = props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = React.useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};

	const [selectedUser, setSelectedUser] = useState<any>({});

	useEffect(() => {
		setSelectedUser(userDetail);
	}, []);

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
						{/* <Avatar className='user-avatar' key={`user-avtar`} src={''}>
							SG
						</Avatar> */}
						{selectedUser && selectedUser.imagePath && selectedUser.imagePath.trim() !== '' ? (
							<Avatar className='user-avatar' key={`user-avtar`} src={selectedUser.imagePath} />
						) : selectedUser && selectedUser.firstName ? (
							<Avatar className='user-avatar' key={`user-avtar`}>{getUserName(selectedUser)}</Avatar>
						) : (
							<Avatar className='user-avatar' key={`user-avtar`}></Avatar>
						)}

						<Box className='user-info-details'>
							<Box className='back-to-main'>
								<Typography variant='body2'>
									<Link className='back-to-main-link'>
										<BackArrow /> {t('back')}
									</Link>
									{t('watchingCheckins', { name: 'User Name' })}
								</Typography>
							</Box>
							<Typography variant='h4'>{selectedUser.firstName} {selectedUser.lastName}</Typography>
							<Typography variant='body2'>{selectedUser.designation}</Typography>
							{/* <WeekRangeSelect {...props} /> */}
							<WeekRangeTabs {...props} tabSelected={tabSelected} handleTabChange={handleTabChange} />
						</Box>
					</Box>
					<WeekRangeTabPanel value={tabSelected} index={0}>
						<QuesAns />
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={1}>
						Tab 2
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={2}>
						Tab 3
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={3}>
						Tab 4
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={4}>
						Tab 5
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={5}>
						Tab 6
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={6}>
						Tab 7
					</WeekRangeTabPanel>
					<WeekRangeTabPanel value={tabSelected} index={7}>
						Tab 8
					</WeekRangeTabPanel>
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
