import React from 'react';
import {
	Box,
	TextField,
	Typography,
	List,
	ListItem,
	FormControlLabel,
	Switch,
	InputAdornment,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkrCard.scss';
import { OKRButton } from '../../../../../Common/OKRButton';
import { Enums } from '../../../../../../config/enums';
import { DeleteIcon, SearchIcon } from '../../../../../../config/svg/CommonSvg';
import { CalendarIcon, CrossIcon, SortingIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { SettingsIcon } from '../../../../../../config/svg/MyGoalSvg';
import { getMonthDate } from '../../../../../../config/utils';
import { ErrorIcon } from '../../../../../../config/svg/formElementIcons';

export const CreateDefaultOkrDetails = (props: any) => {
	const {
		defaultOkrFormDetails,
		handleObjectiveNameChange,
		handleKrNameChange,
		handleKrDrawerOpen,
		handleOkrDeletionClick,
		handleKRDeletionClick,
		selectedCycleDetails,
		handleDraftDefaultOkrClick,
		handleSaveAndPublishLaterDefaultOkrClick,
		handlePublishDefaultOkrClick,
		okrNameError,
		showLoader,
	} = props;
	const { t } = useTranslation();

	const getQuarterDetails = () => {
		const { symbol, year } = selectedCycleDetails || {};

		return symbol && year ? `(${symbol}, ${year})` : '';
	};
	const checkKrDIsable = () => {
		return !defaultOkrFormDetails?.name || defaultOkrFormDetails?.name?.trim() === '' ? true : false;
	};

	return (
		<>
			{defaultOkrFormDetails?.assignType === Enums.ZERO ? (
				<> Let's add an objective</>
			) : (
				<Box className='create-default-okr-card'>
					<Box className='create-default-okr-card-inner'>
						<Box className='create-default-obj'>
							<TextField
								className='add-objective'
								id='create-default-obj-field'
								multiline
								autoFocus={true}
								maxRows={2}
								placeholder={t('AddAnobjective')}
								InputProps={{ 'aria-label': 'Add Default Objective', disableUnderline: true }}
								name={'name'}
								value={defaultOkrFormDetails?.name || ''}
								onChange={handleObjectiveNameChange}
								error={okrNameError?.error}
								helperText={
									okrNameError?.error && okrNameError?.errorText ? (
										<>
											<ErrorIcon />
											{okrNameError?.errorText}
										</>
									) : (
										''
									)
								}
							/>
							{defaultOkrFormDetails?.name && defaultOkrFormDetails?.name?.trim() !== '' ? (
								<Box className='default-okr-field-actions'>
									<OKRButton
										className='delete-btn'
										id='objective-delete-btn'
										icon={<DeleteIcon />}
										text={t('delete')}
										title={t('delete')}
										handleClick={handleOkrDeletionClick}
									/>
								</Box>
							) : (
								<></>
							)}
						</Box>
						{defaultOkrFormDetails?.defaultGoalKeys && defaultOkrFormDetails?.defaultGoalKeys.length ? (
							defaultOkrFormDetails?.defaultGoalKeys.map((krItem: any, krIndex: number) => {
								return (
									<Box className='create-default-kr'>
										<Box className='create-default-kr-inner'>
											<Box className='create-default-kr-head'>
												<TextField
													className='add-kr'
													id={`create_default_kr_field_index_${krIndex}`}
													multiline
													maxRows={2}
													placeholder={t('addKeyRes')}
													InputProps={{ 'aria-label': 'Add Default Key Result', disableUnderline: true }}
													disabled={checkKrDIsable()}
													value={krItem?.name || ''}
													onChange={(event) => handleKrNameChange(event, krItem, krIndex)}
													error={krItem?.isKrNameError}
													helperText={
														krItem?.isKrNameError && krItem?.krNameErrorMsg ? (
															<>
																<ErrorIcon />
																{krItem?.krNameErrorMsg}
															</>
														) : (
															''
														)
													}
												/>
												{krItem?.name && krItem?.name?.trim() !== '' ? (
													<Box className='default-okr-field-actions'>
														<Box className='set-timeline-area'>
															<Box className='timeline-field'>
																<Box className='calendar-btn'>
																	<OKRButton
																		title={t('blankSelection')}
																		text={
																			krItem?.endDate ? `${getMonthDate(krItem?.endDate)} ${getQuarterDetails()}` : ''
																		}
																		icon={<CalendarIcon />}
																		disabled={checkKrDIsable()}
																		handleClick={(e) => {
																			handleKrDrawerOpen(e, krItem, krIndex);
																		}}
																	/>
																</Box>
															</Box>
														</Box>
														<OKRButton
															className={`settings-btn ${
																krItem?.isMetricTypeError || krItem?.isMetricCurrencyError ? 'settings-btn-error' : ''
															}`}
															id='default-obj-setting-btn'
															icon={<SettingsIcon />}
															disabled={checkKrDIsable()}
															handleClick={(e) => {
																handleKrDrawerOpen(e, krItem, krIndex);
															}}
															text={t('attributesLabel')}
															title={t('okrHoverText')}
															tooltipClassName={`tooltip-layout3 ${
																krItem?.isMetricTypeError || krItem?.isMetricCurrencyError ? 'tooltip-error-new' : ''
															}`}
														/>
														<OKRButton
															className='delete-btn'
															id='objective-delete-btn'
															icon={<DeleteIcon />}
															text={t('delete')}
															title={t('delete')}
															disabled={checkKrDIsable()}
															handleClick={(e) => handleKRDeletionClick(e, krItem, krIndex)}
														/>
													</Box>
												) : (
													<></>
												)}
											</Box>
											<Box className='create-default-kr-content'>
												<Box className='assign-role-settings'>
													<Box className='assign-role-settings-head'>
														<Typography variant='h6'>Designation(20)</Typography>
														<Box className='user-search'>
															<TextField
																className='search-text-field'
																id='user-src-field'
																placeholder={t('searchPeople')}
																fullWidth
																//value={searchValue}
																InputProps={{
																	startAdornment: (
																		<InputAdornment position='start'>
																			<SearchIcon />
																		</InputAdornment>
																	),
																}}
																//onChange={(e) => handleSearchClicked(e)}
																//onKeyDown={(e) => searchClicked(e)}
															/>

															{/* {searchTextArray && (
																<Box className='user-search-chip'>
																	<List>
																		<ListItem>
																			{searchTextArray.length > 20 ? (
																				<Tooltip title={searchTextArray} arrow>
																					<Chip
																						label={searchTextArray.substring(0, 20) + '...'}
																						onDelete={clearSearch}
																						deleteIcon={
																							<span>
																								<CrossIcon />
																							</span>
																						}
																					/>
																				</Tooltip>
																			) : (
																				<Chip
																					label={searchTextArray}
																					onDelete={clearSearch}
																					deleteIcon={
																						<span>
																							<CrossIcon />
																						</span>
																					}
																				/>
																			)}
																		</ListItem>
																	</List>
																</Box>
															)} */}
														</Box>
													</Box>
													<Box className='assign-role-settings-list'>
														<Box className='okr-list-panel-head'>
															<List component='ul' disablePadding>
																<ListItem className='assign-role-col1'>
																	<Typography variant='body2' className='sort-title asc' id={'name-sort'}>
																		<span className='sortable-label'>
																			<span className='txt-wrap'>
																				{t('nameLabel')} <SortingIcon />
																			</span>
																		</span>
																	</Typography>
																</ListItem>
																<ListItem className='assign-role-col2'>
																	<Typography variant='body2' className='sort-title desc' id={'users-count-sort'}>
																		<span className='sortable-label'>
																			<span className='txt-wrap'>
																				{t('# of Users')} <SortingIcon />
																			</span>
																		</span>
																	</Typography>
																</ListItem>
																<ListItem className='assign-role-col3'>
																	<Typography variant='body2' className='sort-title asc' id={'users-count-sort'}>
																		<span className='sortable-label'>
																			<span className='txt-wrap'>
																				{t('Weight')} <SortingIcon />
																			</span>
																		</span>
																	</Typography>
																</ListItem>
																<ListItem className='assign-role-col4'>
																	<Typography variant='body2' className='sort-title desc' id={'users-count-sort'}>
																		<span className='sortable-label'>
																			<span className='txt-wrap'>
																				{t('Start/Target')} <SortingIcon />
																			</span>
																		</span>
																	</Typography>
																</ListItem>
															</List>
														</Box>
														<Box className='assign-role-panel-content'>
															<List component='ul' disablePadding>
																<ListItem className='assign-role-col1'>
																	<Box></Box>
																</ListItem>
																<ListItem className='assign-role-col2'>
																	<Box></Box>
																</ListItem>
																<ListItem className='assign-role-col3'>
																	<Box className='weight-box'>
																		<Box className='weight-field'>
																			<OKRButton className='weight-chip' text='1x' />
																		</Box>
																		<Box className='switch-button'>
																			<FormControlLabel
																				control={<Switch id='isWeightAllow' name='isWeightAllow' />}
																				label={t('Same for all')}
																			/>
																		</Box>
																	</Box>
																</ListItem>
																<ListItem className='assign-role-col4'>
																	<Box className='kr-metrics-fileds kr-metrics-full-width'>
																		<Box className='kr-metrics-fileds-inner'>
																			<TextField
																				className='current-value helperText-bottom'
																				id='current-value'
																				placeholder={'0'}
																				fullWidth
																			/>
																			<Box className='matrics-field-seprator' component='span'>
																				{'/'}
																			</Box>
																			<TextField
																				className='target-value helperText-bottom'
																				id='target-value'
																				placeholder={'100'}
																				fullWidth
																			/>
																		</Box>
																		<Box className='switch-button'>
																			<FormControlLabel
																				control={<Switch id='isTargetAllow' name='isTargetAllow' />}
																				label={t('Same for all')}
																			/>
																		</Box>
																	</Box>
																</ListItem>
															</List>
														</Box>
														<Box className='assign-role-panel-content'>
															<List component='ul' disablePadding>
																<ListItem className='assign-role-col1'>
																	<Typography>Risk Analyst</Typography>
																</ListItem>
																<ListItem className='assign-role-col2'>
																	<Typography>15</Typography>
																</ListItem>
																<ListItem className='assign-role-col3'>
																	<Box className='weight-box'>
																		<Box className='weight-field'>
																			<OKRButton className='weight-chip' text='1x' disabled />
																		</Box>
																	</Box>
																</ListItem>
																<ListItem className='assign-role-col4'>
																	<Box className='kr-metrics-fileds kr-metrics-full-width'>
																		<Box className='kr-metrics-fileds-inner'>
																			<TextField
																				className='current-value helperText-bottom'
																				id='current-value'
																				placeholder={'0'}
																				fullWidth
																				disabled
																			/>
																			<Box className='matrics-field-seprator' component='span'>
																				{'/'}
																			</Box>
																			<TextField
																				className='target-value helperText-bottom'
																				id='target-value'
																				placeholder={'100'}
																				fullWidth
																				disabled
																			/>
																		</Box>
																	</Box>
																</ListItem>
															</List>
														</Box>
														<Box className='assign-role-panel-content'>
															<List component='ul' disablePadding>
																<ListItem className='assign-role-col1'>
																	<Typography>Security Consultant</Typography>
																</ListItem>
																<ListItem className='assign-role-col2'>
																	<Typography>15</Typography>
																</ListItem>
																<ListItem className='assign-role-col3'>
																	<Box className='weight-box'>
																		<Box className='weight-field'>
																			<OKRButton className='weight-chip' text='1x' disabled />
																		</Box>
																	</Box>
																</ListItem>
																<ListItem className='assign-role-col4'>
																	<Box className='kr-metrics-fileds kr-metrics-full-width'>
																		<Box className='kr-metrics-fileds-inner'>
																			<TextField
																				className='current-value helperText-bottom'
																				id='current-value'
																				placeholder={'0'}
																				fullWidth
																				disabled
																			/>
																			<Box className='matrics-field-seprator' component='span'>
																				{'/'}
																			</Box>
																			<TextField
																				className='target-value helperText-bottom'
																				id='target-value'
																				placeholder={'100'}
																				fullWidth
																				disabled
																			/>
																		</Box>
																	</Box>
																</ListItem>
															</List>
														</Box>
													</Box>
												</Box>
											</Box>
										</Box>
									</Box>
								);
							})
						) : (
							<></>
						)}
					</Box>
					<Box className='create-deafult-okr-actions'>
						<OKRButton
							className='btn-link'
							id='save-as-draft'
							text={t('saveAsDraft')}
							disabled={showLoader}
							handleClick={handleDraftDefaultOkrClick}
						/>
						<OKRButton
							className='btn-link'
							id='save-publish-later'
							text={t('savePublishLater')}
							disabled={showLoader}
							handleClick={handleSaveAndPublishLaterDefaultOkrClick}
						/>
						<OKRButton
							className='btn-primary'
							id='default-obj-save-btn'
							text={t('publishLabel')}
							disabled={showLoader}
							handleClick={handlePublishDefaultOkrClick}
						/>
					</Box>
				</Box>
			)}
		</>
	);
};
