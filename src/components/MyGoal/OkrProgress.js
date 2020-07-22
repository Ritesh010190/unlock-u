import React, { Fragment } from 'react';
import { Slider, Typography } from '@material-ui/core';
import { getOkrProgressDetails } from '../../config/utils';

export default function OkrProgress(props) {
	const { getPercent, color, okrProgress } = getOkrProgressDetails(props);

	const handleSliderChange = (event, newValue) => {
		const data = `goalKeyId=${props.id}&score=${newValue}`;
		props.updateKrProgress(data);

		props.updateObjectiveSlider(props.okr, props.id, newValue);
	};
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
					onChange={handleSliderChange}
					valueLabelDisplay='off'
					aria-label='Progress Slider'
					marks={false}
					step={10}
					style={{ color }}
				/>
			)}
			{/* <Typography variant="body2">{okrProgress}</Typography> */}
		</Fragment>
	);
}
