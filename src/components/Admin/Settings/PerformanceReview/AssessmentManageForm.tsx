import React, { Fragment, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, CrossIcon, EditIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { NoRecord } from '../../CommonComponent/NoRecord';
import { Visibility } from '../../../../config/svg/ProfileSvg';

export const AssessmentManageForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='assessment-manage-form'>
			<Box className='drawer-input-field add-user-field'>
				<OKRButton className='add-btn2' id={'add-member-btn'} icon={<AddIconSvg />} color='primary' />
				<Typography variant='subtitle1'>
					<em>{t('addForm')}</em>
				</Typography>
			</Box>
			<Fragment>
				<Box className='manage-form-listing'>
					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='col-1'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-name'
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{'Template Name'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='col-2'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Status'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='col-3'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Created'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='col-4'>
									<Typography
										variant='body2'
										className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
										id='sort-email'
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Last Updated'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='col-5'></ListItem>
							</List>
						</Box>
						<Box className='manage-form-list-content'>
							<Box className='manage-form-list-row'>
								<List component='ul' disablePadding>
									<ListItem className='col-1'>
										<Typography>Annual Performance Review</Typography>
									</ListItem>
									<ListItem className='col-2'>
										<Typography>Published</Typography>
									</ListItem>
									<ListItem className='col-3'>
										<Box>
											<Typography>April 1, 2022</Typography>
											<Typography variant='h6'>Robert Fox</Typography>
										</Box>
									</ListItem>
									<ListItem className='col-4'>
										<Box className=''>
											<Typography>April 1, 2022</Typography>
											<Typography variant='h6'>Robert Fox</Typography>
										</Box>
									</ListItem>
									<ListItem className='col-5'>
										<Box className=''>
											<OKRButton icon={<Visibility />} title={t('preview')} />
											<OKRButton icon={<EditIcon />} title={t('editLabel')} />
										</Box>
									</ListItem>
								</List>
							</Box>
						</Box>
					</Fragment>
				</Box>
				{/* <NoRecord {...props} /> */}
			</Fragment>
		</Box>
	);
};
