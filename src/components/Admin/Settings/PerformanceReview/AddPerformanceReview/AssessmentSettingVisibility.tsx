import React, { Fragment, useState } from 'react';
import { Box, FormControlLabel, List, ListItem, Switch, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../styles/pages/admin/settings/addPerformReview.scss';
import { SortingIcon, TemplateIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { ErrorIcon } from '../../../../../config/svg/formElementIcons';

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
								<span className='txt-wrap'>{t('threeSixtyAssessmentForm')}</span>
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
								<Box>
									<Typography>dropdown</Typography>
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
									<Typography>{t('managerRatingScore')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<Typography>Dropdown</Typography>
								</Box>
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
									<Typography dangerouslySetInnerHTML={{ __html: t('threeSixty') }}></Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<Typography>dropdown</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col3'>
								<Box>
									<Typography>dropdown</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col4'>
								<Box>
									<Typography>{t('afterTSixty')}</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='assessment-form-role-item'>
						<List disablePadding>
							<ListItem className='assessment-form-role-col1'>
								<Box>
									<Typography>{t('finalRatingScore')}</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-form-role-col2'>
								<Box>
									<Typography>date</Typography>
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
