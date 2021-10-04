import React, { useState, Fragment, useEffect, useRef } from 'react';
import ModalVideo from 'react-modal-video';
import 'react-modal-video/scss/modal-video.scss';

export const VideoViewer = (props) => {
	const { setOpenVideo } = props;
	return (
		<div className='videoViewer'>
			<ModalVideo
				channel='youtube'
				autoplay={true}
				isOpen={true}
				videoId='L61p2uyiMSo'
				onClose={() => setOpenVideo(false)}
			/>
		</div>
	);
};
