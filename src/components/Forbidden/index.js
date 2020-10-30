import React, {Fragment} from 'react';
import { Typography } from '@material-ui/core';
import '../../styles/errors.scss';

const Forbidden = (props) => (
	<Fragment>
		<div className='not-found-area'>
			<div className='inner-area-wrapper'>
				<div className='inner'>
					<Typography variant='h1'>John, we have a problem!</Typography>

					<Typography>The page you are looking for might have been removed or is temporarily unavailable.</Typography>

					{/* <div className='btn-group'>
						<Button onClick={() => (window.location = "http://unlockokr.com/")} className='btn1'>Back to Home</Button>

						<Link>Give us Feedback</Link>
					</div> */}
				</div>
			</div>
		</div>
	</Fragment>
);

export default Forbidden;
