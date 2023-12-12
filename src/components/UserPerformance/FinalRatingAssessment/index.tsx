import React from 'react';
import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CommentIcon } from '../../../config/svg/CommonSvg';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { BottomArrowIcon, FinalRatingIcon2 } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';

export const FinalRatingAssessment: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const handleClickAway = () => {
		setOpenFinalRating(false);
	};
	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};
	return (
		<Box className='assessment-final-rating-area'>
			<Box className='final-rating-head'>
				<Typography variant='h4'>{t('finalRatingLabel')}</Typography>
				<Box className='final-rating-head-score'>
					<Typography>Score (90) to be considered with assessments:</Typography>
					<Box className='final-rating-score-data'>
						<span>Self-25%</span>
						<span>Manager-25%</span>
						<span>
							<span dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></span>-25%
						</span>
						<span>Committed-25%</span>
					</Box>
				</Box>
			</Box>
			<Box className='final-rating-panel light-blue-panel'>
				<Box className='select-rating-box'>
					<Typography>
						<FinalRatingIcon2 />
						{t('ratingLabel')}
						<i style={{ color: 'red' }}>*</i>
					</Typography>
					<Box className='final-rating-select-box'>
						<Box className={`ques-type-selection custom-type-dropdown-top ${openFinalRating ? 'active' : ''}`}>
							<OKRButton
								className={'dropdown-button button-placeholder'}
								text={'- Select -'}
								icon={<BottomArrowIcon />}
								handleClick={() => handleRatingDropdown()}
							></OKRButton>
							{openFinalRating && (
								<ClickAwayListener onClickAway={handleRatingClickAway}>
									<Box className='ques-type-dropdown'>
										<List component='div' disablePadding>
											<ListItem component='div'>
												<Typography>Unacceptable</Typography>
											</ListItem>
											<ListItem component='div'>
												<Typography>Below Expectation</Typography>
											</ListItem>
											<ListItem component='div'>
												<Typography>Met Expectation</Typography>
											</ListItem>
											<ListItem component='div'>
												<Typography>Above Expectation</Typography>
											</ListItem>
											<ListItem component='div'>
												<Typography>Outstanding</Typography>
											</ListItem>
										</List>
									</Box>
								</ClickAwayListener>
							)}
						</Box>
					</Box>
				</Box>
				<Box className='final-rating-comment-box'>
					<Typography>
						<CommentIcon />
						{t('Comments')}
					</Typography>
					<Box className='final-rating-comment-field editior-pane preview-overlay'>
						<CkEditor
							placeholder={t('Write your comments')}
							showEmoticons={true}
							value={''}
							handleEditorChange={(value: string) => {}}
						/>
					</Box>
				</Box>
				<Box className='final-rating-action'>
					<OKRButton className={'btn-primary'} id={'btn-submit'} text={t('Submit')} />
				</Box>
			</Box>
		</Box>
	);
};
