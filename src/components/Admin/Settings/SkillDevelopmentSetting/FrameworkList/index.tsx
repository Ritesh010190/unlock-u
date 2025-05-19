import React, { useState } from 'react';
import {
	Box,
	Chip,
	ClickAwayListener,
	Collapse,
	FormLabel,
	List,
	ListItem,
	ListItemText,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../../../CommonComponent/NoRecord';
import NoDataImg from '../../../../../images/my-goal-bg.svg';
import { AddIconSvg, BottomArrowIcon, RightArrowIcon, SettingIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';
import { HeaderTooltip } from '../../../../Reports/HeaderTooltip';
import { FrameworkLevelList } from './FrameworkLevelList';

export const FrameworkList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	// State to manage the expanded section (only one at a time)
	const [expandedSection, setExpandedSection] = useState<number | null>(null);

	// Toggle function for expanding/collapsing sections
	const handleLevelToggle = (index: number) => {
		setExpandedSection((prevState) => (prevState === index ? null : index)); // Collapse if already expanded, otherwise expand
	};

	const [openLevelDropdown, setOpenLevelDropdown] = useState<Boolean>(false);
	const [openAttributeDropdown, setOpenAttributeDropdown] = useState<Boolean>(false);

	const handleLevelDropdown = () => {
		setOpenLevelDropdown((prev: Boolean) => !prev);
	};
	const handleAttributeDropdown = () => {
		setOpenAttributeDropdown((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpenLevelDropdown(false);
		setOpenAttributeDropdown(false);
	};

	return (
		<>
			{/* {frameworks.length > 0 ? (
				<>
					{frameworks.map((fw: any, idx: any) => ( */}
			<Box className='skill-framework-list-area'>
				<Box className='framework-details'>
					{/* <Typography variant='h2'>{fw.name}</Typography>
								<Typography variant='h6'>{fw.description}</Typography> */}
					<Typography variant='h2'>Framework 1</Typography>
					<Typography variant='h6'>Framework 1 description</Typography>
				</Box>
				<Box className='manage-framework-level-area'>
					<Box className='level-attribute-form-area'>
						<Typography variant='h4'>Manage levels</Typography>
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
					</Box>
					<Box className='framework-level-listing-area'>
						<Box className='framework-level-listing-head'>
							<OKRButton className='expand-btn' icon={<RightArrowIcon />} handleClick={() => handleLevelToggle(1)} />
							<Typography>Level 1</Typography>
						</Box>
						<Collapse in={expandedSection === 1} timeout='auto' unmountOnExit>
							<Box className='framework-level-listing-content'>Test</Box>
						</Collapse>
						{/* <ul>
									{fw.levels.map((lvl: any, lidx: any) => (
										<li key={lidx}>{lvl.name}</li>
									))}
								</ul> */}
					</Box>
				</Box>
			</Box>
			{/* ))}
				</>
			) : (
				<NoRecord
					noRecordMessage={t('noSkillFrameworkCreatedYet')}
					subHead={t('clickPlusIconToAddFramework')}
					noDataImgWidth={'516'}
					noImg={NoDataImg}
					{...props}
				/>
			)} */}

			{/* <Box className='skill-framework-list-area'>
				<Box className='okr-list-panel-head'>
					<List component='ul'>
						<ListItem className='skill-framework-col1'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('nameLabel')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='skill-framework-col2'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('descriptionLabel')}</span>
								</span>
							</Typography>
						</ListItem>
						<ListItem className='skill-framework-col3'>
							<Typography variant='body2' className='sort-title'>
								<span className='sortable-label'>
									<span className='txt-wrap'>{t('statusLabel')}</span>
								</span>
							</Typography>
						</ListItem>
					</List>
				</Box>

				<Box className='skill-framework-listing-content'>
					<Box className='skill-framework-listing-head'>
						
						<List component='ul'>
							<ListItem className='skill-framework-col1'>
								<Typography variant='h4'>Skill Framework {'section'}</Typography>
							</ListItem>
							<ListItem className='skill-framework-col2'>
								<Typography>Description of Skill Framework {'section'}</Typography>
							</ListItem>
							<ListItem className='skill-framework-col3'>
								<Typography>Active</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='framework-level-listing-area'>
						<Box className='okr-list-panel-head'>
							<List component='ul'>
								<ListItem className='framework-level-col1'>
									<Typography variant='body2' className='sort-title'>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('Level Name')}</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='framework-level-col2'>
									<Typography variant='body2' className='sort-title'>
										<span className='sortable-label'>
											<span className='txt-wrap'>{t('Level Attributes')}</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>
						<Box className='framework-level-listing-content'>
							<List component='ul'>
								<ListItem className='feedback-category-col1'>
									<Typography>Level 1</Typography>
								</ListItem>
								<ListItem className='feedback-category-col2'>
									<Box className='feedback-category-chip'>{<Chip label={'Attribute 1'} />}</Box>
								</ListItem>
							</List>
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
			</Box> */}
		</>
	);
};
