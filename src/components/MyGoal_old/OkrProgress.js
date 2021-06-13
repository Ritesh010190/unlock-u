import React, { useState, Fragment } from 'react';
import { Slider, Typography } from '@material-ui/core';
import { getOkrProgressDetails, getTime } from '../../config/utils';
import { useTranslation } from 'react-i18next';

export default function OkrProgress(props) {
	const {
		listOkrStatusResult,
		id,
		okr,
		updateObjectiveSlider,
		currentUser,
		isScoreLocked,
		okrKeyDetail,
		isNewDashboard,
	} = props;
	const { t } = useTranslation();

	const [sliderValue, setSliderValue] = useState(props.value);
	const { getPercent, color, okrProgress } = getOkrProgressDetails(props);

	let goalKey = id;
	if (props.type === 'kr' && !id) {
		goalKey = props.goalKeyId;
	}
	const handleSliderChange = async (event, newValue, okr, id) => {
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
				await props.updateKrProgress(data);
			}
		}
	};

	return (
		<div className='okr-progress'>
			{props.type === 'okr' ? (
				<Fragment>
					<Typography>{getPercent}%</Typography>
					<Slider
						value={typeof getPercent === 'number' ? getPercent : 0}
						valueLabelDisplay='off'
						aria-label={t('MyGoalProgressSlider')}
						marks={false}
						step={10}
						disabled
						style={{ color }}
					/>
					{okr.goalProgressTime && !props.isAlignment && (
						<Typography variant='body2'>Updated: {getTime(okr.goalProgressTime)}</Typography>
					)}
				</Fragment>
			) : (
				<Fragment>
					<Typography>{sliderValue}%</Typography>
					<Slider
						value={typeof sliderValue === 'number' ? sliderValue : 0}
						onChange={(e, value) => {
							e.preventDefault();
							e.stopPropagation();
							setSliderValue(value);
						}}
						onChangeCommitted={(e, value) => {
							e.preventDefault();
							e.stopPropagation();
							handleSliderChange(e, value, okr, goalKey);
						}}
						valueLabelDisplay='off'
						aria-label={t('MyGoalProgressSlider')}
						marks={false}
						step={10}
						style={{ color }}
						disabled={currentUser || Boolean(isScoreLocked) || isNewDashboard ? true : false}
					/>
					{okrKeyDetail && okrKeyDetail.keyProgressTime && (
						<Typography variant='body2'>
							{`${t('MyGoalProgressUpdated')}: ${getTime(okrKeyDetail.keyProgressTime)}`}
						</Typography>
					)}
				</Fragment>
			)}
		</div>
	);
}
