import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	Collapse,
	FormControlLabel,
	FormLabel,
	InputAdornment,
	Switch,
	TablePagination,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { CalendarIcon, ErrorIcon, NameIcon } from '../../../../config/svg/formElementIcons';
import { GenerateOKRColorIcon, SearchIcon, StrategicObjIcon, UpdateIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { SODropdown } from './SODropdown';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';

export const GenerateOKRs: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='generate-okr-src-head'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-form-fields-group'>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('designationText')}
									</>
								}
								placeholder={t('designationText')}
								//value={}
								name={t('designationText')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('designationText'), disableUnderline: true }}
							/>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('departmentLabel')}
									</>
								}
								placeholder={t('departmentLabel')}
								//value={}
								name={t('departmentLabel')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('departmentLabel'), disableUnderline: true }}
							/>
						</Box>
						<Box className='drawer-input-field drawer-input-field-col2'>
							<TextField
								id='firstName'
								className='field-col2 helperText-bottom'
								label={
									<>
										<NameIcon />
										{t('industryLabel')}
									</>
								}
								placeholder={t('industryLabel')}
								//value={}
								name={t('industryLabel')}
								//error={''}
								// helperText={
								// 	<>
								// 		<ErrorIcon />
								// 	</>
								// }
								onChange={(e: any) => {
									e.preventDefault();
								}}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{ 'aria-label': t('industryLabel'), disableUnderline: true }}
							/>
							<Box className='field-col2 helperText-bottom'>
								<FormLabel id='set-a-duration' component='legend'>
									<StrategicObjIcon />
									{t('strategicObjLabel')}
								</FormLabel>
								<SODropdown {...props} />
							</Box>
						</Box>
						<Box className='drawer-input-field'>
							<Box className='search-action-field'>
								<TextField
									className='src-field'
									id='src-field-okr'
									placeholder={t('Eg. Improve annual fiscal and business planning')}
									fullWidth
									//onChange={(e) => handleInputThrottled(e.target.value, currentCycleSelection)}
									//value={searchText}
									//onClick={(e) => checkSelection(e, currentCycleSelection)}
									InputProps={{
										startAdornment: (
											<InputAdornment position='start' className='src-icon'>
												<SearchIcon />
											</InputAdornment>
										),
									}}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field generate-okr-action'>
							<OKRButton className={'btn-link'} text={t('cancelBtn')} id='cancel-btn' />
							<OKRButton className='btn-primary' text={t('generateOKRs')} id='generate-btn' />
						</Box>
					</Box>
				</form>
			</Box>
			<Box className='generate-okr-list'>
				{/* section row repeat start*/}
				<Box className='generate-okr-row'>
					<Box className='generate-section-head'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								{/* <Avatar className='recommended-default'>
									<GenerateOKRColorIcon />
								</Avatar> */}
								<Avatar className='avatar-default' key={`user-icon-`} src={''}>
									SD
								</Avatar>
							</Box>
							<Box className='user-info-details'>
								<Typography variant='body2'>Outcome-driven leadership method</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='generate-section-content'>
						<Box className='gen-more-okr'>
							<OKRButton className={'btn-link-type1'} text={t('generateMoreOKRs')} icon={<UpdateIcon />} />
							<TablePagination
								component='div'
								className='user-list-pagination'
								count={20}
								page={0}
								onChangePage={() => {}}
								onPageChange={() => {}}
								rowsPerPage={0}
								rowsPerPageOptions={[]}

								//onRowsPerPageChange={handleChangeRowsPerPage}
								// SelectProps={{
								// 	MenuProps: {
								// 		PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
								// 	},
								// }}
							/>
						</Box>
						{/* row repeat start */}
						<Box className={`import-okr-list import-myokr-list`}>
							<Box className='import-obj-row'>
								<Box className='import-obj-col'>
									<Box className='obj-title-section'>
										<Box className='import-obj-title'>
											<Typography variant='h4'>{'obj title'}</Typography>
										</Box>
										<Box className='import-okr-actions'>
											<OKRButton
												className={'btn-blue-chip expand'}
												icon={<RightArrowIcon />}
												text={`${0} ${t('keyResultTab')}`}
												//handleClick={(e) => expandKeyResult(e, obj, 'expand')}
											/>
										</Box>
									</Box>
								</Box>
								<Box className='import-obj-progress-col'>
									<Box className='link-toggle'>
										<Tooltip arrow title={t('addDashboard')}>
											<FormControlLabel control={<Switch checked={Boolean(true)} />} label={''} />
										</Tooltip>
									</Box>
								</Box>
							</Box>

							<Collapse className='department-kr-collapsible-content' in={true} timeout='auto' unmountOnExit>
								<Box className='import-kr-list'>
									<Box className='import-kr-content'>
										<Box className='import-kr-row'>
											<Box className='import-kr-col'>
												<Box className='kr-title-section'>
													<Typography>{'keyDescription'}</Typography>
												</Box>
											</Box>
											<Box className='import-kr-progress-col'>
												<Box className='link-toggle'>
													<Tooltip arrow title={t('addDashboard')}>
														<FormControlLabel
															control={
																<Switch
																	checked={Boolean(true)}
																	//onChange={(event: any) => handleObjectiveKRLinkingChange(event, 'KR', obj, kr)}
																/>
															}
															label={''}
														/>
													</Tooltip>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Collapse>
						</Box>
						{/* row repeat end */}
						{/* row repeat start */}
						<Box className={`import-okr-list import-myokr-list`}>
							<Box className='import-obj-row'>
								<Box className='import-obj-col'>
									<Box className='obj-title-section'>
										<Box className='import-obj-title'>
											<Typography variant='h4'>{'obj title'}</Typography>
										</Box>
										<Box className='import-okr-actions'>
											<OKRButton
												className={'btn-blue-chip expand'}
												icon={<RightArrowIcon />}
												text={`${0} ${t('keyResultTab')}`}
												//handleClick={(e) => expandKeyResult(e, obj, 'expand')}
											/>
										</Box>
									</Box>
								</Box>
								<Box className='import-obj-progress-col'>
									<Box className='link-toggle'>
										<Tooltip arrow title={t('addDashboard')}>
											<FormControlLabel control={<Switch checked={Boolean(true)} />} label={''} />
										</Tooltip>
									</Box>
								</Box>
							</Box>

							<Collapse className='department-kr-collapsible-content' in={true} timeout='auto' unmountOnExit>
								<Box className='import-kr-list'>
									<Box className='import-kr-content'>
										<Box className='import-kr-row'>
											<Box className='import-kr-col'>
												<Box className='kr-title-section'>
													<Typography>{'keyDescription'}</Typography>
												</Box>
											</Box>
											<Box className='import-kr-progress-col'>
												<Box className='link-toggle'>
													<Tooltip arrow title={t('addDashboard')}>
														<FormControlLabel
															control={
																<Switch
																	checked={Boolean(true)}
																	//onChange={(event: any) => handleObjectiveKRLinkingChange(event, 'KR', obj, kr)}
																/>
															}
															label={''}
														/>
													</Tooltip>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Collapse>
						</Box>
						{/* row repeat end */}
					</Box>
				</Box>
				{/* section row repeat end*/}

				{/* section row repeat start*/}
				<Box className='generate-okr-row'>
					<Box className='generate-section-head'>
						<Box className='user-info v-center'>
							<Box className='user-img'>
								<Avatar className='recommended-default'>
									<GenerateOKRColorIcon />
								</Avatar>
							</Box>
							<Box className='user-info-details'>
								<Typography variant='body2'>Unlock Recommended</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='generate-section-content'>
						<Box className='gen-more-okr'>
							<OKRButton className={'btn-link-type1'} text={t('generateMoreOKRs')} icon={<UpdateIcon />} />
							<TablePagination
								component='div'
								className='user-list-pagination'
								count={20}
								page={0}
								onChangePage={() => {}}
								onPageChange={() => {}}
								rowsPerPage={0}
								rowsPerPageOptions={[]}

								//onRowsPerPageChange={handleChangeRowsPerPage}
								// SelectProps={{
								// 	MenuProps: {
								// 		PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
								// 	},
								// }}
							/>
						</Box>
						{/* row repeat start */}
						<Box className={`import-okr-list import-myokr-list`}>
							<Box className='import-obj-row'>
								<Box className='import-obj-col'>
									<Box className='obj-title-section'>
										<Box className='import-obj-title'>
											<Typography variant='h4'>{'obj title'}</Typography>
										</Box>
										<Box className='import-okr-actions'>
											<OKRButton
												className={'btn-blue-chip expand'}
												icon={<RightArrowIcon />}
												text={`${0} ${t('keyResultTab')}`}
												//handleClick={(e) => expandKeyResult(e, obj, 'expand')}
											/>
										</Box>
									</Box>
								</Box>
								<Box className='import-obj-progress-col'>
									<Box className='link-toggle'>
										<Tooltip arrow title={t('addDashboard')}>
											<FormControlLabel control={<Switch checked={Boolean(true)} />} label={''} />
										</Tooltip>
									</Box>
								</Box>
							</Box>

							<Collapse className='department-kr-collapsible-content' in={true} timeout='auto' unmountOnExit>
								<Box className='import-kr-list'>
									<Box className='import-kr-content'>
										<Box className='import-kr-row'>
											<Box className='import-kr-col'>
												<Box className='kr-title-section'>
													<Typography>{'keyDescription'}</Typography>
												</Box>
											</Box>
											<Box className='import-kr-progress-col'>
												<Box className='link-toggle'>
													<Tooltip arrow title={t('addDashboard')}>
														<FormControlLabel
															control={
																<Switch
																	checked={Boolean(true)}
																	//onChange={(event: any) => handleObjectiveKRLinkingChange(event, 'KR', obj, kr)}
																/>
															}
															label={''}
														/>
													</Tooltip>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Collapse>
						</Box>
						{/* row repeat end */}
						{/* row repeat start */}
						<Box className={`import-okr-list import-myokr-list`}>
							<Box className='import-obj-row'>
								<Box className='import-obj-col'>
									<Box className='obj-title-section'>
										<Box className='import-obj-title'>
											<Typography variant='h4'>{'obj title'}</Typography>
										</Box>
										<Box className='import-okr-actions'>
											<OKRButton
												className={'btn-blue-chip expand'}
												icon={<RightArrowIcon />}
												text={`${0} ${t('keyResultTab')}`}
												//handleClick={(e) => expandKeyResult(e, obj, 'expand')}
											/>
										</Box>
									</Box>
								</Box>
								<Box className='import-obj-progress-col'>
									<Box className='link-toggle'>
										<Tooltip arrow title={t('addDashboard')}>
											<FormControlLabel control={<Switch checked={Boolean(true)} />} label={''} />
										</Tooltip>
									</Box>
								</Box>
							</Box>

							<Collapse className='department-kr-collapsible-content' in={true} timeout='auto' unmountOnExit>
								<Box className='import-kr-list'>
									<Box className='import-kr-content'>
										<Box className='import-kr-row'>
											<Box className='import-kr-col'>
												<Box className='kr-title-section'>
													<Typography>{'keyDescription'}</Typography>
												</Box>
											</Box>
											<Box className='import-kr-progress-col'>
												<Box className='link-toggle'>
													<Tooltip arrow title={t('addDashboard')}>
														<FormControlLabel
															control={
																<Switch
																	checked={Boolean(true)}
																	//onChange={(event: any) => handleObjectiveKRLinkingChange(event, 'KR', obj, kr)}
																/>
															}
															label={''}
														/>
													</Tooltip>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Collapse>
						</Box>
						{/* row repeat end */}
					</Box>
				</Box>
				{/* section row repeat end*/}
			</Box>
		</>
	);
};
