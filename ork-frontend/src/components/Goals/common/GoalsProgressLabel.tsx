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
				<div style={{ background: `#${percentage.progressCode}` }} className='percentage-label flex items-center justify-center rounded-sm min-w-[47px] text-okr-h6'>
					<p className='MuiTypography-root MuiTypography-body1'>{minTwoDigits(percentage.teamScore)}%</p>
				</div>
			)}
		</Fragment>
	);
};

export default ProgressLabel;
