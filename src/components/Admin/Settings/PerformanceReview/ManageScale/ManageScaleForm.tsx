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
	FormControlLabel,
	Switch,
} from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import { useTranslation } from 'react-i18next';
import {
	AddIconSvg,
	CloneIcon,
	DeleteIcon,
	EditIcon,
	ListViewIcon,
	MultipleChoiceIcon,
	SliderIcon,
	SortingIcon,
	StarTypeIcon,
	TickIcon,
} from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
// import { NoRecord } from '../../CommonComponent/NoRecord';
import { Visibility } from '../../../../../config/svg/ProfileSvg';
import { PopperMenu } from '../../../CommonComponent/PopperMenu';

export const ManageScaleForm: React.FC<any> = (props: any) => {
	const { handleTabChange, customScaleDetails, setCustomScaleDetails } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box className='manage-scale-form'>
			<Box className='drawer-input-field sub-head-button'>
				<Box className='add-user-field' onClick={(event: any) => handleTabChange(event, 1)}>
					<OKRButton className='add-btn2' id={'add-custom-scale-btn'} icon={<AddIconSvg />} color='primary' />
					<Typography variant='subtitle1'>
						<em>{t('customScale')}</em>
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
				<Box className={'manage-scale-listing'}>
					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='manage-scale-col1'>
									<Typography variant='body2' className={'sort-title asc'}>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{t('scaleName')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-scale-col2'>
									<Typography variant='body2' className={'sort-title asc'}>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{t('questionType')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-scale-col3'>
									<Typography variant='body2' className={'sort-title asc'}>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{t('categoryLevel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='manage-scale-col4'>
									<Typography variant='body2' className={'sort-title asc'}>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{t('statusLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='manage-scale-list-content'>
							<List component='ul' disablePadding key={`review-form-list-`}>
								<ListItem className='manage-scale-col1'>
									<Typography>Numbers (1-10)</Typography>
								</ListItem>
								<ListItem className='manage-scale-col2'>
									<StarTypeIcon /> {t('starRating')}
								</ListItem>
								<ListItem className='manage-scale-col3'>
									<Box>
										<Chip label={t('customLevel')} />
									</Box>
								</ListItem>
								<ListItem className='manage-scale-col4'>
									<Box className='status-switch'>
										<FormControlLabel
											control={
												<Switch
													name='Manage Scale Status'
													//checked={manageBadgesData.isActive}
													//value={manageBadgesData.isActive}
													//onChange={(e) => toggleStatusBadges(manageBadgesData, e)}
												/>
											}
											label={''}
										/>
									</Box>
									<Box className='assessment-actions'>
										<PopperMenu
											popperClassName={'popper-menu manage-form-popper-menu'}
											anchorEl={anchorEl}
											handleClose={handleClose}
											includeKebabMenu={true}
											menuClicked={popperMenuClicked}
											setPopperMenuClicked={setPopperMenuClicked}
											{...props}
											children={
												<>
													<ListItem>
														<ListItemAvatar>
															<EditIcon />
														</ListItemAvatar>
														<ListItemText primary={t('editLabel')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<ListViewIcon />
														</ListItemAvatar>
														<ListItemText primary={t('viewCourse')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<CloneIcon />
														</ListItemAvatar>
														<ListItemText primary={t('clone')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<DeleteIcon />
														</ListItemAvatar>
														<ListItemText primary={t('delete')} />
													</ListItem>
												</>
											}
										/>
									</Box>
								</ListItem>
							</List>
						</Box>
						<Box className='manage-scale-list-content'>
							<List component='ul' disablePadding key={`review-form-list-`}>
								<ListItem className='manage-scale-col1'>
									<Typography>Disagree - Agree (1-5)</Typography>
								</ListItem>
								<ListItem className='manage-scale-col2'>
									<SliderIcon /> {t('slider')}
								</ListItem>
								<ListItem className='manage-scale-col3'>
									<Box>
										<Chip label={t('defaultLable')} />
									</Box>
								</ListItem>
								<ListItem className='manage-scale-col4'>
									<Box className='status-switch'>
										<FormControlLabel control={<Switch name='Manage Scale Status' />} label={''} />
									</Box>
									<Box className='assessment-actions'>
										<PopperMenu
											popperClassName={'popper-menu manage-form-popper-menu'}
											anchorEl={anchorEl}
											handleClose={handleClose}
											includeKebabMenu={true}
											menuClicked={popperMenuClicked}
											setPopperMenuClicked={setPopperMenuClicked}
											{...props}
											children={
												<>
													<ListItem>
														<ListItemAvatar>
															<EditIcon />
														</ListItemAvatar>
														<ListItemText primary={t('editLabel')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<ListViewIcon />
														</ListItemAvatar>
														<ListItemText primary={t('viewCourse')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<CloneIcon />
														</ListItemAvatar>
														<ListItemText primary={t('clone')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<DeleteIcon />
														</ListItemAvatar>
														<ListItemText primary={t('delete')} />
													</ListItem>
												</>
											}
										/>
									</Box>
								</ListItem>
							</List>
						</Box>
						<Box className='manage-scale-list-content'>
							<List component='ul' disablePadding key={`review-form-list-`}>
								<ListItem className='manage-scale-col1'>
									<Typography>Disagree - Agree (1-5)</Typography>
								</ListItem>
								<ListItem className='manage-scale-col2'>
									<MultipleChoiceIcon /> {t('multipleChoice')}
								</ListItem>
								<ListItem className='manage-scale-col3'>
									<Box>
										<Chip label={t('defaultLable')} />
									</Box>
								</ListItem>
								<ListItem className='manage-scale-col4'>
									<Box className='status-switch'>
										<FormControlLabel control={<Switch name='Manage Scale Status' />} label={''} />
									</Box>
									<Box className='assessment-actions'>
										<PopperMenu
											popperClassName={'popper-menu manage-form-popper-menu'}
											anchorEl={anchorEl}
											handleClose={handleClose}
											includeKebabMenu={true}
											menuClicked={popperMenuClicked}
											setPopperMenuClicked={setPopperMenuClicked}
											{...props}
											children={
												<>
													<ListItem>
														<ListItemAvatar>
															<EditIcon />
														</ListItemAvatar>
														<ListItemText primary={t('editLabel')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<ListViewIcon />
														</ListItemAvatar>
														<ListItemText primary={t('viewCourse')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<CloneIcon />
														</ListItemAvatar>
														<ListItemText primary={t('clone')} />
													</ListItem>
													<ListItem>
														<ListItemAvatar>
															<DeleteIcon />
														</ListItemAvatar>
														<ListItemText primary={t('delete')} />
													</ListItem>
												</>
											}
										/>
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
