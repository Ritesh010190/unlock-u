import React, { useState } from 'react';
import { Box, FormLabel, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, DeleteIcon } from '../../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../../Common/OKRButton';

export const CreateSkillFramework: React.FC<any> = (props: any) => {
	const {
		frameworkName,
		setFrameworkName,
		description,
		setDescription,
		levels,
		handleLevelNameChange,
		handleAddLevel,
		handleRemoveLevel,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='drawer-content-panel skill-framework-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='skill-framework-form'>
						<Box className='drawer-input-field'>
							<Box className='skill-framework-name-field'>
								<TextField
									fullWidth
									id='frameworkName'
									className='field-col2 helperText-bottom'
									label={t('Framework Name')}
									value={frameworkName}
									onChange={(e) => setFrameworkName(e.target.value)}
									placeholder='Enter Framework name'
									name={'FrameworkName'}
									InputLabelProps={{ shrink: true }}
									InputProps={{ 'aria-label': t('Framework Name'), disableUnderline: true }}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field'>
							<Box className='skill-framework-desc-field'>
								<TextField
									fullWidth
									id={'frameworkDescription'}
									className={'helperText-bottom'}
									label={t('Description')}
									value={description}
									onChange={(e) => setDescription(e.target.value)}
									placeholder={t('Type Framework description here')}
									multiline
									minRows={2}
									InputLabelProps={{ shrink: true }}
									InputProps={{ 'aria-label': t('Framework Description'), disableUnderline: true }}
								/>
							</Box>
						</Box>
						<Box className='drawer-input-field'>
							<Box className='skill-framework-level-form'>
								<FormLabel component='legend'>Levels</FormLabel>
								<Box className='skill-framework-level-form-inner'>
									{levels.map((level: any, idx: any) => (
										<Box className='framework-level-row' key={idx}>
											<Box className='framework-level-col-1'>
												<TextField
													id={`ratingScaleItem_${idx}`}
													className='framework-level-field helperText-bottom'
													placeholder={t('Add Framework Level')}
													value={level.name}
													onChange={handleLevelNameChange(idx)}
													InputLabelProps={{ shrink: true }}
													InputProps={{
														'aria-label': t('Framework level', {}),
														disableUnderline: true,
													}}
												/>
												<TextField
													fullWidth
													id={'frameworkLevelDescription'}
													className={'helperText-bottom'}
													//value={description}
													//onChange={(e) => setDescription(e.target.value)}
													placeholder={t('Type Level description here')}
													multiline
													minRows={2}
													InputLabelProps={{ shrink: true }}
													InputProps={{ 'aria-label': t('Framework Level Description'), disableUnderline: true }}
												/>
											</Box>
											<Box className='framework-level-col-2'>
												{levels.length > 1 && (
													<OKRButton
														icon={<DeleteIcon />}
														handleClick={() => handleRemoveLevel(idx)}
														className='editIcon'
														title={t('delete')}
													/>
												)}
											</Box>
										</Box>
									))}
									<Box className='section-actions'>
										<OKRButton
											className='btn-add-key'
											icon={<AddIconSvg />}
											id={'add-level-btn'}
											handleClick={handleAddLevel}
											text='Add level'
											disabled={levels.length >= 6}
										/>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</form>
			</Box>
		</>
	);
};
