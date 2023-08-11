import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, List, ListItem, ListItemText, Switch, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { VisibilitySettingDropdown } from './VisibilitySettingDropdown';
import { Enums } from '../../../../../config/enums';
import ReactDateRangePicker from '../../../../Common/ReactDateRangePicker';

export const AssessmentSettingVisibility: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='assessment-form-role-settings'>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='assessment-form-role-col1'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-name'}></Typography>
						</ListItem>
						<ListItem className='assessment-form-role-col2'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-self'}>
								<span className='txt-wrap'>{t('self')}</span>
							</Typography>
						</ListItem>
						<ListItem className='assessment-form-role-col3'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-manager'}>
								<span className='txt-wrap'>{t('Manager')}</span>
							</Typography>
						</ListItem>
						<ListItem className='assessment-form-role-col4'>
							<Typography variant='body2' className={'sort-title asc'} id={'assessment-form-role-360'}>
								<span className='txt-wrap' dangerouslySetInnerHTML={{ __html: t('assessee360degree') }}></span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='assessment-form-role-listing'>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>{t('selfRatingScore')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<Typography>{t('afterSelfRating')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<VisibilitySettingDropdown
									{...props}
									children={
										<>
											<ListItem component='div' className={''}>
												<ListItemText>{t('hide')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={'active'}>
												<ListItemText>{t('afterSelfRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalManagerRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalScorePublishes')}</ListItemText>
											</ListItem>
										</>
									}
								/>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<Typography>{t('hide')}</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>{t('managerRatingScore')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<VisibilitySettingDropdown
									{...props}
									children={
										<>
											<ListItem component='div' className={''}>
												<ListItemText>{t('hide')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterManagerRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalManagerRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={'active'}>
												<ListItemText>{t('afterFinalScorePublishes')}</ListItemText>
											</ListItem>
										</>
									}
								/>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<Typography>{t('afterManagerRating')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<Typography>{t('hide')}</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography dangerouslySetInnerHTML={{ __html: t('threeSixtyRatingScore') }}></Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<VisibilitySettingDropdown
									{...props}
									children={
										<>
											<ListItem component='div' className={''}>
												<ListItemText>{t('hide')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>
													<span dangerouslySetInnerHTML={{ __html: t('afterTSixty') }}></span>
												</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalManagerRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={'active'}>
												<ListItemText>{t('afterFinalScorePublishes')}</ListItemText>
											</ListItem>
										</>
									}
								/>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<VisibilitySettingDropdown
									{...props}
									children={
										<>
											<ListItem component='div' className={''}>
												<ListItemText>{t('hide')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={'active'}>
												<ListItemText>
													<span dangerouslySetInnerHTML={{ __html: t('afterTSixty') }}></span>
												</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalManagerRating')}</ListItemText>
											</ListItem>
											<ListItem component='div' className={''}>
												<ListItemText>{t('afterFinalScorePublishes')}</ListItemText>
											</ListItem>
										</>
									}
								/>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<Typography>
										<span dangerouslySetInnerHTML={{ __html: t('afterTSixty') }}></span>
									</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box className='required-field'>
									<Typography>
										{t('finalRatingScore')}
										<sup>*</sup>
									</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box className='drawer-date-field'>
									<ReactDateRangePicker
										type={'ContributorList'}
										startDateValue={null}
										selectedCycleDetails={{}}
										minimumDate={new Date()}
										maximumDate={new Date()}
										handleDateSelection={{}}
										isDateRangeTextFieldVisible={true}
										isOnlyDueDateVisible={false}
										allCycleDetails={[]}
										isCycleVisible={false}
										isEndOfMonthVisible={false}
										numberOfCalendars={Enums.ONE}
										selectionType={'single'}
										selectedDateRange={() => {}}
										setSelectedDateRange={() => {}}
										placeholderText={t('selectedDate')}
										isDatePickerDisable={false}
									/>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<Typography>{t('afterFinalManagerRating')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<Typography>{t('hide')}</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</>
	);
};
