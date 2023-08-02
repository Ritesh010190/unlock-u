import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	ClickAwayListener,
	Collapse,
	FormControlLabel,
	FormLabel,
	Grid,
	Link,
	Popper,
	Switch,
	TextField,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import {
	MultiChoiceIcon,
	PointIcon,
	QuestionIcon,
	ReportsTooltipIcon,
	ScaleName,
	ScaleType,
} from '../../../../../config/svg/CommonSvgIcon';
import { ScaleTypeDropdown } from '../ScaleTypeDropdown';
import { OKRButton } from '../../../../Common/OKRButton';
import { AddIconSvg, DeleteIcon, WeightIcon } from '../../../../../config/svg/CommonSvg';
import { ScaleNameDropdown } from './ScaleNameDropdown';

export const QuestionList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	return (
		<>
			<Box className='assessment-question-row'>
				<Box className='question-info'>
					<Box className='col-1'>
						<TextField
							className='helperText-bottom'
							label={
								<>
									<QuestionIcon /> {t('Question 1')}
								</>
							}
							placeholder={t('questionPlaceholder')}
							//value={getUserFieldData(userDataFields.firstName)}
							name={t('questionPlaceholder')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
							// 	</>
							// }
							// onChange={(e) => {

							// }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('questionPlaceholder'), disableUnderline: true }}
						/>
					</Box>
					<Box className='col-2'>
						<Box className='helperText-bottom'>
							<FormLabel component='legend'>
								<ScaleType />
								{t('questionType')}
							</FormLabel>
							<ScaleTypeDropdown {...props} />
						</Box>
						<OKRButton icon={<DeleteIcon />} className='editIcon' />
					</Box>
				</Box>
				<Box className='scale-info'>
					<Box className='helperText-bottom'>
						<FormLabel component='legend'>
							<ScaleName />
							{t('scale')}
						</FormLabel>
						<ScaleNameDropdown />
					</Box>
					<OKRButton icon={<AddIconSvg />} className='btn-add-type1' text={t('addCustomScale')} />
				</Box>
				<Box className='rating-type-listing'>
					<Box className='rating-type-head'>
						<Box className='rating-row'>
							<Box className='col-1'></Box>
							<Box className='col-2'>
								<Box className='weightage-head'>
									<Typography variant='h5'>
										<PointIcon />
										{t('points')}
									</Typography>
									<Box
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup='true'
										onClick={handleOpen}
										//onMouseLeave={handleClose}
										component={'div'}
										className='filter-info-box'
									>
										<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
										<Popper
											className={'role-description-popup point-tooltip point-tooltip-page'}
											open={open}
											anchorEl={anchorEl}
											transition
											placement={'bottom-end'}
										>
											<ClickAwayListener onClickAway={handleClose}>
												<Box className='textarea-expand generate-okr-filter-selected'>
													<Typography variant='body1'>{t('pointsTooltip')}</Typography>
												</Box>
											</ClickAwayListener>
										</Popper>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='rating-type-content'>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>1 Star</Typography>
										{/* <Typography variant='h5'>
											<MultiChoiceIcon />
										</Typography>
										<Typography variant='h5'>Slide 1</Typography> */}
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('ratingPlaceholder')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											//inputProps={{ maxLength: ratingScaleNameMaxLength }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('ratingPlaceholder'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={1}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										//inputProps={{ maxLength: ratingScaleNameMaxLength }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>2 Star</Typography>
										{/* <Typography variant='h5'>
											<MultiChoiceIcon />
										</Typography>
										<Typography variant='h5'>Slide 2</Typography> */}
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('Enter star rating scale')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('Enter slide rating scale'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={2}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='question-action'>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isQuestionMandatory'
										name='isQuestionMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is question mandatory')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='addCommentBox'
										name='addCommentBox'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Add comment box')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isCommentMandatory'
										name='isCommentMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is comment mandatory?')}</Grid>
						</Grid>
					</Box>
				</Box>
			</Box>
			<Box className='assessment-question-row'>
				<Box className='question-info'>
					<Box className='col-1'>
						<TextField
							className='helperText-bottom'
							label={
								<>
									<QuestionIcon /> {t('Question 2')}
								</>
							}
							placeholder={t('questionPlaceholder')}
							//value={getUserFieldData(userDataFields.firstName)}
							name={t('questionPlaceholder')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
							// 	</>
							// }
							// onChange={(e) => {

							// }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('questionPlaceholder'), disableUnderline: true }}
						/>
					</Box>
					<Box className='col-2'>
						<Box className='helperText-bottom'>
							<FormLabel component='legend'>
								<ScaleType />
								{t('questionType')}
							</FormLabel>
							<ScaleTypeDropdown {...props} />
						</Box>
						<OKRButton icon={<DeleteIcon />} className='editIcon' />
					</Box>
				</Box>
				<Box className='scale-info'>
					<Box className='helperText-bottom'>
						<FormLabel component='legend'>
							<ScaleName />
							{t('scale')}
						</FormLabel>
						<ScaleNameDropdown />
					</Box>
					<OKRButton icon={<AddIconSvg />} className='btn-add-type1' text={t('addCustomScale')} />
				</Box>
				<Box className='rating-type-listing'>
					<Box className='rating-type-head'>
						<Box className='rating-row'>
							<Box className='col-1'></Box>
							<Box className='col-2'>
								<Box className='weightage-head'>
									<Typography variant='h5'>
										<PointIcon />
										{t('points')}
									</Typography>
									<Box
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup='true'
										onClick={handleOpen}
										//onMouseLeave={handleClose}
										component={'div'}
										className='filter-info-box'
									>
										<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
										<Popper
											className={'role-description-popup point-tooltip point-tooltip-page'}
											open={open}
											anchorEl={anchorEl}
											transition
											placement={'bottom-end'}
										>
											<ClickAwayListener onClickAway={handleClose}>
												<Box className='textarea-expand generate-okr-filter-selected'>
													<Typography variant='body1'>{t('pointsTooltip')}</Typography>
												</Box>
											</ClickAwayListener>
										</Popper>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='rating-type-content'>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>
											1 <MultiChoiceIcon />
										</Typography>
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('ratingPlaceholder')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											//inputProps={{ maxLength: ratingScaleNameMaxLength }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('ratingPlaceholder'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={1}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										//inputProps={{ maxLength: ratingScaleNameMaxLength }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>
											2 <MultiChoiceIcon />
										</Typography>
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('Enter star rating scale')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('Enter slide rating scale'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={2}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='question-action'>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isQuestionMandatory'
										name='isQuestionMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is question mandatory')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='addCommentBox'
										name='addCommentBox'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Add comment box')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isCommentMandatory'
										name='isCommentMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is comment mandatory?')}</Grid>
						</Grid>
					</Box>
				</Box>
			</Box>
			<Box className='assessment-question-row'>
				<Box className='question-info'>
					<Box className='col-1'>
						<TextField
							className='helperText-bottom'
							label={
								<>
									<QuestionIcon /> {t('Question 3')}
								</>
							}
							placeholder={t('questionPlaceholder')}
							//value={getUserFieldData(userDataFields.firstName)}
							name={t('questionPlaceholder')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
							// 	</>
							// }
							// onChange={(e) => {

							// }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('questionPlaceholder'), disableUnderline: true }}
						/>
					</Box>
					<Box className='col-2'>
						<Box className='helperText-bottom'>
							<FormLabel component='legend'>
								<ScaleType />
								{t('questionType')}
							</FormLabel>
							<ScaleTypeDropdown {...props} />
						</Box>
						<OKRButton icon={<DeleteIcon />} className='editIcon' />
					</Box>
				</Box>
				<Box className='scale-info'>
					<Box className='helperText-bottom'>
						<FormLabel component='legend'>
							<ScaleName />
							{t('scale')}
						</FormLabel>
						<ScaleNameDropdown />
					</Box>
					<OKRButton icon={<AddIconSvg />} className='btn-add-type1' text={t('addCustomScale')} />
				</Box>
				<Box className='rating-type-listing'>
					<Box className='rating-type-head'>
						<Box className='rating-row'>
							<Box className='col-1'></Box>
							<Box className='col-2'>
								<Box className='weightage-head'>
									<Typography variant='h5'>
										<PointIcon />
										{t('points')}
									</Typography>
									<Box
										aria-owns={open ? 'mouse-over-popover' : undefined}
										aria-haspopup='true'
										onClick={handleOpen}
										//onMouseLeave={handleClose}
										component={'div'}
										className='filter-info-box'
									>
										<OKRButton id={'btnId'} icon={<ReportsTooltipIcon />} className={'info-icon'} />
										<Popper
											className={'role-description-popup point-tooltip point-tooltip-page'}
											open={open}
											anchorEl={anchorEl}
											transition
											placement={'bottom-end'}
										>
											<ClickAwayListener onClickAway={handleClose}>
												<Box className='textarea-expand generate-okr-filter-selected'>
													<Typography variant='body1'>{t('pointsTooltip')}</Typography>
												</Box>
											</ClickAwayListener>
										</Popper>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='rating-type-content'>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>Slide 1</Typography>
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('ratingPlaceholder')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											//inputProps={{ maxLength: ratingScaleNameMaxLength }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('ratingPlaceholder'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={1}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										//inputProps={{ maxLength: ratingScaleNameMaxLength }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
						<Box className='rating-row'>
							<Box className='col-1'>
								<Box className='question-text'>
									<Box className='question-label'>
										<Typography variant='h5'>Slide 2</Typography>
									</Box>
									<Box className='textbox-wrap'>
										<TextField
											id='slideRating'
											className='field-col2 helperText-bottom'
											label={<></>}
											placeholder={t('Enter star rating scale')}
											//value={getUserFieldData(userDataFields.firstName)}
											name={t('slideRating')}
											//error={''}
											// helperText={
											// 	<>
											// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
											// 	</>
											// }
											// onChange={(e) => {

											// }}
											disabled={true}
											InputLabelProps={{
												shrink: true,
											}}
											InputProps={{ 'aria-label': t('Enter slide rating scale'), disableUnderline: true }}
										/>
									</Box>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='weightage-wrap'>
									<TextField
										className='field-col2 helperText-bottom'
										label={<></>}
										placeholder={t('points')}
										value={2}
										name={t('points')}
										//error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
										// 	</>
										// }
										// onChange={(e) => {

										// }}
										disabled={true}
										InputLabelProps={{
											shrink: true,
										}}
										InputProps={{ 'aria-label': t('points'), disableUnderline: true }}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='question-action'>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isQuestionMandatory'
										name='isQuestionMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is question mandatory')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='addCommentBox'
										name='addCommentBox'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Add comment box')}</Grid>
						</Grid>
					</Box>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isCommentMandatory'
										name='isCommentMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is comment mandatory?')}</Grid>
						</Grid>
					</Box>
				</Box>
			</Box>
			<Box className='assessment-question-row'>
				<Box className='question-info'>
					<Box className='col-1'>
						<TextField
							className='helperText-bottom'
							label={
								<>
									<QuestionIcon /> {t('Question 4')}
								</>
							}
							placeholder={t('questionPlaceholder')}
							//value={getUserFieldData(userDataFields.firstName)}
							name={t('questionPlaceholder')}
							//error={''}
							// helperText={
							// 	<>
							// 		<ErrorIcon /> {formError[userDataFields.firstName] || ''}
							// 	</>
							// }
							// onChange={(e) => {

							// }}
							InputLabelProps={{
								shrink: true,
							}}
							InputProps={{ 'aria-label': t('questionPlaceholder'), disableUnderline: true }}
						/>
					</Box>
					<Box className='col-2'>
						<Box className='helperText-bottom'>
							<FormLabel component='legend'>
								<ScaleType />
								{t('questionType')}
							</FormLabel>
							<ScaleTypeDropdown {...props} />
						</Box>
						<OKRButton icon={<DeleteIcon />} className='editIcon' />
					</Box>
				</Box>
				<Box className='rating-type-listing short-answer-type'>
					<Box className='rating-type-content'>
						<Box className='rating-row'>
							<TextField
								className='helperText-bottom'
								placeholder={t('Assessee can enter the answer, upload images, add links etc')}
								name={t('Assessee can enter the answer, upload images, add links etc')}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									'aria-label': t('Assessee can enter the answer, upload images, add links etc'),
									disableUnderline: true,
								}}
								disabled={true}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='question-action'>
					<Box className='col'>
						<Grid component='label' container>
							<Grid item>
								<Box>
									<Switch
										id='isQuestionMandatory'
										name='isQuestionMandatory'
										checked={false}
										//onChange={handleScaleActiveToggleClick}
										inputProps={{ 'aria-label': 'controlled' }}
									/>
								</Box>
							</Grid>
							<Grid item>{t('Is question mandatory')}</Grid>
						</Grid>
					</Box>
				</Box>
			</Box>
		</>
	);
};
