import { Typography } from '@material-ui/core';
import { useSnackbar } from 'notistack';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { getQuarterStartEnd } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import RelaxedCard from '../RelaxedCard';

export const AlignmentListing: React.FC<any> = (props) => {
	const { alignResult, alignStatus, getAlignmentList, resetAlignment } = props;

	return (
		<Fragment>
			<RelaxedCard />
			{alignResult && alignResult?.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 ? (
				alignResult.myGoalOkrResponses.map((okr: any, index: number) => (
					<Fragment>
						
						{okr.assignmentTypeId === 1 ? (
							<Typography>StandAlone {okr.keyDescription}</Typography>
						) : (
							<Typography>Normal OKR {okr.objectiveName}</Typography>
						)}
					</Fragment>
				))
			) : (
				<></>
			)}
		</Fragment>
	);
};
