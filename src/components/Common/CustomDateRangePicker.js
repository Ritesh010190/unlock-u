import React, { useRef } from 'react';
import ReactDOM from 'react-dom';
import DateRangePicker from 'react-bootstrap-daterangepicker';
// you will need the css that comes with bootstrap@3. if you are using
// a tool like webpack, you can do the following:
//import 'bootstrap/dist/css/bootstrap.css';
// you will also need the css that comes with bootstrap-daterangepicker
import 'bootstrap-daterangepicker/daterangepicker.css';

export default function CustomDateRangePicker(props) {
	const myRef = useRef();
	const divRef = useRef();
	const {
		value,
		handleDateChange,
		name,
		minDate,
		maxDate,
		error,
		helperText,
		format,
		disableToolbar,
		showLabel,
		durationCycleDetail,
		module,
		type,
	} = props;

	const CustomBody = () => {
		return (
			<div id='ele'>
				<div id='mainCylceDiv' style={{ height: 30 }}>
					<div>Set Dates</div>
					<div style={{ float: 'right' }}>
						<select>
							<option>Cycle 1</option>
						</select>
					</div>
				</div>
				<hr></hr>
				<div id='mainQuarterDiv'>Quarter Details</div>
				<hr></hr>
			</div>
		);
	};

	const onShow = (event, picker) => {
		//const node = CustomBody();
		//const { offsetWidth, offsetTop } = event.currentTarget;
		// console.log(event.currentTarget);
		// console.log(event, picker.element, myRef.current, offsetTop, offsetWidth, divRef.current.style);
		// divRef.current.style.width = `${offsetWidth}px`;
		// console.log(divRef.current);
		// let dataSet = {};
		// Object.values(picker.element[0]).forEach((item) => {
		// 	if (item.daterangepicker) {
		// 		console.log(item);
		// 		dataSet = item;
		// 	}
		// });
		let pickerNode = document.querySelector('.daterangepicker');
		let divElement = document.createElement('div');
		divElement.id = 'quarterElement';
		pickerNode.insertBefore(divElement, pickerNode.firstChild);
		ReactDOM.render(<CustomBody />, divElement);
		//let reactNode = ReactDOM.findDOMNode(node);
		console.log(pickerNode);
		//dataSet.daterangepicker.container[0].children = [...CustomBody(), ...dataSet.daterangepicker.container[0].children];
		//dataSet.daterangepicker.container[0].appendChild(<CustomBody />);
	};

	const onHide = () => {
		let pickerNode = document.querySelector('.daterangepicker');
		pickerNode.removeChild(pickerNode.firstElementChild);
	};

	return (
		<div id='id1'>
			<DateRangePicker
				onShow={onShow}
				onHide={onHide}
				onEvent={(event, picker) => {
					console.log('onEvent ==> ', event, picker);
				}}
				onApply={(event, picker) => {
					console.log('onApply ==> ', event, picker);
				}}
				onCallback={(start, end, label) => {
					console.log('onCallback ==> ', start, end, label);
				}}
				onCancel={(event, picker) => {
					console.log('onCancel ==> ', event, picker);
				}}
				ref={myRef}
				initialSettings={{
					startDate: '1/1/2014',
					endDate: '3/1/2014',
					//autoApply: true,
					//parentEl: '#id1',
					//opens: 'center',
					//drops: 'down',
				}}
			>
				{/* <button>Click Me To Open Picker!</button> */}
				<input type='text' className='form-control' />
			</DateRangePicker>
		</div>
	);
}
