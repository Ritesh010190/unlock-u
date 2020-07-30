import React, { Fragment } from 'react';
import { Slider, Typography } from '@material-ui/core';
import { getOkrProgressDetails } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';

export default function OkrProgress(props) {
	const { listOkrStatusResult, id, okr } = props;
	const { getPercent, color, okrProgress } = getOkrProgressDetails(props);

	const handleSliderChange = (event, newValue, okr, id) => {
		props.updateObjectiveSlider(props.okr, props.id, newValue, okrProgress);
		if (listOkrStatusResult) {
			const { okrStatusDetails } = listOkrStatusResult;
			const goalKeyDetail = okr.myGoalsDetails.find((item) => item.goalKeyId === id);
			const keyDetail = getOkrProgressDetails({ value: goalKeyDetail.score, dueDate: goalKeyDetail.dueDate });
			const objDetail = getOkrProgressDetails({ value: okr.score, dueDate: okr.dueDate });
			const goalObjectiveProgress = okrStatusDetails.find((item) => item.code === objDetail.okrProgress);
			const goalKeyProgress = okrStatusDetails.find((item) => item.code === keyDetail.okrProgress);
			if (goalObjectiveProgress && goalKeyProgress) {
				const data = {
					goalObjectiveId: okr.goalObjectiveId,
					goalObjectiveScore: Math.round(okr.score),
					goalObjectiveProgress: goalObjectiveProgress.id,
					goalKeyId: id,
					goalKeyScore: Math.round(goalKeyDetail.score),
					goalKeyProgress: goalKeyProgress.id,
				};
				props.updateKrProgress(data);
			}
		}
	};

	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	return (
		<Fragment>
			<Typography>{getPercent}%</Typography>
			{props.type === 'okr' ? (
				<Slider
					value={typeof getPercent === 'number' ? getPercent : 0}
					onChange={handleSliderChange}
					valueLabelDisplay='off'
					aria-label='Progress Slider'
					marks={false}
					step={10}
					disabled
					style={{ color }}
				/>
			) : (
				<Slider
					value={typeof getPercent === 'number' ? getPercent : 0}
					onChange={(e, value) => handleSliderChange(e, value, okr, id)}
					valueLabelDisplay='off'
					aria-label='Progress Slider'
					marks={false}
					step={10}
					style={{ color }}
					disabled={currentUser ? true : false}
				/>
			)}
			{/* <Typography variant="body2">{okrProgress}</Typography> */}
		</Fragment>
	);
}
