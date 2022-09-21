import React from 'react';
import { Box, Checkbox, Collapse, Slider, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/GlobalSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';

export const MyOkrs: React.FC<any> = (props) => {
	const { t } = props;
	return (
		<Box className='drawer-form-fields'>
			<Box className='drawer-input-field'>
				<Box className='src-okr-head'>
					<SearchField />
					<CycleDropdownQuickLinks />
				</Box>
			</Box>
			<Box className='drawer-input-field'>
				<Box className='department-content'>
					<Box className='department-title'>
						<Typography variant='h6'>
							<Typography component={'span'}>{'Q3,2022'}</Typography>
						</Typography>
					</Box>

					<Box className='department-obj-list'>
						<Box className='department-obj-name'>
							<Checkbox
								checkedIcon={<CheckedIcon />}
								aria-label='OKR Checkbox'
								indeterminateIcon={<UnCheckedIcon />}
								icon={<BorderCheckboxIcon />}
								onChange={(e) => {
									//parentSelected(libraryOkrData, e);
								}}
							/>
							<Box className='import-okr-col'>
								<Box className='import-okr-col1'>
									<Typography>{'okrName'}</Typography>
								</Box>
								<Box className='import-okr-col2'>
									<Box className='kr-progress-static'>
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
						</Box>
						<OKRButton
							className={`btn-blue-chip `}
							icon={<RightArrowIcon />}
							text={`Key Results`}
							//handleClick={(e) => handleExpandKeyResult(libraryOkrData.importLibraryOkrId)}
						/>
						<Collapse
							className='department-kr-collapsible-content'
							//in={expandedKrList.indexOf(libraryOkrData.importLibraryOkrId) !== -1}
							timeout='auto'
							unmountOnExit
						>
							<Box className='department-kr-list'>
								<Checkbox
									checkedIcon={<CheckedIcon />}
									aria-label='KR Checkbox'
									icon={<BorderCheckboxIcon />}
									onChange={(e) => {
										//childSelected(libraryKrData, libraryOkrData, e);
									}}
									checked={undefined}
								/>
								<Box className='kr-list-content'>
									<Typography>{'Kr Name'}</Typography>
								</Box>
							</Box>
						</Collapse>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
