import React, { Fragment } from 'react';
import ObjectiveCard from './ObjectiveCard';
import StandaloneCard from './StandaloneCard';

export const AlignmentListing: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment } = props;
	console.log(alignResult)
	return (
		<Fragment>
			{alignResult && alignResult?.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 ? (
				alignResult.myGoalOkrResponses.map((okr: any, index: number) => (
					<Fragment>
						
						{okr.assignmentTypeId === 1 ? (
							<ObjectiveCard okr={okr} {...props} />
						) : (
							<StandaloneCard okr={okr} {...props} />
						)}
					</Fragment>
				))
			) : (
				<></>
			)}
			{/* <StandaloneCard /> */}
		</Fragment>
	);
};
