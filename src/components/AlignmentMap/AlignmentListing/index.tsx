import React, { Fragment } from 'react';
import CompactObjectveCard from './CompactObjectiveCard';
import CompactStandaloneCard from './CompactStandaloneCard';
import ObjectiveCard from './ObjectiveCard';
import StandaloneCard from './StandaloneCard';

export const AlignmentListing: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment } = props;
	console.log(alignResult);
	return (
		<Fragment>
			{alignResult && alignResult?.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 ? (
				alignResult.myGoalOkrResponses.map((okr: any, index: number) => (
					<Fragment>
						{okr.assignmentTypeId === 1 ? (
							<StandaloneCard okr={okr} {...props} />
						) : (
							// <ObjectiveCard okr={okr} {...props} />
							// <CompactObjectveCard/>
							<CompactStandaloneCard />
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
