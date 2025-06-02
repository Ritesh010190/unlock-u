import React, { useState, useEffect } from 'react';
import { Box, Collapse, IconButton, InputAdornment, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import { AddIconSvg, DeleteIcon, RightArrowIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { frameworkList } from '../../../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { Enums } from '../../../../../config/enums';

export const FrameworkList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();

	const [frameworkListData, setFrameworkListData] = useState<any>(null);

	// State to manage the expanded section (only one at a time)
	const [expandCategory, setExpandCategory] = useState<number[]>([1, 5]);

	useEffect(() => {
		getFrameworkList();
	}, []);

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

	const getFrameworkList = async () => {
		try {
			const response: any = await dispatch(frameworkList());
			if (response) {
				if (response && response.data && response.data.status === 200) {
					setFrameworkListData(response.data.entityList || []);
				} else {
				}
			}
		} catch (e) {
			console.error(e);
		}
	};

	return (
		<>
			{frameworkListData && frameworkListData.length > 0 ? (
				<Box className='skill-framework-list-area'>
					{frameworkListData.map((framework: any, index: number) => (
						<>
							<Box key={index} className='framework-details'>
								<Typography variant='h2'>{framework.name}</Typography>
								<Typography variant='h6'>{framework.description}</Typography>
							</Box>

							<Box
								className={`manage-framework-level-area ${
									framework[`isLevel${index}Active`] ? 'framework-level-col-' : ''
								}`}
							>
								<Typography variant='h4'>Manage levels</Typography>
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
												</Box>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</>
					))}
				</Box>
			) : (
				<NoRecord
					noRecordMessage={t('noSkillFrameworkCreatedYet')}
					subHead={t('clickPlusIconToAddFramework')}
					noDataImgWidth={'516'}
					noImg={NoDataImg}
					{...props}
				/>
			)}
		</>
	);
};
