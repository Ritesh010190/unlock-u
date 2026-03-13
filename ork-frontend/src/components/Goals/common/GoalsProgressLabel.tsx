import React, { Fragment } from 'react';
import { minTwoDigits } from '../../../config/utils';

export interface ProgressLabelProps {
	percentage?: any;
}

const ProgressLabel: React.FC<ProgressLabelProps> = (props) => {
	const { percentage } = props;
	return (
		<Fragment>
			{percentage && !isNaN(percentage.teamScore) && (
				<div style={{ display: 'flex', background: `#${percentage.progressCode}` }} className='percentage-label'>
					<p className='MuiTypography-root MuiTypography-body1'>{minTwoDigits(percentage.teamScore)}%</p>
				</div>
			)}
		</Fragment>
	);
};

export default ProgressLabel;
