import React, { Fragment } from 'react';
import { minTwoDigits } from '../utils/goalUtils';

export interface ProgressLabelProps {
	percentage?: any;
}

const ProgressLabel: React.FC<ProgressLabelProps> = (props) => {
	const { percentage } = props;
	return (
		<Fragment>
			{percentage && !isNaN(percentage.teamScore) && (
				<div style={{ background: `#${percentage.progressCode}` }} className='flex items-center justify-center rounded-[3px] min-w-[47px] text-okr-h6'>
					<p className='text-white font-bold text-okr-base'>{minTwoDigits(percentage.teamScore)}%</p>
				</div>
			)}
		</Fragment>
	);
};

export default ProgressLabel;
