import React, { Fragment, useState, useEffect } from 'react';
import {
	Box,
	Chip,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Typography,
	TablePagination,
	Tooltip,
} from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, EditIcon, SortingIcon, TickIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
// import { NoRecord } from '../../CommonComponent/NoRecord';
import { Visibility } from '../../../../../config/svg/ProfileSvg';

export const ManageScaleForm: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='assessment-manage-form'>
			<Box className='drawer-input-field sub-head-button'>
				<Box className='add-user-field'>
					<OKRButton className='add-btn2' id={'add-member-btn'} icon={<AddIconSvg />} color='primary' />
					<Typography variant='subtitle1'>
						<em>{t('addForm')}</em>
					</Typography>
				</Box>

				{/* <>
					{totalUser ? (
						<TablePagination
							component='div'
							className='user-list-pagination'
							count={totalUser}
							page={pageIndex > 1 ? pageIndex - 1 : 0}
							onChangePage={handleChangePage}
							onPageChange={handleChangePage}
							rowsPerPage={pageSize}
							onRowsPerPageChange={handleChangeRowsPerPage}
							SelectProps={{
								MenuProps: {
									PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
								},
							}}
						/>
					) : (
						<></>
					)}
				</> */}
			</Box>
			<Fragment>
				<Box className={'assessment-listing'}>
					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='assessment-col1'>
									<Typography
										variant='body2'
										//onClick={(e) => sortUserList(e, 'name')}
										className={'sort-title asc'}
									>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{t('formName')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='assessment-col2'>
									<Typography
										variant='body2'
										//onClick={(e) => sortUserList(e, 'isPublish')}
										className={'sort-title asc'}
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Status'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='assessment-col3'>
									<Typography
										variant='body2'
										//	onClick={(e) => sortUserList(e, 'createdOn')}
										className={'sort-title asc'}
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Created'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='assessment-col4'>
									<Typography
										variant='body2'
										//onClick={(e) => sortUserList(e, 'updatedOn')}
										className={'sort-title asc'}
									>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{'Last Updated'} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='assessment-list-content'>
							<List component='ul' disablePadding key={`review-form-list-`}>
								<ListItem className='assessment-col1'>
									<Typography>{'testn'}</Typography>
								</ListItem>
								<ListItem className='assessment-col2'>
									<Chip label={t('publishedLevel')} />
								</ListItem>
								<ListItem className='assessment-col3'>
									<Box>
										<Typography>{'date'}</Typography>
										<Typography variant='body2'>{'creatureName'}</Typography>
									</Box>
								</ListItem>
								<ListItem className='assessment-col4'>
									<Box className=''>
										<Typography>{'date'}</Typography>
										<Typography variant='body2'>{'userFullName'}</Typography>
									</Box>
									<Box className='assessment-actions'>
										<OKRButton icon={<Visibility />} title={t('preview')} />
										<OKRButton icon={<EditIcon />} title={t('editLabel')} />
									</Box>
								</ListItem>
							</List>
						</Box>
					</Fragment>
				</Box>
				{/* <NoRecord noRecordMessage={t('noExcludeMainHead')} subHead={t('noExcludeSubHead')} {...props} /> */}
			</Fragment>
		</Box>
	);
};
