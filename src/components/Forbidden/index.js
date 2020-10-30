import React, {Fragment} from 'react';
import { Typography } from '@material-ui/core';
import '../../styles/errors.scss';
import { getLocalStorageItem } from '../../services/StorageService';

export default function Users(props) {
	const loginUser = JSON.parse(getLocalStorageItem('userDetail'));
	return (
		<Fragment>
			<div className='not-found-area'>
				<div className='inner-area-wrapper'>
					<div className='inner'>
						<Typography variant='h1'>{loginUser.firstName}, we have a problem!</Typography>

						<Typography>Oops! It seems the page you are looking for has either been deleted or temporarily unavailable.</Typography>

						{/* <div className='btn-group'>
							<Button onClick={() => (window.location = "http://unlockokr.com/")} className='btn1'>Back to Home</Button>

							<Link>Give us Feedback</Link>
						</div> */}
					</div>
				</div>
			</div>
		</Fragment>
	);
}
