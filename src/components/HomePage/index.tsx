import React from 'react';
import { Box, Typography } from '@material-ui/core';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { getUserDetails } from '../../config/utils';

const Home: React.FC<any> = (props: any) => {
	const userDetail: any = getUserDetails();
	return (
		<Box className='page-subheader page-subheader-home'>
			<Box className='page-subheader-inner'>
				<Box className='page-subheader-left'>
					<Box className='page-subheader-title'>
						<Typography variant='h2'>{`Welcome, ${userDetail?.firstName} ${userDetail?.lastName}`}</Typography>
					</Box>
				</Box>
				<Box className='page-subheader-right'></Box>
			</Box>
		</Box>
	);
};

const mapStateToProps = (state: any) => {
	return {
		ingredients: state.ingredients,
	};
};

export default withRouter(connect(mapStateToProps, {})(Home));
