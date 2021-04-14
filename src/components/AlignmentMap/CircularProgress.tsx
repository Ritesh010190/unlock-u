import * as React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export interface CircularProgressProps {
    percentage: number
}

const CircularProgress: React.SFC<CircularProgressProps> = (props) => {
    return (
        <CircularProgressbar
            styles={buildStyles({
                // Rotation of path and trail, in number of turns (0-1)
                textSize: '20px',
                trailColor: '#E3E6EA',
                pathColor: props.percentage > 0 ? "#FF9401" : "",
                textColor: '#292929'
            })}
            strokeWidth={12} 
            value={props.percentage} 
            text={`${props.percentage}%`} />
    );
}

export default CircularProgress;