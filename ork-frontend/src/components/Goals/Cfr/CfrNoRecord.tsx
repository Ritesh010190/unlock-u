import * as React from 'react';
import { AnimatedIcon } from '../../Common/AnimatedIcon';

export const CfrNoRecord: React.FC<any> = (props) => {
	const { noRecordHead, noRecordMsg, noRecordImg, noImgWidth } = props;

	return (
		<div className='cfr-no-record'>
			<div className='no-record-area'>
				<AnimatedIcon
					className='no-record-img'
					width={noImgWidth || '193'}
					type='image/svg+xml'
					alt={'No Conversation Available'}
					imagePath={noRecordImg}
				/>
				<h2>{noRecordHead}</h2>
				<p>{noRecordMsg}</p>
			</div>
		</div>
	);
};
