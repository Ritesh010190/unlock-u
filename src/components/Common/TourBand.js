import { Box, Typography } from '@material-ui/core';
import React from 'react';
import { TourBandArrow } from '../../config/svg/CommonSvg';
import author from '../../images/avatar.svg';
import { OKRButton } from './OKRButton';
import { componentWillAppendToBody } from 'react-append-to-body';

function MyComponent(props) {
	const { openTourBand } = props;
	const { openTourBandText } = props;
	const { handleClose } = props;
	return (
		<Box
			className={`tour-band ${props.openTourBand ? 'active-band' : props.openTourBandText ? 'openTourBandText' : ''}`}
		>
			<Box className='guide-me-tour-action'>
				<Box className='guided-intro'>
					<img src={author} alt='author' />
					<Box className='action-area'>
						<Typography variant='body1'>Let’s explore together!</Typography>
						<Typography>I am here to guide you to make the most out of OKRs.</Typography>
						<OKRButton className='button-white-bg' text={'Guide me!'} handleClick={handleClose} />
					</Box>
				</Box>
			</Box>
			<Box className={`tour-band-txt`}>
				<TourBandArrow />
				<Typography variant='body2'>You can always start your tour from here!</Typography>
			</Box>
		</Box>
	);
}

export const TourBand = (props) => {
	const { openTourBand } = props;
	const { openTourBandText } = props;
	const { handleClose } = props;
	const AppendedMyComponent = componentWillAppendToBody(MyComponent);
	return (
		<>
			<AppendedMyComponent
				subtreeContainer={'#my-named-element-to-append-with'}
				openTourBand={openTourBand}
				openTourBandText={openTourBandText}
				handleClose={handleClose}
			/>
		</>
	);
};
