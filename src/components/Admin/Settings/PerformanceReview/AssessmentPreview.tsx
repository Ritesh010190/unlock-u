import React, { Fragment, useState } from 'react';
import { Box, Chip, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import { useTranslation } from 'react-i18next';
import { SortingIcon, TickIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { NoRecord } from '../../CommonComponent/NoRecord';
import { Visibility } from '../../../../config/svg/ProfileSvg';
import { CloseIcon } from '../../../../config/svg/GlobalSvg';

export const AssessmentPreviewDialog: React.FC<any> = (props: any) => {
	const { handleCloseDialog, assessmentPreview } = props;
	const { t } = useTranslation();
	return (
		<Dialog
			onClose={(e) => assessmentPreview(e, false)}
			aria-labelledby='simple-dialog-title'
			open={assessmentPreview}
			className='about-main-wrapper'
		>
			<OKRButton className='close-icon' icon={<CloseIcon />} handleClick={handleCloseDialog} />
			<Box className=''>Test</Box>
		</Dialog>
	);
};
export const AssessmentPreview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [assessmentPreview, setAssessmentPreview] = useState<boolean>(false);
	const handleCloseDialog = () => {
		setAssessmentPreview(false);
	};
	return (
		<Box className='assessment-manage-form'>
			<Box className='assessment-listing assessment-template-listing'>
				<Fragment>
					<Box className='okr-list-panel-head'>
						<List component='ul' disablePadding>
							<ListItem className='assessment-col1'>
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
							<ListItem className='assessment-col2'>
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
							<ListItem className='assessment-col3'>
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
							<ListItem className='assessment-col4'>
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
						</List>
					</Box>
					<Box className='assessment-list-content'>
						<List component='ul' disablePadding>
							<ListItem className='assessment-col1'>
								<OKRButton className='apply-btn' icon={<TickIcon />} title={t('applyLabel')} />
								<Typography>Annual Performance Review</Typography>
							</ListItem>
							<ListItem className='assessment-col2'>
								<Chip label={t('publishedLevel')} />
							</ListItem>
							<ListItem className='assessment-col3'>
								<Box>
									<Typography>April 1, 2022</Typography>
									<Typography variant='body2'>Robert Fox</Typography>
								</Box>
							</ListItem>
							<ListItem className='assessment-col4'>
								<Box className=''>
									<Typography>April 1, 2022</Typography>
									<Typography variant='body2'>Robert Fox</Typography>
								</Box>
								<Box className={'assessment-actions'}>
									<OKRButton icon={<Visibility />} title={t('preview')} />
								</Box>
							</ListItem>
						</List>
					</Box>
				</Fragment>
			</Box>
			{/* <NoRecord {...props} /> */}
		</Box>
	);
};
