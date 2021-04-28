import * as React from 'react';
import { ProgressBarComponent } from '@syncfusion/ej2-react-progressbar';

const FullCard = (props) => {
	const { data } = props;
	const backgroundColor1 = '#fff';

	const getProgressColor = (data) => {
		let color = 'red';
		if (data > 0 && data <= 30) {
			color = 'maroon';
		} else if (data > 30 && data < 70) {
			color = 'red';
		} else {
			color = 'green';
		}
		return color;
	};

	const getIcon = (data) => {
		return <button className='fl-right dot_icon'> More </button>;
	};

	return (
		<div>
			<div style='marging-left:15rem' className='main-div' style={{ backgroundColor: backgroundColor1 }}>
				<div className='parent-div'>
					<div className='heading'>
						<div className='disp-flex'>
							<span className='width-90 heading-text'>{data.data.heading}</span>
							<span className='width-10'>{getIcon(data)}</span>
						</div>
					</div>
					<div className='expertise'>
						<div className='disp-flex'>
							<span className='expertise-li orange'>{data.data.expertise[0].label}</span>
							<span className='expertise-li green'>Recruitment</span>
							<span className='expertise-li gray'>+2</span>
						</div>
					</div>
					<div className='content'>
						<div className='mid-content disp-flex'>
							<div className='image-section'>
								<img
									alt='image1'
									className='user-image main-image'
									src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
								/>
								<img
									alt='image2'
									className='user-image child-image'
									src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
								/>
								<img
									alt='image3'
									className='user-image child-image'
									src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
								/>
								<span className='circle'>2</span>
							</div>
							<div className='date-section'>
								<span className='date-heading-section disp-block'>
									<span className='date-heading'>{data.data.dateData.date}</span>
									<span className='date-icon'></span>
								</span>
								<span className='date-sub-heading disp-block'>
									<span>Cycle: {data.data.dateData.cycle.value}</span>
								</span>
							</div>
							<div className='progress-section'>
								<ProgressBarComponent
									id={'circular' + data.data.Id}
									type='Circular'
									height='80px'
									width='80px'
									trackThickness={10}
									progressThickness={10}
									value={parseInt(data.data.progess)}
									showProgressValue={true}
									trackColor='lightgrey'
									progressColor={getProgressColor(parseInt(data.data.progess))}
									labelStyle={{
										color: '#000000',
										size: '12px',
										fontWeight: 'bold',
									}}
									cornerRadius='Round'
								></ProgressBarComponent>
							</div>
						</div>
						{/* <div className='bottom-content'>
							<ul>
								<li>
									<span className='text'>{data.data.okrList[0].text}</span>
									<div className='fl-right disp-flex'>
										<span className='percentage red'>20%</span>
										<span className='dot-icon'>{getIcon(data)}</span>
									</div>
								</li>
								<li>
									<span className='text'>Introduce Okr</span>
									<div className='fl-right  disp-flex'>
										<span className='percentage green'>80%</span>
										<span className='dot-icon'>{getIcon(data)}</span>
									</div>
								</li>
							</ul>
						</div> */}
					</div>
				</div>
			</div>
		</div>
	);
};

export default FullCard;
