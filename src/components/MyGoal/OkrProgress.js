import React, { Fragment, useState } from 'react';
import { Slider, Typography } from '@material-ui/core'

export default function OkrProgress(props) {

    const handleSliderChange = (event, newValue) => {
        const data = `goalKeyId=${props.id}&score=${newValue}`;
        props.updateKrProgress(data);

        props.updateObjectiveSlider(props.okr, props.id, newValue);
    };
    return (
        <Fragment>
            <Typography>{props.value}%</Typography>
            { props.type === 'okr' ? (
                <Slider
                    value={typeof props.value === 'number' ? props.value : 0}
                    onChange={handleSliderChange}
                    valueLabelDisplay="off"
                    aria-label="Progress Slider"
                    marks={false}
                    step={10}
                    disabled
                />
            ) : (
                <Slider
                    value={typeof props.value === 'number' ? props.value : 0}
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