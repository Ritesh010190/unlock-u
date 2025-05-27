import React, { useState, useEffect } from 'react';
import { Box, Collapse, IconButton, InputAdornment, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import { AddIconSvg, DeleteIcon, RightArrowIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';

export const FrameworkList: React.FC<any> = (props: any) => {
	const { framework } = props;

	const { t } = useTranslation();

	const [frameworkListData, setFrameworkListData] = useState<any>(null);

	// State to manage the expanded section (only one at a time)
	const [expandCategory, setExpandCategory] = useState<number[]>([1, 5]);

	// Toggle function for expanding/collapsing sections
	const handleLevelToggle = (index: number) => {
		setExpandCategory((prevState) =>
			prevState.includes(index) ? prevState.filter((i) => i !== index) : [...prevState, index]
		);
	};

	// const [openLevelDropdown, setOpenLevelDropdown] = useState<Boolean>(false);
	// const [openAttributeDropdown, setOpenAttributeDropdown] = useState<Boolean>(false);

	// const handleLevelDropdown = () => {
	// 	setOpenLevelDropdown((prev: Boolean) => !prev);
	// };
	// const handleAttributeDropdown = () => {
	// 	setOpenAttributeDropdown((prev: Boolean) => !prev);
	// };
	// const handleClickAway = () => {
	// 	setOpenLevelDropdown(false);
	// 	setOpenAttributeDropdown(false);
	// };

	return (
		<>
			{console.log('framework', framework)}
			<Box className='skill-framework-list-area'>
				<Box className='framework-details'>
					<Typography variant='h2'>Framework 1</Typography>
					<Typography variant='h6'>
						Lorem Ipsum is simply dummy text of the printing and typesetting industry.
					</Typography>
				</Box>
				<Box className='manage-framework-level-area'>
					<Typography variant='h4'>Manage levels</Typography>
					{/* <Box className='level-attribute-form-area'>
							<Box className='level-attributes-form'>
								<Box className='level-attribute-form-row'>
									<Box className='level-attribute-form-col'>
										<TextField
											fullWidth
											id={`levelAttributes`}
											className='level-attribute-field helperText-bottom'
											placeholder={t('Add attributes')}
											label={t('Attribute name')}
											//value={level.name}
											//onChange={handleLevelNameChange(idx)}
											InputLabelProps={{ shrink: true }}
											InputProps={{
												'aria-label': t('Add attributes', {}),
												disableUnderline: true,
											}}
										/>
									</Box>
									<Box className='level-attribute-form-col'>
										<FormLabel component='legend'>Level</FormLabel>
										<Box className={`okr-team-dropdown level-dropdown  ${openLevelDropdown ? 'active' : ''} `}>
											<OKRButton
												className={'dropdown-button'}
												//disabled={customScaleType === 'View' || customScaleType === 'Edit' ? true : false}
												icon={<BottomArrowIcon />}
												handleClick={handleLevelDropdown}
												text={'Select level'}
											/>
											{openLevelDropdown && (
												<ClickAwayListener onClickAway={handleClickAway}>
													<Box className='team-dropdown'>
														<Box className='team-dropdown-inner'>
															<Box className='dropdown-multi-list-sub-panel'>
																<List component='div' disablePadding>
																	<ListItem
																		component='div'
																		className={'active'}
																		// onClick={() => {
																		// 	handleScaleTypeChange(scaleType?.questionTypeId, scaleType?.name, scaleType);
																		// 	handleClickAway();
																		// }}
																	>
																		<ListItemText>Level 1</ListItemText>
																	</ListItem>
																</List>
															</Box>
														</Box>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
									</Box>
									<Box className='level-attribute-form-col'>
										<FormLabel component='legend'>Map to previous level attribute</FormLabel>
										<Box className={`okr-team-dropdown level-dropdown  ${openAttributeDropdown ? 'active' : ''} `}>
											<OKRButton
												className={'dropdown-button'}
												//disabled={customScaleType === 'View' || customScaleType === 'Edit' ? true : false}
												icon={<BottomArrowIcon />}
												handleClick={handleAttributeDropdown}
												text={'Select attribute'}
											/>
											{openAttributeDropdown && (
												<ClickAwayListener onClickAway={handleClickAway}>
													<Box className='team-dropdown'>
														<Box className='team-dropdown-inner'>
															<Box className='dropdown-multi-list-sub-panel'>
																<List component='div' disablePadding>
																	<ListItem
																		component='div'
																		className={'active'}
																		// onClick={() => {
																		// 	handleScaleTypeChange(scaleType?.questionTypeId, scaleType?.name, scaleType);
																		// 	handleClickAway();
																		// }}
																	>
																		<ListItemText>Attribute 1</ListItemText>
																	</ListItem>
																</List>
															</Box>
														</Box>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
									</Box>
								</Box>
								<Box className='level-attribute-action'>
									<OKRButton className='btn-primary' id={'add-attribute-btn'} text='Add Attribute' />
								</Box>
							</Box> 
					</Box>*/}
					<Box className='framework-level-listing-area'>
						<Box className='framework-level-list-card'>
							<Box className='framework-level-list-card-inner'>
								<Box className='framework-level-listing-head'>
									<Typography variant='h4'>Capability</Typography>
								</Box>
								<Box className='framework-level-listing-content'>
									<Box className='framework-level-listing-content-inner'>
										<Box className='framework-level-attribute-field'>
											<TextField
												id={`level-attribute`}
												className='level-attribute-field helperText-bottom'
												placeholder={t('Add attributes')}
												//value={level.name}
												//onChange={handleLevelNameChange(idx)}
												InputLabelProps={{ shrink: true }}
												InputProps={{
													'aria-label': t('Add attributes', {}),
													disableUnderline: true,
													endAdornment: (
														<InputAdornment position='end'>
															<IconButton
																edge='end'
																aria-label={t('Add attribute')}
																onClick={() => {
																	// handle submit logic here
																}}
															>
																<AddIconSvg />
															</IconButton>
														</InputAdornment>
													),
												}}
											/>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<Typography>Business</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'>
													<OKRButton
														icon={<DeleteIcon />}
														//handleClick={() => handleRemoveLevel(levelIndex)}
														className='editIcon'
														title={t('delete')}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<Typography>People</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'>
													<OKRButton
														icon={<DeleteIcon />}
														//handleClick={() => handleRemoveLevel(levelIndex)}
														className='editIcon'
														title={t('delete')}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<Typography>Function</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'>
													<OKRButton
														icon={<DeleteIcon />}
														//handleClick={() => handleRemoveLevel(levelIndex)}
														className='editIcon'
														title={t('delete')}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<Typography>H + AI</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'>
													<OKRButton
														icon={<DeleteIcon />}
														//handleClick={() => handleRemoveLevel(levelIndex)}
														className='editIcon'
														title={t('delete')}
													/>
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='framework-level-list-card'>
							<Box className='framework-level-list-card-inner'>
								<Box className='framework-level-listing-head'>
									<Typography variant='h4'>Category</Typography>
								</Box>
								<Box className='framework-level-listing-content framework-level-child-listing'>
									<Box className='framework-level-listing-content-inner'>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(1) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(1)}
														title={`${expandCategory.includes(1) ? t('collapse') : t('expand')}`}
													/>
													<Typography>Business</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
											<Collapse in={expandCategory.includes(1)} timeout='auto' unmountOnExit>
												<Box className='framework-level-child-attr-list'>
													<Box className='framework-level-attribute-field'>
														<TextField
															id={`level-attribute`}
															className='level-attribute-field helperText-bottom'
															placeholder={t('Add attributes')}
															//value={level.name}
															//onChange={handleLevelNameChange(idx)}
															InputLabelProps={{ shrink: true }}
															InputProps={{
																'aria-label': t('Add attributes', {}),
																disableUnderline: true,
																endAdornment: (
																	<InputAdornment position='end'>
																		<IconButton
																			edge='end'
																			aria-label={t('Add attribute')}
																			onClick={() => {
																				// handle submit logic here
																			}}
																		>
																			<AddIconSvg />
																		</IconButton>
																	</InputAdornment>
																),
															}}
														/>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Customer Focus</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Competitive Intelligence​</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Entrepreneurial Thinking​​</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
												</Box>
											</Collapse>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(2) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(2)}
														title={`${expandCategory.includes(2) ? t('collapse') : t('expand')}`}
													/>
													<Typography>People</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(3) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(3)}
														title={`${expandCategory.includes(3) ? t('collapse') : t('expand')}`}
													/>
													<Typography>Function</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(4) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(4)}
														title={`${expandCategory.includes(4) ? t('collapse') : t('expand')}`}
													/>
													<Typography>H + AI</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='framework-level-list-card'>
							<Box className='framework-level-list-card-inner'>
								<Box className='framework-level-listing-head'>
									<Typography variant='h4'>Domain</Typography>
								</Box>
								<Box className='framework-level-listing-content framework-level-child-listing'>
									<Box className='framework-level-listing-content-inner'>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(5) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(5)}
														title={`${expandCategory.includes(5) ? t('collapse') : t('expand')}`}
													/>
													<Typography>Customer Focus</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
											<Collapse in={expandCategory.includes(5)} timeout='auto' unmountOnExit>
												<Box className='framework-level-child-attr-list'>
													<Box className='framework-level-attribute-field'>
														<TextField
															id={`level-attribute`}
															className='level-attribute-field helperText-bottom'
															placeholder={t('Add attributes')}
															//value={level.name}
															//onChange={handleLevelNameChange(idx)}
															InputLabelProps={{ shrink: true }}
															InputProps={{
																'aria-label': t('Add attributes', {}),
																disableUnderline: true,
																endAdornment: (
																	<InputAdornment position='end'>
																		<IconButton
																			edge='end'
																			aria-label={t('Add attribute')}
																			onClick={() => {
																				// handle submit logic here
																			}}
																		>
																			<AddIconSvg />
																		</IconButton>
																	</InputAdornment>
																),
															}}
														/>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Market & Customer Understanding​</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Service & Quality Orientation​​</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
													<Box className='framework-level-child-attr-row'>
														<Box className='framework-level-child-attr-col-1'>
															<Typography>Relationship Management​​​</Typography>
														</Box>
														<Box className='framework-level-child-attr-col-2'>
															<OKRButton
																icon={<DeleteIcon />}
																//handleClick={() => handleRemoveLevel(levelIndex)}
																className='editIcon'
																title={t('delete')}
															/>
														</Box>
													</Box>
												</Box>
											</Collapse>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(6) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(6)}
														title={`${expandCategory.includes(6) ? t('collapse') : t('expand')}`}
													/>
													<Typography>Competitive Intelligence​</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
										</Box>
										<Box className='framework-level-attr-list'>
											<Box className='framework-level-attr-row'>
												<Box className='framework-level-attr-col-1'>
													<OKRButton
														className={`expand-collapse-btn ${expandCategory.includes(7) ? 'active' : ''}`}
														icon={<RightArrowIcon />}
														handleClick={() => handleLevelToggle(7)}
														title={`${expandCategory.includes(7) ? t('collapse') : t('expand')}`}
													/>
													<Typography>Entrepreneurial Thinking​​</Typography>
												</Box>
												<Box className='framework-level-attr-col-2'></Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
			<NoRecord
				noRecordMessage={t('noSkillFrameworkCreatedYet')}
				subHead={t('clickPlusIconToAddFramework')}
				noDataImgWidth={'516'}
				noImg={NoDataImg}
				{...props}
			/>
		</>
	);
};
