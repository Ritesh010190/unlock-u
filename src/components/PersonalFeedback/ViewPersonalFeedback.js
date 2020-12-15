import { Box, InputBase, Typography } from '@material-ui/core';
import React from 'react';
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon } from '../../config/svg/CommonSvg';

const ViewPersonalFeedback = (props) => {
	const { type } = props;

	return (
		<Fragment>
			<form className='okr-form-fields' noValidate autoComplete='off'>
				<Box className='pf-filter-actions' display='flex' justifyContent='space-between' alignItems='center'>
					<Box className='search-btn'>
						<Box className='search-icon'>
							<SearchIcon />
						</Box>
						<InputBase placeholder='Search…' inputProps={{ 'aria-label': 'search' }} />
					</Box>
					<Box className='sorting-action' display='flex'>
						<Link className='active'>Newest</Link>
						<Link>Oldest</Link>
					</Box>
				</Box>
			</form>
			<Box className='feedback-comments-area'>
				<Box className='feedback-comments'>
					<Box className='comments-zoom-out'>
						<Box className='comments-top' display='flex' justifyContent='space-between'>
							<Typography variant='body2'>Given by: Rahul Papnoi</Typography>
							<Typography variant='body2'>Dec 14</Typography>
						</Box>
						<Typography>
							Platea in tempor diam in nunc, felis. Id rutrum augue commodo tinc idunt dig ni ssim donec varius. Sed
							commodo, neque at sed luctus tellus aliquet volutpat. Du...
						</Typography>
					</Box>
				</Box>
				<Box className='feedback-comments'>
					<Box className='comments-zoom-out'>
						<Box className='comments-top' display='flex' justifyContent='space-between'>
							<Typography variant='body2'>Given by: Rahul Papnoi</Typography>
							<Typography variant='body2'>Dec 14</Typography>
						</Box>
						<Typography>
							Platea in tempor diam in nunc, felis. Id rutrum augue commodo tinc idunt dig ni ssim donec varius. Sed
							commodo, neque at sed luctus tellus aliquet volutpat. Du...
						</Typography>
					</Box>
				</Box>
			</Box>
		</Fragment>
	);
};

export default ViewPersonalFeedback;
