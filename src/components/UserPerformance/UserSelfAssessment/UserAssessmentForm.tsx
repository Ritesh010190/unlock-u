import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography, FormControlLabel, Radio, RadioGroup, Collapse } from '@material-ui/core';
import { Rating, IconContainerProps } from '@material-ui/lab';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
// import { getPerformanceRatings } from '../../../config/utils';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { CommentIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';

export const UserAssessmentForm = (props: any) => {
	const { performanceCycle, assessmentFormDetails } = props;
	const { t } = useTranslation();

	const [value, setValue] = useState<any>(0);
	const [commentsCollapse, setCommentsCollapse] = useState<boolean>(false);

	const handleCommentsToggle = () => {
		setCommentsCollapse(!commentsCollapse);
	};

	const labels = {
		1: 'Poor',
		2: 'Unsatisfied',
		3: 'Satisfied',
		4: 'Very Satisfied',
		5: 'Outstanding',
	};

	console.log('UserAssessmentForm ===> ', assessmentFormDetails);
	function IconContainer(props: IconContainerProps) {
		const { value, ...other } = props;
		return <span {...other} />;
	}
	return (
		<>
			{assessmentFormDetails && assessmentFormDetails?.length ? (
				assessmentFormDetails?.map((section: any, sectionIndex: number) => {
					return (
						<Box className='user-assessment-ques-area'>
							<Box className='user-assessment-ques-head'>
								<Typography variant='h5'>Growth & Development</Typography>
								<Typography>Reflection on user’s growth & development since their last assessment.</Typography>
							</Box>
							<Box className='user-assess-ques-list'>
								<Box className='user-assess-ques-panel light-blue-panel'>
									<Box className='user-assess-ques-type user-assess-ques-rating'>
										<Box className='user-assess-ques-title'>
											<Typography>
												1. Please rate your overall experience with our product/service on a scale
											</Typography>
										</Box>
										<Box className='assessment-rating-box'>
											<Rating
												name={'Star Rating'}
												precision={1}
												size='large'
												icon={<StarFilledIcon />}
												emptyIcon={<StarBorderIcon />}
												value={value}
												onChange={(event, newValue) => {
													setValue(newValue);
												}}
												//IconContainerComponent={IconContainer}
											/>
											{/* <Box display='flex' justifyContent='center'>
												{Array.from({ length: 5 }).map((_, index) => (
													<Box key={index} sx={{ cursor: 'pointer' }}>
														{customIcons[index + 1]}
														<p>{labels[index + 1]}</p>
													</Box>
												))}
											</Box> */}
										</Box>
										<Box className='assess-comment-box'>
											<OKRButton
												id='comment-btn'
												className='btn-small-text assess-comments-btn'
												icon={<CommentIcon />}
												text={t('Comments')}
												handleClick={handleCommentsToggle}
											/>
											<Collapse in={commentsCollapse} className='desc-wrap-field'>
												<Box className='assess-comment-field editior-pane'>
													<CkEditor placeholder={t('Write your comments')} showEmoticons={true} />
												</Box>
											</Collapse>
										</Box>
									</Box>
								</Box>
								<Box className='user-assess-ques-panel light-blue-panel'>
									<Box className='user-assess-ques-type user-assess-ques-descriptive'>
										<Box className='user-assess-ques-title'>
											<Typography>
												2. Describe a recent challenge or obstacle you faced and how it contributed to your personal
												development. What did you learn from this experience?
											</Typography>
										</Box>
										<CkEditor placeholder={t('Write your answer')} showEmoticons={true} />
										<Box className='assess-comment-box'>
											<OKRButton
												id='comment-btn'
												className='btn-small-text assess-comments-btn'
												icon={<CommentIcon />}
												text={t('Comments')}
												handleClick={handleCommentsToggle}
											/>
											<Collapse in={commentsCollapse} className='desc-wrap-field'>
												<Box className='drawer-desc-field editior-pane'>
													<CkEditor placeholder={t('Write your comments')} showEmoticons={true} />
												</Box>
											</Collapse>
										</Box>
									</Box>
								</Box>
								<Box className='user-assess-ques-panel light-blue-panel'>
									<Box className='user-assess-ques-type user-assess-ques-radio'>
										<Box className='user-assess-ques-title'>
											<Typography>
												3. How well do you adapt to new challenges and opportunities for personal growth?
											</Typography>
										</Box>
										<RadioGroup aria-labelledby='perform-score-buttons-label' name='perform-score-group'>
											<FormControlLabel
												control={<Radio />}
												label='Establishing clear and achievable short-term and long-term goals that align with your values and aspirations, allowing you to track progress and stay motivated.'
												checked={true}
											/>
											<FormControlLabel
												control={<Radio />}
												label='Surrounding yourself with a diverse group of individuals who offer different perspectives and experiences, fostering personal and intellectual growth through meaningful interactions.'
												checked={false}
											/>
											<FormControlLabel
												control={<Radio />}
												label='Embracing challenges and stepping out of your comfort zone, as this often leads to valuable experiences, increased self-awareness, and the development of new skills.'
												checked={true}
											/>
											<FormControlLabel
												control={<Radio />}
												label='Avoiding all forms of failure and setbacks to maintain a sense of security and avoid potential disappointments.'
												checked={true}
											/>
										</RadioGroup>
										<Box className='assess-comment-box'>
											<OKRButton
												id='comment-btn'
												className='btn-small-text assess-comments-btn'
												icon={<CommentIcon />}
												text={t('Comments')}
												handleClick={handleCommentsToggle}
											/>
											<Collapse in={commentsCollapse} className='desc-wrap-field'>
												<Box className='drawer-desc-field editior-pane'>
													<CkEditor placeholder={t('Write your comments')} showEmoticons={true} />
												</Box>
											</Collapse>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					);
				})
			) : assessmentFormDetails && assessmentFormDetails?.length === 0 ? (
				<>No data found</>
			) : !assessmentFormDetails ? (
				<>Loading</>
			) : (
				<></>
			)}
		</>
	);
};
