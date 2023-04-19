import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	Collapse,
	FormControlLabel,
	Switch,
	TablePagination,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { GenerateOKRColorIcon, UpdateIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../Common/OKRButton';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { SelectedParameterTooltip } from './SelectedParameterTooltip';

export const GenerateOkrList: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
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
							<Typography variant='body2'>
								<Tooltip title={'Full Text'} arrow>
									<span>Outcome-driven leadership method</span>
								</Tooltip>
								<SelectedParameterTooltip {...props} />
							</Typography>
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
					{/* okr row repeat start */}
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
					{/* okr row repeat end */}
					{/* okr row repeat start */}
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
					{/* okr row repeat end */}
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
							<Typography variant='body2'>
								<span>Unlock Recommended</span>
								<SelectedParameterTooltip {...props} />
							</Typography>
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
		</>
	);
};
