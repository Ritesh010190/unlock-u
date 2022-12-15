import React, { useState } from 'react';
import { Box, List, ListItem, TextareaAutosize, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { StarBorderIcon, StarFilledIcon } from '../../../../config/svg/RatingSvg';

export const AssessmentPreview: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [value, setValue] = useState<any>(0);
	const [hover, setHover] = useState<any>(-1);
	const labels: any = {
		1: 'Very Unsatisfied',
		2: 'Unsatisfied',
		3: 'Satisfied',
		4: 'Very Satisfied',
		5: 'Outstanding',
	};
	return (
		<Box className='assessment-preview-area'>
			<Box className='assessment-preview-head'>
				<Typography variant='h2'>Annual Performance Review</Typography>
				<Typography variant='body2'>Performacce Review Template</Typography>
			</Box>
			<Box className='assessment-preview-list'>
				<Box className='assessment-preview-list-inner'>
					<Typography className='assessment-preview-index'>1</Typography>
					<Box className='assessment-preview-row'>
						<List disablePadding>
							<ListItem className='assessment-preview-col1'>
								<Typography variant='h4'>Taking initiative & Responsibility</Typography>
							</ListItem>
							<ListItem className='assessment-preview-col2'>
								<Box className='assessment-rating-area'>
									<Rating
										name='assessment-1'
										size='large'
										icon={<StarFilledIcon />}
										emptyIcon={<StarBorderIcon />}
										value={value}
										onChange={(event, newValue) => {
											setValue(newValue);
										}}
										onChangeActive={(event, newHover) => {
											setHover(newHover);
										}}
									/>
									{value !== null && <Box ml={2}>{labels[hover !== -1 ? hover : value]}</Box>}
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box className='assessment-preview-list-inner'>
					<Typography className='assessment-preview-index'>2</Typography>
					<Box className='assessment-preview-row'>
						<List disablePadding>
							<ListItem className='assessment-preview-col1'>
								<Typography variant='h4'>Taking initiative & Responsibility</Typography>
							</ListItem>
							<ListItem className='assessment-preview-col2'>
								<Box className='assessment-rating-area'>
									<Rating
										name='assessment-2'
										size='large'
										icon={<StarFilledIcon />}
										emptyIcon={<StarBorderIcon />}
										value={value}
										onChange={(event, newValue) => {
											setValue(newValue);
										}}
										onChangeActive={(event, newHover) => {
											setHover(newHover);
										}}
									/>
									{value !== null && <Box ml={2}>{labels[hover !== -1 ? hover : value]}</Box>}
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box className='assessment-preview-list-inner'>
					<Typography className='assessment-preview-index'>3</Typography>
					<Box className='assessment-preview-row'>
						<List disablePadding>
							<ListItem className='assessment-preview-col1'>
								<Typography variant='h4'>Delivery Quality Results</Typography>
							</ListItem>
							<ListItem className='assessment-preview-col2'>
								<Box className='assessment-rating-area'>
									<Rating
										name='assessment-3'
										size='large'
										icon={<StarFilledIcon />}
										emptyIcon={<StarBorderIcon />}
										value={value}
										onChange={(event, newValue) => {
											setValue(newValue);
										}}
										onChangeActive={(event, newHover) => {
											setHover(newHover);
										}}
									/>
									{value !== null && <Box ml={2}>{labels[hover !== -1 ? hover : value]}</Box>}
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box className='assessment-preview-list-inner'>
					<Typography className='assessment-preview-index'>4</Typography>
					<Box className='assessment-preview-row'>
						<List disablePadding>
							<ListItem className='assessment-preview-col1'>
								<Typography variant='h4'>Delivery Quality Results</Typography>
							</ListItem>
							<ListItem className='assessment-preview-col2'>
								<TextareaAutosize
									className='response-input-field'
									aria-label='minimum height'
									minRows={3}
									placeholder='Write your response'
								/>
							</ListItem>
						</List>
					</Box>
				</Box>
				<Box className='assessment-preview-list-inner'>
					<Typography className='assessment-preview-index'>5</Typography>
					<Box className='assessment-preview-row'>
						<List disablePadding>
							<ListItem className='assessment-preview-col1'>
								<Typography variant='h4'>Delivery Quality Results</Typography>
							</ListItem>
							<ListItem className='assessment-preview-col2'>
								<TextareaAutosize
									className='response-input-field'
									aria-label='minimum height'
									minRows={3}
									placeholder='Write your response'
								/>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
