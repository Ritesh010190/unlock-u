import React, { useState, Fragment, useEffect, useRef } from 'react';
import ModalVideo from 'react-modal-video';
import 'react-modal-video/scss/modal-video.scss';
import { componentWillAppendToBody } from 'react-append-to-body';

function MyComponent(props) {
	//console.log('props', props);
	//const { setOpenVideo } = props;
	return (
		<div className='videoViewer'>
			<ModalVideo
				channel='youtube'
				autoplay={true}
				isOpen={true}
				videoId='Rpa_S0d-yJ0'
				//onClose={() => setOpenVideo(false)}
			/>
		</div>
	);
}
const AppendedMyComponent = componentWillAppendToBody(MyComponent);
export const VideoViewer = (props) => {
	const { setOpenVideo } = props;
	return (
		<>
			{/*<div className='videoViewer'>
			<ModalVideo
				channel='youtube'
				autoplay={true}
				isOpen={true}
				videoId='L61p2uyiMSo'
				onClose={() => setOpenVideo(false)}
			/>
	</div>*/}
			<div>
				<AppendedMyComponent setOpenVideo={setOpenVideo} />
			</div>
		</>
	);
};
