import React, { Fragment } from 'react';
import { Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, EditIcon, FormIcon } from '../../../../config/svg/CommonSvg';
import { BottomArrowIcon, CloneIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/perfomanceReviewListing.scss';

export const PerformanceReview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='settings-page-area'>
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='admin-tabpanel-head-left'>
						<Box className='setting-header-actions'>
							<OKRButton className='settings-grey-btn' text={t('organizationOkrsLevel')} />
							<OKRButton className='settings-grey-btn' text={t('performReviewLevel')} />
							<OKRButton className='btn-link' text={t('manageRatingFormsLevel')} icon={<FormIcon />} />
						</Box>
					</Box>
					<Box className='admin-tabpanel-head-right'>
						<Box className='user-list-pagination'></Box>
						<Box className='user-search'></Box>
					</Box>
				</Box>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='perform-col1'>
							<Typography variant='body2' className='sort-title' id={'performance-review-name'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('performanceReviewName')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perform-col2'>
							<Typography variant='body2' className='sort-title' id={'status'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perform-col3'>
							<Typography variant='body2' className='sort-title' id={'duration'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('durationLevel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perform-col4'>
							<Typography variant='body2' className='sort-title' id={'assesses'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('assessesLevel')}</span> <SortingIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perform-col5'>
							<Typography variant='body2' className='sort-title' id={'published-on'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('publishedLevel')}</span> <BottomArrowIcon />
								</span>
							</Typography>
						</ListItem>
						<ListItem className='perform-col6'>
							<Typography variant='body2' className='sort-title' id={'created-on'}>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('createdLevel')}</span> <BottomArrowIcon />
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>
				<Box className='performance-listing-area'>
					<Box className='performance-listing-content'>
						<List component='ul'>
							<ListItem className='perform-col1'>
								<Box className='perform-review-name'>
									<Typography>Simple one-on-one progress review</Typography>
								</Box>
								<Box className='perform-review-actions'>
									<OKRButton icon={<CloneIcon />} title={t('clone')} />
									<OKRButton icon={<EditIcon />} title={t('editLabel')} />
									<OKRButton icon={<DeleteIcon />} title={t('delete')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col2'>
								<Box className='performance-review-status'>
									<span className='status'></span>
									<Chip label={t('publishedLevel')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col3'>
								<Typography>Jun 1, 2022 - Aug 31, 2022</Typography>
							</ListItem>
							<ListItem className='perform-col4'>
								<Typography>500</Typography>
							</ListItem>
							<ListItem className='perform-col5'>
								<Box className='published'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Kathryn Murphy</Typography>
								</Box>
							</ListItem>
							<ListItem className='perform-col6'>
								<Box className='created'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Floyd Miles</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='performance-listing-content'>
						<List component='ul'>
							<ListItem className='perform-col1'>
								<Box className='perform-review-name'>
									<Typography>Quarterly performance review</Typography>
								</Box>
								<Box className='perform-review-actions'>
									<OKRButton icon={<CloneIcon />} title={t('clone')} />
									<OKRButton icon={<EditIcon />} title={t('editLabel')} />
									<OKRButton icon={<DeleteIcon />} title={t('delete')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col2'>
								<Box className='performance-review-status'>
									<span className='status published'></span>
									<Chip label={t('publishedLevel')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col3'>
								<Typography>Apr 1, 2022 - Jun 31, 2022</Typography>
							</ListItem>
							<ListItem className='perform-col4'>
								<Typography>500</Typography>
							</ListItem>
							<ListItem className='perform-col5'>
								<Box className='published'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Ronald Richards</Typography>
								</Box>
							</ListItem>
							<ListItem className='perform-col6'>
								<Box className='created'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Jerome Bell</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='performance-listing-content'>
						<List component='ul'>
							<ListItem className='perform-col1'>
								<Box className='perform-review-name'>
									<Typography>Employee Survey Questions About Management Effectiveness</Typography>
								</Box>
								<Box className='perform-review-actions'>
									<OKRButton icon={<CloneIcon />} title={t('clone')} />
									<OKRButton icon={<EditIcon />} title={t('editLabel')} />
									<OKRButton icon={<DeleteIcon />} title={t('delete')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col2'>
								<Box className='performance-review-status'>
									<span className='status published'></span>
									<Chip label={t('publishedLevel')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col3'>
								<Typography>Apr 1, 2019 - Jun 31, 2019</Typography>
							</ListItem>
							<ListItem className='perform-col4'>
								<Typography>500</Typography>
							</ListItem>
							<ListItem className='perform-col5'>
								<Box className='published'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Theresa Webb</Typography>
								</Box>
							</ListItem>
							<ListItem className='perform-col6'>
								<Box className='created'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Albert Flores</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
					<Box className='performance-listing-content'>
						<List component='ul'>
							<ListItem className='perform-col1'>
								<Box className='perform-review-name'>
									<Typography>Separate Performance and Salary Discussions</Typography>
								</Box>
								<Box className='perform-review-actions'>
									<OKRButton icon={<CloneIcon />} title={t('clone')} />
									<OKRButton icon={<EditIcon />} title={t('editLabel')} />
									<OKRButton icon={<DeleteIcon />} title={t('delete')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col2'>
								<Box className='performance-review-status'>
									<span className='status no-status'></span>
									<Chip className='draft-chip' label={t('draftLevel')} />
								</Box>
							</ListItem>
							<ListItem className='perform-col3'>
								<Typography>Apr 1, 2020 - Jun 31, 2020</Typography>
							</ListItem>
							<ListItem className='perform-col4'>
								<Typography></Typography>
							</ListItem>
							<ListItem className='perform-col5'>
								<Box className='published'></Box>
							</ListItem>
							<ListItem className='perform-col6'>
								<Box className='created'>
									<Typography variant='h4'>April 1, 2022</Typography>
									<Typography variant='body2'>Savannah Nguyen</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
