import React, { useState, useEffect, Fragment } from 'react';
import {
	Box,
	List,
	Typography,
	Avatar,
	ListItem,
	FormControlLabel,
	Checkbox,
	TableContainer,
	Table,
	TableHead,
	TableRow,
	TableCell,
	TableBody,
	Tooltip,
	Link,
} from '@material-ui/core';
import { Perform360Icon, SortingIcon, TickIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import '../../../styles/pages/perform/my-teams-assessment.scss';
import '../../../styles/pages/perform/performanceAssessment.scss';
import { AlertInfoIcon, DirectReportReviewIcon, PerformUserMgtIcon } from '../../../config/svg/CommonSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import assessmentNodata from '../../../images/assessment-no-data.svg';
import { ThreeSixtyAssessment } from './ThreeSixtyAssessment';

export const ThreeSixtyList = (props: any) => {
	const { t } = useTranslation();

	return (
		<>
			<>
				<ThreeSixtyAssessment {...props} />
			</>
			<Box className='three-sixty-perform'>
				<Box className='assessment-no-record'>
					<Box className='no-record-message'>
						<Typography variant='h2'>{t('noMsg360degree')}</Typography>
						<img width='470' alt={t('assessmentYetToBegin1')} src={assessmentNodata} />
					</Box>
				</Box>

				<Box className='my-teams-assessment-head'>
					<Box className='my-teams-assessment-head-left'>
						<Box className='days-remaining'>
							<Typography className='due-date' variant='h6'>
								{'Due Date: Jan 3, 2023'}
							</Typography>
						</Box>
						<Box className='days-remaining alert-with-due-text'>
							<Typography className='alert-text' variant='h6'>
								<>
									<AlertInfoIcon /> {'7 days Remaining'}
								</>
							</Typography>
							<Typography className='due-date' variant='h6'>
								{'Due Date: Jan 3, 2023'}
							</Typography>
						</Box>
						<List disablePadding>
							<ListItem key={'index'}>
								<OKRButton
									//disabled={performanceRoleId === item.performanceRoleId}
									className={
										'filter-grey-btn'
										// performanceRoleId === item.performanceRoleId ? 'filter-grey-btn active' : 'filter-grey-btn'
									}
									//handleClick={(e) => handleTeamFilter(e, item)}
									text={
										<>
											{'Role Name'}
											<span className='count'> {'20'}</span>
										</>
									}
								/>
							</ListItem>
						</List>
					</Box>
				</Box>
				<TableContainer className='team-assessment-listing'>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell align='center' id={`team-assessment-cell-1`} className='user-col1 '>
									<Box className='cell-wrap'>
										<FormControlLabel
											control={
												<Checkbox
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													indeterminateIcon={<UnCheckedIcon />}
													// indeterminate={handleIndeterminate()}
													// checked={handleAllChecked()}
													// onChange={onSelectAllClick}
													inputProps={{ 'aria-label': 'select Name' }}
													//disabled={performanceCycle?.isCycleCompleted}
												/>
											}
											label=''
										/>
										<Typography variant='body2' className={'sort-title asc'} id={'sort-name'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-2`} className='user-col2'>
									<Box className='cell-wrap'>
										<Typography variant='body2' className={'sort-title asc'} id={'isNominationby'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('nominationBy')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-3-1`} className='user-col3'>
									<Box className='cell-wrap'>
										<Typography variant='body2' className={'sort-title asc'} id={'sort-name'}>
											<span className='sortable-label'>
												<span
													className='txt-wrap'
													dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}
												></span>
												<SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-4`} className='user-col4'>
									<Box className='cell-wrap'>
										<Typography variant='body2' className={'sort-title asc'} id={'sort-name'}>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('committedOKRs')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell align='center' id={`team-assessment-cell-6`} className='user-col5'></TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							<Fragment key={`permission`}>
								<TableRow className={'team-assessment-row'}>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<FormControlLabel
												control={
													<Checkbox
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														name={'list'}
														// checked={user?.isChecked === undefined ? false : user?.isChecked}
														// onChange={(e) => onUserSelect(e, index)}
														// key={index}
														// disabled={user.finalRatingId > 0 || performanceCycle?.isCycleCompleted}
													/>
												}
												label=''
											/>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar>SG</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>{'Smrita Gupta'}</Typography>
												</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar>SG</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>{'Smrita Gupta'}</Typography>
												</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell className='user-col3'>
										<Box className='cell-wrap'>
											<OKRButton className={'btn-link'} text={t('takeAssessment')} />
										</Box>
									</TableCell>
									<TableCell className='user-col4 blue-color-column'>
										<Box className='cell-wrap'>
											<Typography>{'30'}%</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<OKRButton
												className='icon-btn'
												icon={<PerformUserMgtIcon />}
												title={t('viewPerformanceSnapshot')}
												//tooltipClassName='tooltip-layout3'
												// disabled={user.finalRatingId > 0}
											/>
										</Box>
									</TableCell>
								</TableRow>
								<TableRow className={'team-assessment-row'}>
									<TableCell className='user-col1'>
										<Box className='cell-wrap'>
											<FormControlLabel
												control={
													<Checkbox
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														name={'list'}
														// checked={user?.isChecked === undefined ? false : user?.isChecked}
														// onChange={(e) => onUserSelect(e, index)}
														// key={index}
														// disabled={user.finalRatingId > 0 || performanceCycle?.isCycleCompleted}
													/>
												}
												label=''
											/>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar>PK</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>{'Pardeep Kumar'}</Typography>
												</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell className='user-col2'>
										<Box className='cell-wrap'>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar>SG</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>{'Smrita Gupta'}</Typography>
												</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell className='user-col3 sixty-column'>
										<Box className='cell-wrap'>
											<Typography>{t('doneLevel')}</Typography>
											<OKRButton className={'btn-link edit-button'} text={t('showBtn')} />
										</Box>
									</TableCell>
									<TableCell className='user-col4 blue-color-column'>
										<Box className='cell-wrap'>
											<Typography>{'30'}%</Typography>
										</Box>
									</TableCell>
									<TableCell className='user-col5'>
										<Box className='cell-wrap'>
											<OKRButton
												className='icon-btn'
												icon={<PerformUserMgtIcon />}
												title={t('viewPerformanceSnapshot')}
												//tooltipClassName='tooltip-layout3'
												// disabled={user.finalRatingId > 0}
											/>
										</Box>
									</TableCell>
								</TableRow>
							</Fragment>
						</TableBody>
					</Table>
				</TableContainer>

				<Box className='bulk-user-edit-bar bulk-user-edit-bar-type1'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{'89'} {t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton
									icon={<Perform360Icon />}
									title={
										<>
											<span dangerouslySetInnerHTML={{ __html: t('takeAssessment360degree') }}></span>
										</>
									}
									className='action-btn'
								></OKRButton>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</>
	);
};
