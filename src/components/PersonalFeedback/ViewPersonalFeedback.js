import { Avatar, Box, InputBase, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import React, { Fragment, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon } from '../../config/svg/CommonSvg';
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
			<Box className='feedback-comments-area'>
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
									primary='Rahul Papnoi'
									secondary={
										<Fragment>
											<Typography component='small' variant='body2'>
												May 29,2020
											</Typography>
										</Fragment>
									}
								/>
							</ListItem>
							<List className='comments-sub-list'>
								<ListItem alignItems='flex-start'>
									<ListItemAvatar>
										<Avatar src='' />
									</ListItemAvatar>
									<ListItemText
										primary='Smrita Gupta'
										secondary={
											<Fragment>
												<Typography component='small' variant='body2'>
													Few mins ago
												</Typography>
												<Typography component='span'>Tincidunt cursus ultrices volutpat vel ips</Typography>
											</Fragment>
										}
									/>
								</ListItem>
							</List>
						</List>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};

export default ViewPersonalFeedback;
