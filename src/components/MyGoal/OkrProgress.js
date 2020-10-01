import React, { useState } from 'react';
import { Slider, Typography } from '@material-ui/core';
import { getOkrProgressDetails } from '../../config/utils';

export default function OkrProgress(props) {
	const { listOkrStatusResult, id, okr, updateObjectiveSlider, currentUser } = props;

	const [sliderValue, setSliderValue] = useState(0);
	const [dueDateValue, setDueDateValue] = useState(0);
	const handleSliderChange = (event, newValue, okr, id) => {
		setSliderValue(newValue);
		setDueDateValue(okr.dueDate);
		_handleSliderChange(event, newValue, okr, id);
	};
	const { getPercent, color, okrProgress } = getOkrProgressDetails({value: sliderValue, dueDate: dueDateValue});

	let goalKey = id;
	if (props.type === 'kr' && !id) {
		goalKey = props.goalKeyId;
	}

	const _handleSliderChange = (event, newValue, okr, id) => {
		updateObjectiveSlider(okr, id, newValue, okrProgress);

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

	return (
		<div className="okr-progress">
			<Typography>{getPercent}%</Typography>
			{props.type === 'okr' ? (
				<Slider
					value={typeof getPercent === 'number' ? getPercent : 0}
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
						onChangeCommitted={(e, value) => handleSliderChange(e, value, okr, goalKey)}
						valueLabelDisplay='off'
						aria-label='Progress Slider'
						marks={false}
						step={10}
						style={{ color }}
						disabled={currentUser ? true : false}
					/>
				)}
			{/* <Typography variant="body2">{okrProgress}</Typography> */}
		</div>
	);
}
