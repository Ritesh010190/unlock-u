import React, { useState } from 'react';
import { Box, InputAdornment, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { AddIconSvg, SearchIcon } from '../../../config/svg/CommonSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import '../../../styles/pages/engagement/one-on-one.scss';
import { FilterBox } from './FilterBox';
import { SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { MeetingList } from './MeetingList';

export const Request1on1 = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='eng-1on1-container'>
			<Box className='request-sub-head'>
				<Box className={'request-filter-box'}>
					<FilterBox
						icon={<RequestOneOnOneIcon2 />}
						mainHead={t('pendingMeeting')}
						description={t('pendingMeetingDes')}
						bgColor={'white-color'}
						{...props}
					/>
					<FilterBox
						icon={<RequestOneOnOneIcon2 />}
						mainHead={t('launchedMeeting')}
						description={t('launchedMeetingDes')}
						bgColor={'white-color'}
						{...props}
					/>
				</Box>
				<OKRButton icon={<AddIconSvg />} className={'add-btn'} />
			</Box>
			<Box className='request-meeting'>
				<Box className='col-left'>
					<Box className='meeting-head'>
						<Typography variant='h2'>{t('meetings')}</Typography>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchPeople')}
								fullWidth
								//value={searchValue}
								//onChange={(e) => handleChange(e)}
								//onKeyDown={(e) => searchClicked(e)}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
						</Box>
					</Box>
					<MeetingList {...props} />
				</Box>
				<Box className='col-right'>
					<Box className='team-member-list'></Box>
				</Box>
			</Box>
			{/* No record box */}
			<Box className={'no-records-area'}>
				<Box className='no-record-message'>
					<Box className='create-align-link-area'>
						<Box className='no-record-head'>
							<Typography variant='h2'>{t('no1on1Yet')}</Typography>
							<Typography>{t('oneOnOneDes')}</Typography>
						</Box>
						<Box className='create-align-card create-new-obj-card'>
							<Box className='card-left'>
								<RequestOneOnOneIcon2 />
								<Box>
									<Typography variant='h2'>{t('oneOnOne')}</Typography>
									<Typography>{t('oneOnOneNoRecord')}</Typography>
								</Box>
							</Box>
							<Box className='card-right'>
								<OKRButton
									//title={t('createGoalLabel')}
									className='add-btn-white'
									id='one-on-one'
									icon={<AddIconSvg />}
								/>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
