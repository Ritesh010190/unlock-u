import {
	Box,
	Checkbox,
	Chip,
	Collapse,
	FormControlLabel,
	List,
	ListItem,
	Switch,
	Tooltip,
	Typography,
} from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { getRandomBackgroundColor, getRandomColor } from '../../../config/utils';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { CycleDropdown } from '../../Common/CycleDropdown';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { SearchField } from '../../Common/SearchField';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';

export const SOObjectiveList: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='so-objective-list'>
			<Box className='drawer-form-fields'>
				<Box className='drawer-input-field'>
					<Box className='src-okr-head'>
						<SearchField
							{...props}
							// checkSelection={checkSelection}
							// clearSelection={clearSelection}
							// currentCycleSelection={currentCycleSelection}
							// performSearch={performSearch}
							// searchText={searchText}
							// setSearchText={setSearchText}
						/>
						{/* {!searchText && ( */}
						<CycleDropdown
						// allCycleDetails={allCycleDetails}
						// currentCycleId={currentCycleId}
						// currentSelectedCycleYear={currentSelectedCycleYear}
						// cycleDuration={cycleDuration}
						// handleCycleChange={handleCycleChange}
						// selectedCycleDetails={selectedCycleDetails}
						// currentCycleYear={currentCycleYear}
						// isCurrentCycle={isCurrentCycle}
						// isCycleDisable={isCycleDisable}
						// resToUseInCalendar={resToUseInCalendar}
						// editModee={editModee}
						// setEditModee={setEditModee}
						/>
						{/* )} */}
					</Box>
				</Box>
				<Box className='drawer-input-field'>
					<Box className='department-content'>
						<Box className='selected-obj-count'>
							<Typography variant='h6'>Selected 3 Key Results</Typography>
						</Box>
						<Box className='department-title'>
							<Typography variant='h6'>
								<Typography component={'span'}>{'Objectives(2)'}</Typography>
							</Typography>
						</Box>
						{/* //repeat OKR */}
						<Box className={`import-okr-list import-myokr-list `}>
							<Box className='okr-status-info'>
								<Chip className='draft-chip' label={t('draft')} />
								<Box className='okr-nature-type-tag'>
									<Typography variant='subtitle2' className='operational'>
										{'COMMITTED'}
									</Typography>
								</Box>
							</Box>
							<Box className='import-obj-row'>
								<Box className='import-obj-col'>
									<Box className='import-obj-title'>
										<Typography variant='h4'>
											{'Expand the business faster to emerge as a sustainable business leader'}
										</Typography>
									</Box>
									<Box className='import-okr-actions'>
										<OKRButton
											className={`btn-blue-chip `}
											icon={<RightArrowIcon />}
											text={`${'2'} Key Results`}
											//handleClick={(e) => handleExpandKeyResult(e, myOkrData)}
										/>
										<Box className='teams-info-chip'>
											<Tooltip title={'myOkrData.teamName'} arrow>
												<Chip
													className='team-avatar-smaller'
													style={
														{
															//backgroundColor: getRandomBackgroundColor(myOkrData?.backGroundColorCode),
															//color: getRandomColor(myOkrData?.colorCode),
														}
													}
													label={'UW'}
												/>
											</Tooltip>
										</Box>
										<Typography variant='h6' className='cycle-info'>
											Mar 31 (Q1), 2023
										</Typography>
									</Box>
								</Box>
								<Box className='import-obj-progress-col'>
									<Box className='import-progress '>
										<OkrProgressBar
											{...props}
											parentOkr={[]}
											okr={[]}
											type={'okr'}
											t={t}
											showArchiveList={false}
											updateProgress={() => {}}
											showEditLoader={false}
											currentUser={{}}
											okrMasterData={props.okrMasterData}
											isScoreLocked={true}
											enqueueSnackbar={() => {}}
											hideProgressText={true}
										/>
									</Box>
									<Box className='link-toggle'>
										<Tooltip arrow title={t('switchToLink')}>
											<FormControlLabel control={<Switch name='isOneToOneReview' />} label={''} />
										</Tooltip>
									</Box>
								</Box>
							</Box>

							<Collapse className='department-kr-collapsible-content' in={true} timeout='auto' unmountOnExit>
								{/* //repeat KR */}
								<Box className='import-kr-list'>
									<Box className='import-kr-content'>
										<Box className='import-kr-row'>
											<Box className='import-kr-col'>
												<Typography>{'$970M Annual Recurring Revenue (ARR)'}</Typography>
												<Box className='import-kr-actions'>
													<OKRButton
														title={t('weightHover')}
														className='btn-oval-shape'
														text={`${'1'}x`}
														buttonType={'disableButtonTooltip'}
														wrapClassName='btn-weight'
														disabled={true}
													/>
													<Box className='teams-info-chip'>
														<Tooltip title={'myKrData.teamName'} arrow>
															<Chip
																className='team-avatar-smaller'
																style={
																	{
																		//backgroundColor: getRandomBackgroundColor(myKrData?.backGroundColorCode),
																		//color: getRandomColor(myKrData?.colorCode),
																	}
																}
																label={'WQ'}
															/>
														</Tooltip>
													</Box>
													<Typography variant='h6' className='cycle-info'>
														Mar 31 (Q1), 2023
													</Typography>
												</Box>
											</Box>
											<Box className='import-kr-progress-col'>
												<Box className='import-progress import-kr-progress'>
													<OkrProgressBar
														{...props}
														parentOkr={[]}
														okr={[]}
														type={'kr'}
														t={t}
														updateProgress={() => {}}
														showEditLoader={false}
														currentUser={{}}
														okrMasterData={props.okrMasterData}
														teamsOkr={false}
														showArchiveList={false}
														isScoreLocked={true}
														enqueueSnackbar={() => {}}
														hideProgressText={true}
													/>
												</Box>
												<Box className='link-toggle'>
													<Tooltip arrow title={t('switchToLink')}>
														<FormControlLabel control={<Switch name='isOneToOneReview' />} label={''} />
													</Tooltip>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Collapse>
						</Box>
					</Box>

					{/* //Link So Key Result */}
					<Box className='department-content so-link-kr-group'>
						<Box className='department-title'>
							<Typography variant='h6'>
								<Typography component={'span'}>{'Key Results (2)'}</Typography>
							</Typography>
						</Box>

						<Box className={`import-okr-list import-myokr-list `}>
							{/* //repeat KR */}
							<Box className='import-kr-list'>
								<Box className='import-kr-content'>
									<Box className='import-kr-row'>
										<Box className='import-kr-col'>
											<Typography>{'$970M Annual Recurring Revenue (ARR)'}</Typography>
											<Box className='import-kr-actions'>
												<OKRButton
													title={t('weightHover')}
													className='btn-oval-shape'
													text={`${'1'}x`}
													buttonType={'disableButtonTooltip'}
													wrapClassName='btn-weight'
													disabled={true}
												/>
												<Box className='teams-info-chip'>
													<Tooltip title={'myKrData.teamName'} arrow>
														<Chip
															className='team-avatar-smaller'
															style={
																{
																	//backgroundColor: getRandomBackgroundColor(myKrData?.backGroundColorCode),
																	//color: getRandomColor(myKrData?.colorCode),
																}
															}
															label={'WQ'}
														/>
													</Tooltip>
												</Box>
												<Typography variant='h6' className='cycle-info'>
													Mar 31 (Q1), 2023
												</Typography>
											</Box>
										</Box>
										<Box className='import-kr-progress-col'>
											<Box className='import-progress import-kr-progress'>
												<OkrProgressBar
													{...props}
													parentOkr={[]}
													okr={[]}
													type={'kr'}
													t={t}
													updateProgress={() => {}}
													showEditLoader={false}
													currentUser={{}}
													okrMasterData={props.okrMasterData}
													teamsOkr={false}
													showArchiveList={false}
													isScoreLocked={true}
													enqueueSnackbar={() => {}}
													hideProgressText={true}
												/>
											</Box>
											<Box className='link-toggle'>
												<Tooltip arrow title={t('switchToLink')}>
													<FormControlLabel control={<Switch name='isOneToOneReview' />} label={''} />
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
											<Typography>{'$970M Annual Recurring Revenue (ARR)'}</Typography>
											<Box className='import-kr-actions'>
												<OKRButton
													title={t('weightHover')}
													className='btn-oval-shape'
													text={`${'1'}x`}
													buttonType={'disableButtonTooltip'}
													wrapClassName='btn-weight'
													disabled={true}
												/>
												<Box className='teams-info-chip'>
													<Tooltip title={'myKrData.teamName'} arrow>
														<Chip
															className='team-avatar-smaller'
															style={
																{
																	//backgroundColor: getRandomBackgroundColor(myKrData?.backGroundColorCode),
																	//color: getRandomColor(myKrData?.colorCode),
																}
															}
															label={'WQ'}
														/>
													</Tooltip>
												</Box>
												<Typography variant='h6' className='cycle-info'>
													Mar 31 (Q1), 2023
												</Typography>
											</Box>
										</Box>
										<Box className='import-kr-progress-col'>
											<Box className='import-progress import-kr-progress'>
												<OkrProgressBar
													{...props}
													parentOkr={[]}
													okr={[]}
													type={'kr'}
													t={t}
													updateProgress={() => {}}
													showEditLoader={false}
													currentUser={{}}
													okrMasterData={props.okrMasterData}
													teamsOkr={false}
													showArchiveList={false}
													isScoreLocked={true}
													enqueueSnackbar={() => {}}
													hideProgressText={true}
												/>
											</Box>
											<Box className='link-toggle'>
												<Tooltip arrow title={t('switchToLink')}>
													<FormControlLabel control={<Switch name='isOneToOneReview' />} label={''} />
												</Tooltip>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>

					<NoSearchRecord />
					<Box className='loading-center'>
						<Typography>{t('loading')}</Typography>
					</Box>
				</Box>
				<Box className='drawer-input-field'>
					<List className='load-more-ul' disablePadding>
						<ListItem className='load-more'>
							<OKRButton className={`load-more-btn`} text={t('loadMore')} />
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
