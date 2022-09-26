import React, { useEffect, useState } from 'react';
import { Box, Checkbox, Chip, Collapse, Slider, Tooltip, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { NoRecord } from '../../Admin/CommonComponent/NoRecord';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { getUserDetails } from '../../../config/utils';

export const MyOkrs: React.FC<any> = (props) => {
	console.log(props.teamCycleDetails)
	const { t } = props;
	const [expandedKrList, setExpandedKrList] = useState(false);
	const handleExpandKeyResult = (e: any) => {
		setExpandedKrList(!expandedKrList);
	};
	const [isCurrentCycleImport, setIsCurrentCycleImport] = useState<string>('');
	const [isPreviousCycleImport, setIsPreviousCycleImport] = useState<any[]>([]);
	const userDetail: any = getUserDetails();
	const [filteredList, setFilteredList] = useState<any[]>([]);

	useEffect(() => {
			let myOkrImportDropdown: any = [];
			let lastTwoPreviousYear:any =[];
			let dataFound = false;
			props.teamCycleDetails?.forEach((cycleData: any) => {
				cycleData.quarterDetails?.forEach((cycleOkrData: any) => {
					if(cycleOkrData.isCurrentQuarter === true){
						lastTwoPreviousYear =  myOkrImportDropdown.slice(-2);
						dataFound = true;
						setIsCurrentCycleImport(cycleOkrData.organisationCycleId)
					}
					!dataFound && myOkrImportDropdown.push(cycleOkrData.organisationCycleId);
				})
			});
			setIsPreviousCycleImport(lastTwoPreviousYear);
			fetchMyOkrData(lastTwoPreviousYear,'',10, 0);
		
	}, []);

	useEffect(() => {
		if (props.myOkrImportDataStatus === 'success') {
			const list: any = Object.assign([], props.myOkrImportData?.results);
			setFilteredList(list);
		}
	}, [props.myOkrImportDataStatus]);

	const fetchMyOkrData = (cycleId:any[], searchText:string, pageSize:number, pageIndex:number) => {
		const payload:any = {
			employeeId: userDetail.employeeId,
			cycleId: cycleId,
			search: searchText,
			pageSize: pageSize,
			pageIndex: pageIndex
		  }
		  props.postMyOkrImport(payload);
	};
	
	return (

		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
				<Box className='src-okr-head'>
					<SearchField />
					<CycleDropdownQuickLinks />
				</Box>
			</Box>
			<Box className='drawer-input-field'>
				{/* repeat  row */}
				<Box className='department-content'>
					<Box className='department-title'>
						<Typography variant='h6'>
							<Typography component={'span'}>{'Q3, 2022'}</Typography>
						</Typography>
					</Box>
					{/* <Box className='no-record-txt'> <Typography>{t('NoRecord')}</Typography></Box> */}

					{/* repeat OKR row */}
					{filteredList.map((myOkrData: any) => (
					<Box className={`import-okr-list import-myokr-list ${expandedKrList ? 'expanded-okr' : ''}`}>
						<Box className='okr-status-info'>
							<Chip className='draft-chip' label={t('draft')} />
							<Box className='okr-nature-type-tag'>
								<Typography variant='subtitle2' className='operational'>
									Aspirational
								</Typography>
							</Box>
						</Box>
						<Box className='import-obj-row'>
							<Box className='import-obj-col'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='OKR Checkbox'
									indeterminateIcon={<UnCheckedIcon />}
									icon={<BorderCheckboxIcon />}
									// onChange={(e) => {
									// 	parentSelected(libraryOkrData, e);
									// }}
									// checked={okrKrSelectionData[libraryOkrData.importLibraryOkrId] !== undefined ? true : false}
									// indeterminate={
									// 	okrKrSelectionData &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId] &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList?.length !== 0 &&
									// 	Object.keys(okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList).length !==
									// 		libraryOkrData.importLibrarykrResponse.length
									// 		? true
									// 		: false
									// }
								/>
								<Typography variant='h4'>
									{myOkrData.objectiveName}
								</Typography>
							</Box>
							<Box className='import-obj-progress-col'>
								<Box className='import-progress '>
									<Box className='kr-progress-slider'>
										<Box className='progress-timestamp-info'>
											<Typography variant='h2'>
												0<sup>%</sup>
											</Typography>
										</Box>
										<Slider
											aria-label={t('MyGoalProgressSlider')}
											value={10}
											valueLabelDisplay='off'
											marks={false}
											disabled
										/>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='import-okr-actions'>
							<OKRButton
								className={`btn-blue-chip ${expandedKrList ? 'expand' : 'collapse'}`}
								icon={<RightArrowIcon />}
								text={`Key Results`}
								handleClick={(e) => handleExpandKeyResult(e)}
							/>
							<Box className='teams-info-chip'>
								<Tooltip title={'Unlock'} arrow>
									<Chip
										className='team-avatar-smaller'
										style={
											{
												// backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
												// color: getRandomColor(okr?.colorCode),
											}
										}
										label={'UW'}
									/>
								</Tooltip>
							</Box>
						</Box>
						<Collapse className='department-kr-collapsible-content' in={expandedKrList} timeout='auto' unmountOnExit>
							{/* repeat kr row */}
							<Box className='import-kr-list'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='KR Checkbox'
									icon={<BorderCheckboxIcon />}
									// onChange={(e) => {
									// 	childSelected(libraryKrData, libraryOkrData, e);
									// }}
									// checked={
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId] &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList[libraryKrData.importLibraryKrId] !==
									// 		undefined
									// 		? true
									// 		: false
									// }
								/>
								<Box className='import-kr-content'>
									<Box className='import-kr-row'>
										<Box className='import-kr-col'>
											<Typography>
												{'Introduce OKRs and train 100% of employees on benefits, rhythm, expecta...'}
											</Typography>
										</Box>
										<Box className='import-kr-progress-col'>
											<Box className='import-progress import-kr-progress'>
												<Box className='kr-settings-value'>
													<Typography variant='h6'>{'0'}%</Typography>
													<Typography variant='h6'>{'69'}%</Typography>
												</Box>
												<Box className='kr-progress-slider'>
													<Box className='progress-timestamp-info'>
														<Typography variant='h2'>
															0<sup>%</sup>
														</Typography>
													</Box>
													<Slider
														aria-label={t('MyGoalProgressSlider')}
														value={10}
														valueLabelDisplay='off'
														marks={false}
														disabled
													/>
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className='import-kr-actions'>
										<OKRButton
											title={t('weightHover')}
											className='btn-oval-shape'
											text={`1x`}
											buttonType={'disableButtonTooltip'}
											wrapClassName='btn-weight'
											disabled={true}
										/>
										<Box className='teams-info-chip'>
											<Tooltip title={'Unlock'} arrow>
												<Chip
													className='team-avatar-smaller'
													style={
														{
															// backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
															// color: getRandomColor(okr?.colorCode),
														}
													}
													label={'UW'}
												/>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='import-kr-list'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='KR Checkbox'
									icon={<BorderCheckboxIcon />}
									// onChange={(e) => {
									// 	childSelected(libraryKrData, libraryOkrData, e);
									// }}
									// checked={
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId] &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList[libraryKrData.importLibraryKrId] !==
									// 		undefined
									// 		? true
									// 		: false
									// }
								/>
								<Box className='import-kr-content'>
									<Box className='import-kr-row'>
										<Box className='import-kr-col'>
											<Typography>
												{'Introduce OKRs and train 100% of employees on benefits, rhythm, expecta...'}
											</Typography>
										</Box>
										<Box className='import-kr-progress-col'>
											<Box className='import-progress import-kr-progress'>
												<Box className='kr-settings-value'>
													<Tooltip arrow title={`0`}>
														<Typography variant='h6'>#{'0'}</Typography>
													</Tooltip>
													<Tooltip arrow title={`69`}>
														<Typography variant='h6'>#{'69'}</Typography>
													</Tooltip>
												</Box>
												<Box className='kr-progress-slider'>
													<Box className='progress-timestamp-info'>
														<Typography variant='h2'>
															0<sup>%</sup>
														</Typography>
													</Box>
													<Slider
														aria-label={t('MyGoalProgressSlider')}
														value={10}
														valueLabelDisplay='off'
														marks={false}
														disabled
													/>
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className='import-kr-actions'>
										<OKRButton
											title={t('weightHover')}
											className='btn-oval-shape'
											text={`1x`}
											buttonType={'disableButtonTooltip'}
											wrapClassName='btn-weight'
											disabled={true}
										/>
										<Box className='teams-info-chip'>
											<Tooltip title={'Unlock'} arrow>
												<Chip
													className='team-avatar-smaller'
													style={
														{
															// backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
															// color: getRandomColor(okr?.colorCode),
														}
													}
													label={'UW'}
												/>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Collapse>
					</Box>
					))}
				</Box>
				{/* repeat  row */}
				<Box className='department-content'>
					<Box className='department-title'>
						<Typography variant='h6'>
							<Typography component={'span'}>{'Q4, 2022'}</Typography>
						</Typography>
					</Box>
					{/* <Box className='no-record-txt'> <Typography>{t('NoRecord')}</Typography></Box> */}
					{/* repeat OKR row */}
					<Box className={`import-okr-list import-myokr-list ${expandedKrList ? 'expanded-okr' : ''}`}>
						<Box className='okr-status-info'>
							<Chip className='draft-chip' label={t('draft')} />
							<Box className='okr-nature-type-tag'>
								<Typography variant='subtitle2' className='operational'>
									Aspirational
								</Typography>
							</Box>
						</Box>
						<Box className='import-obj-row'>
							<Box className='import-obj-col'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='OKR Checkbox'
									indeterminateIcon={<UnCheckedIcon />}
									icon={<BorderCheckboxIcon />}
									// onChange={(e) => {
									// 	parentSelected(libraryOkrData, e);
									// }}
									// checked={okrKrSelectionData[libraryOkrData.importLibraryOkrId] !== undefined ? true : false}
									// indeterminate={
									// 	okrKrSelectionData &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId] &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList?.length !== 0 &&
									// 	Object.keys(okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList).length !==
									// 		libraryOkrData.importLibrarykrResponse.length
									// 		? true
									// 		: false
									// }
								/>
								<Typography variant='h4'>
									{'Establish a plan to improve accounts payble processes and spurs margin growth'}
								</Typography>
							</Box>
							<Box className='import-obj-progress-col'>
								<Box className='import-progress '>
									<Box className='kr-progress-slider'>
										<Box className='progress-timestamp-info'>
											<Typography variant='h2'>
												0<sup>%</sup>
											</Typography>
										</Box>
										<Slider
											aria-label={t('MyGoalProgressSlider')}
											value={10}
											valueLabelDisplay='off'
											marks={false}
											disabled
										/>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='import-okr-actions'>
							<OKRButton
								className={`btn-blue-chip ${expandedKrList ? 'expand' : 'collapse'}`}
								icon={<RightArrowIcon />}
								text={`Key Results`}
								handleClick={(e) => handleExpandKeyResult(e)}
							/>
							<Box className='teams-info-chip'>
								<Tooltip title={'Unlock'} arrow>
									<Chip
										className='team-avatar-smaller'
										style={
											{
												// backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
												// color: getRandomColor(okr?.colorCode),
											}
										}
										label={'UW'}
									/>
								</Tooltip>
							</Box>
						</Box>
						<Collapse className='department-kr-collapsible-content' in={expandedKrList} timeout='auto' unmountOnExit>
							{/* repeat kr row */}
							<Box className='import-kr-list'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='KR Checkbox'
									icon={<BorderCheckboxIcon />}
									// onChange={(e) => {
									// 	childSelected(libraryKrData, libraryOkrData, e);
									// }}
									// checked={
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId] &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList &&
									// 	okrKrSelectionData[libraryOkrData.importLibraryOkrId].krList[libraryKrData.importLibraryKrId] !==
									// 		undefined
									// 		? true
									// 		: false
									// }
								/>
								<Box className='import-kr-content'>
									<Box className='import-kr-row'>
										<Box className='import-kr-col'>
											<Typography>
												{'Introduce OKRs and train 100% of employees on benefits, rhythm, expecta...'}
											</Typography>
										</Box>
										<Box className='import-kr-progress-col'>
											<Box className='import-progress import-kr-progress'>
												<Box className='kr-settings-value'>
													<Typography variant='h6'>{'0'}%</Typography>
													<Typography variant='h6'>{'69'}%</Typography>
												</Box>
												<Box className='kr-progress-slider'>
													<Box className='progress-timestamp-info'>
														<Typography variant='h2'>
															0<sup>%</sup>
														</Typography>
													</Box>
													<Slider
														aria-label={t('MyGoalProgressSlider')}
														value={10}
														valueLabelDisplay='off'
														marks={false}
														disabled
													/>
												</Box>
											</Box>
										</Box>
									</Box>
									<Box className='import-kr-actions'>
										<OKRButton
											title={t('weightHover')}
											className='btn-oval-shape'
											text={`1x`}
											buttonType={'disableButtonTooltip'}
											wrapClassName='btn-weight'
											disabled={true}
										/>
										<Box className='teams-info-chip'>
											<Tooltip title={'Unlock'} arrow>
												<Chip
													className='team-avatar-smaller'
													style={
														{
															// backgroundColor: getRandomBackgroundColor(okr?.backGroundColorCode),
															// color: getRandomColor(okr?.colorCode),
														}
													}
													label={'UW'}
												/>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							</Box>
						</Collapse>
					</Box>
				</Box>
				{/* No Found OKR through search box*/}
				<NoSearchRecord />
			</Box>
		</Box>
	);
};
