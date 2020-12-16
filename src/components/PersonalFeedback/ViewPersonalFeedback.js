import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Box, Typography, InputBase } from '@material-ui/core';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { PraiseFeedIcon } from '../../config/svg/PersonalFeedbackSvg';
import { getMonthDate } from '../../config/utils';
import { ReplyPersonalFeedback } from './ReplyPersonalFeedback';
import noRecordFound from '../../images/search-placeholder.svg';

const ViewPersonalFeedback = (props) => {
	const { viewPersonalFeedback, setLoader, userDetail, currentUser, setFormDataUpdated } = props;
	const { t } = useTranslation();
	const [viewPFList, setViewPFList] = useState([]);
	const [sortFeedack, setSortFeedack] = useState(true);
	const [searchFeedack, setSearchFeedack] = useState('');
	const [expandViewFeedback, setExpandViewFeedback] = useState(null);

	useEffect(() => {
		setLoader(true);
		fetchViewFeedback({
			sort: sortFeedack,
			search: searchFeedack,
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const sortViewFeedbackList = (e, sort) => {
		setLoader(true);
		e.preventDefault();
		e.stopPropagation();
		setSortFeedack(sort);
		fetchViewFeedback({
			sort: sort,
			search: searchFeedack,
		});
	};

	const fetchViewFeedback = async ({ sort, search }) => {
		try {
			viewPersonalFeedback(`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${search}`)
				.then((response) => {
					if (response && response.data && response.data.status === 200) {
						setViewPFList(response.data.entityList);
						setLoader(false);
					} else {
						setLoader(false);
					}
				})
				.catch((error) => {
					setLoader(false);
					console.error(error);
				});
		} catch (e) {
			setLoader(false);
			console.error(e);
		}
	};
	/*=========== Search User ==============*/
	const handleChange = (e) => {
		setSearchFeedack(e.target.value);
	};
	const searchClicked = (e) => {
		if (e.key === 'Enter') {
			fetchViewFeedback({
				sort: sortFeedack,
				search: e.target.value.trim(),
			});
		}
	};
	/*=========== Search User end ==============*/

	const expandViewFeedbackDetails = (data) => {
		Boolean(expandViewFeedback) && expandViewFeedback.date === data.date
			? setExpandViewFeedback(null)
			: setExpandViewFeedback(data);
	};

	return (
		<Fragment>
			{/* {((viewPFList && viewPFList.length > 0) || searchFeedack.trim() !== '') && ( */}
			<Box className='pf-filter-actions' display='flex' justifyContent='space-between' alignItems='center'>
				<Box className='search-btn'>
					<Box className='search-icon'>
						<SearchIcon />
					</Box>
					<InputBase
						className={searchFeedack.trim() ? 'Mui-focused' : ''}
						placeholder='Search…'
						value={searchFeedack}
						inputProps={{ 'aria-label': 'search' }}
						onChange={(e) => handleChange(e)}
						onKeyDown={(e) => searchClicked(e)}
					/>
				</Box>
				<Box className='sorting-action' display='flex'>
					<Link className={sortFeedack ? 'active' : ''} onClick={(e) => sortViewFeedbackList(e, true)}>
						Newest
					</Link>
					<Link className={sortFeedack ? '' : 'active'} onClick={(e) => sortViewFeedbackList(e, false)}>
						Oldest
					</Link>
				</Box>
			</Box>
			{/* )} */}

			{viewPFList && viewPFList.length > 0 ? (
				viewPFList.map((data) => (
					<Box className='feedback-comments-area pf-comments-area'>
						<Box
							className={
								Boolean(expandViewFeedback) && expandViewFeedback.feedbackDetailId === data.feedbackDetailId
									? 'feedback-comments active'
									: 'feedback-comments'
							}
						>
							{Boolean(expandViewFeedback) && expandViewFeedback.feedbackDetailId === data.feedbackDetailId ? (
								<ReplyPersonalFeedback
									{...props}
									expandGivenFeedbackDetails={expandViewFeedbackDetails}
									data={data}
									userDetail={userDetail}
									formData={data}
									onChangePraiseRating={() => {}}
									onChangeGrowthOpportunityRating={() => {}}
									currentUser={currentUser}
									setFormDataUpdated={setFormDataUpdated}
									fetchGiveFeedback={() =>
										fetchViewFeedback({
											sort: sortFeedack,
											search: searchFeedack,
										})
									}
								/>
							) : (
								<Box
									className='comments-zoom-out'
									style={{ cursor: 'pointer' }}
									onClick={() => expandViewFeedbackDetails(data)}
								>
									<Box className='comments-top' display='flex' justifyContent='space-between'>
										<Typography variant='body2'>
											{t('giveForGivenTo')}: {data.firstName} {data.lastName}
										</Typography>
										<Typography variant='body2'>{getMonthDate(data.date)}</Typography>
									</Box>
									<Typography>{data.sharedRemark}</Typography>
								</Box>
							)}
						</Box>
					</Box>
				))
			) : (
				<Box className='search-no-record' display='flex' justifyContent='center'>
					<Box className='no-record-message'>
						<Typography variant='h1' component='h2'>
							{'OOPS!'}
						</Typography>
						<Typography variant='h3'>{t('globalSearchNoRecord')}</Typography>
						<Typography>{t('needToType')}</Typography>
						<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
					</Box>
				</Box>
			)}
		</Fragment>
	);
};

export default ViewPersonalFeedback;
