import React, { useState } from 'react';
import { Avatar, Box, Checkbox, Chip, Collapse, Slider, Tooltip, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';

import NofoundImg from '../../../images/no-found-conversation.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { EditIcon } from '../../../config/svg/CommonSvgIcon';
import GlobalSearch from '../../Common/GlobalSearch';
import { getUserName } from '../../../config/utils';

export const PeopleSearch: React.FC<any> = (props) => {
	const { t } = props;
	const [selectedPeople, setSelectedPeople] = useState<any>({});
	const [expandedKrList, setExpandedKrList] = useState(false);
	const handleExpandKeyResult = (e: any) => {
		setExpandedKrList(!expandedKrList);
	};
	const onSelectedUser = (selectedUser: any) => {
		//setLoader(true);
		//handleImpersonateCall(selectedUser[0]);
		console.log('dddd', selectedUser[0]);
		setSelectedPeople(selectedUser[0]);
	};
	const handlePeopleEdit = () =>{
		setSelectedPeople({});
	}
	console.log('sss', selectedPeople);
	return (
		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
				<Box className='import-src-people'>
					{Object.keys(selectedPeople).length > 0 ? (
						<Box className='searched-people'>
							<Box className='user-info'>
								<Box className='user-img'>
									{selectedPeople && selectedPeople?.imagePath ? (
										<Avatar
											className='avatar-default'
											alt={`${selectedPeople?.firstName} ${selectedPeople?.lastName}`}
											src={selectedPeople?.imagePath}
										/>
									) : (
										<Avatar className='avatar-default'>
											{getUserName({
												firstName: selectedPeople?.firstName,
												lastName: selectedPeople?.lastName,
												fullName: selectedPeople?.fullname,
											})}
										</Avatar>
									)}
								</Box>
								<Box className='user-info-details'>
									<Typography variant='h4'>
										{selectedPeople?.firstName} {selectedPeople?.lastName}
									</Typography>
									<Typography variant='subtitle2'>{selectedPeople?.designation}</Typography>
								</Box>
							</Box>
							<OKRButton
								handleClick={handlePeopleEdit}
								className='editIcon'
								icon={<EditIcon />}
								title={t('editLabel')}
								tooltipPlacement={'top'}
							/>
						</Box>
					) : (
						<GlobalSearch
							{...props}
							module={'profile'}
							customClass={'user-quick-search-type2'}
							placeHolderText={t('searchPeopleText')}
							customId={'import-user-src'}
							fetchCycleUsers={true}
							onSelectedUser={onSelectedUser}
						/>
					)}
				</Box>
				{Object.keys(selectedPeople).length > 0 && (
					<Box className='src-okr-head'>
						<SearchField />
						<CycleDropdownQuickLinks />
					</Box>
				)}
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
				</Box>

				{/* No Found OKR through search box*/}
				<Box className='search-no-record-global'>
					<Box className='no-record-message'>
						<Typography variant='h2' component='h2'>
							{t('peopleOkrHead')}
						</Typography>
						<Typography variant='h6' dangerouslySetInnerHTML={{ __html: t('peopleOkrDes') }}></Typography>
						<AnimatedIcon
							className=''
							width='230'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={NofoundImg}
						/>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
