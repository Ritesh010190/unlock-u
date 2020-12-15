import {
	Box,
	InputBase,
	Typography,
	List,
	ListItem,
	ListItemText,
	ListItemAvatar,
	Button,
	Avatar,
	withStyles,
	FormControl,
	InputLabel,
	TextField,
} from '@material-ui/core';
import { Rating } from '@material-ui/lab';
import React, { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { PraiseFeedIcon } from '../../config/svg/PersonalFeedbackSvg';
import { getMonthDate } from '../../config/utils';

const ViewPersonalFeedback = (props) => {
	const { viewPersonalFeedback, setLoader, userDetail } = props;

	const [viewPFList, setViewPFList] = useState([]);
	const [sortFeedack, setSortFeedack] = useState(true);
	const [searchFeedack, setSearchFeedack] = useState('');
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
		const response = await viewPersonalFeedback(
			`employeeId=${userDetail.employeeId}&sortOrder=${sort}&searchName=${search}`
		);
		if (response.data.status === 200) {
			setViewPFList(response.data.entityList);
			setLoader(false);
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
	const StyledRating = withStyles({
		iconFilled: {
			color: '#ff6d75',
		},
		iconHover: {
			color: '#ff3d47',
		},
	})(Rating);
	return (
		<Fragment>
			<form className='okr-form-fields' noValidate autoComplete='off'>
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
			</form>
			<Box className='feedback-comments-area personal-comments-area'>
				{viewPFList && viewPFList.length > 0 ? (
					viewPFList.map((data) => (
						<Box className='feedback-comments'>
							<Box className='comments-zoom-out'>
								<Box className='comments-top' display='flex' justifyContent='space-between'>
									<Typography variant='body2'>
										Given by: {data.firstName} {data.lastName}
									</Typography>
									<Typography variant='body2'>{getMonthDate(data.date)}</Typography>
								</Box>
								<Typography>{data.sharedRemark}</Typography>
							</Box>
						</Box>
					))
				) : (
					<Typography>No data Found</Typography>
				)}
				<Box className='feedback-comments active'>
					<Box className='comments-zoom-in animate animate-fadeIn'>
						<List className='comments-list'>
							<ListItem alignItems='flex-start'>
								<ListItemAvatar>
									<Avatar src='' />
								</ListItemAvatar>
								<ListItemText
									primary='test'
									secondary={
										<Fragment>
											<Typography component='small' variant='body2'>
												May 29,2020
											</Typography>
										</Fragment>
									}
								/>
							</ListItem>
						</List>
						<Box className='feedback-ratings-area'>
							<FormControl variant='outlined' style={{ width: '100%' }}>
								<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
									Rated on:
								</InputLabel>
								<Box className='praise-area'>
									<Box className='praise-rating'>
										<Typography component='legend'>Attitude</Typography>
										<StyledRating
											name='teat'
											defaultValue={0}
											value=''
											getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
											precision={1}
											icon={<PraiseFeedIcon fontSize='inherit' />}
										/>
									</Box>
									<Box className='praise-rating'>
										<Typography component='legend'>Intellect</Typography>
										<StyledRating
											name='teat'
											defaultValue={0}
											value=''
											getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
											precision={1}
											icon={<PraiseFeedIcon fontSize='inherit' />}
										/>
									</Box>
								</Box>
							</FormControl>
						</Box>

						<List className='comments-sub-list'>
							<ListItem alignItems='flex-start'>
								<ListItemAvatar>
									<Avatar src='' />
								</ListItemAvatar>
								<ListItemText
									primary='name'
									secondary={
										<Fragment>
											<Typography component='small' variant='body2'>
												29 May,2020
											</Typography>
											<Typography component='span'>test</Typography>
										</Fragment>
									}
								/>
							</ListItem>

							<form className='okr-form-fields' noValidate autoComplete='off'>
								<ListItem alignItems='flex-start'>
									<ListItemAvatar>
										<Avatar src='test' />
									</ListItemAvatar>
									<ListItemText
										primary={`${userDetail.firstName} ${userDetail.lastName}`}
										secondary={
											<Fragment>
												<FormControl className='feedback-message' variant='outlined' style={{ width: '100%' }}>
													<TextField
														placeholder='type Message Here'
														inputProps={{ 'aria-label': 'feedback comments' }}
														onChange=''
														error=''
														helperText=''
													/>
												</FormControl>
											</Fragment>
										}
									/>
								</ListItem>
								<div className='okr-form-action'>
									<Button className='submitBtn btn1' type='submit' color='primary'>
										Send
									</Button>
									<Button className='cancel-btn btn2' color='primary'>
										Cancel
									</Button>
								</div>
							</form>
						</List>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};

export default ViewPersonalFeedback;
