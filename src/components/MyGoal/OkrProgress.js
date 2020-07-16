import React, { Fragment, useState } from 'react';
import { Slider, Typography } from '@material-ui/core'

export default function OkrProgress(props) {
    const [value, setValue] = useState(props.value);

    const handleSliderChange = (event, newValue) => {
        setValue(newValue);
        const data = `goalKeyId=${props.id}&score=${newValue}`;
        props.updateKrProgress(data);

        props.updateObjectiveSlider(props.okr, props.id, newValue);
    };
    const handleNumberChange = (event) => {
        setValue(event.target.value === '' ? '' : Number(event.target.value));
    };
    return (
        <Fragment>
            <Typography onChange={handleNumberChange}>{value}%</Typography>
            { props.type === 'okr' ? (
                <Slider
                    value={typeof value === 'number' ? value : 0}
                    onChange={handleSliderChange}
                    valueLabelDisplay="off"
                    aria-label="Progress Slider"
                    marks={false}
                    step={10}
                    disabled
                />
            ) : (
                <Slider
                    value={typeof value === 'number' ? value : 0}
                    onChange={handleSliderChange}
                    valueLabelDisplay="off"
                    aria-label="Progress Slider"
                    marks={false}
                    step={10}
                />

            )}
            {/* <Typography variant="body2">Not updated yet</Typography> */}
        </Fragment>
    );
}