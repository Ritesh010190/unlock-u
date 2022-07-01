import React, { useRef } from 'react';
import ReactDOM from 'react-dom';
// import { makeStyles } from '@material-ui/core/styles';
import DateRangePicker from 'react-bootstrap-daterangepicker';
// you will need the css that comes with bootstrap@3. if you are using
// a tool like webpack, you can do the following:
//import 'bootstrap/dist/css/bootstrap.css';
// you will also need the css that comes with bootstrap-daterangepicker
import 'bootstrap-daterangepicker/daterangepicker.css';
import { Typography, Box } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { CycleDropdown } from './CycleDropdown';

// const useStyles = makeStyles({
// 	customControls: {
// 		left: 20,
// 		top: 30,
// 	},
// });

export default function CustomDateRangePicker(props) {
	const myRef = useRef();
	// const classes = useStyles();
	// const divRef = useRef();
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
			<Box id='ele'>
				<Box className='date-range-header' id='mainCylceDiv'>
					<Typography>Set Dates</Typography>
					<CycleDropdown />
				</Box>
				<Box className='calender-toolbar'>
					<OKRButton text='End of July, 2022' />
					<OKRButton text='End of August, 2022' />
					<OKRButton text='End of September, 2022' />
				</Box>
			</Box>
		);
	};

	const CustomDatePickerFooter = () => {
		return (
			<Box id='footerComp'>
				<span>Duration: July 1, 2022 - Sept 30, 2022</span>
			</Box>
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

		let divElement2 = document.createElement('div');
		divElement2.id = 'durationDetailsFooter';
		pickerNode.appendChild(divElement2, pickerNode.firstChild);
		ReactDOM.render(<CustomDatePickerFooter />, divElement2);
		//dataSet.daterangepicker.container[0].children = [...CustomBody(), ...dataSet.daterangepicker.container[0].children];
		//dataSet.daterangepicker.container[0].appendChild(<CustomBody />);
	};

	const onHide = () => {
		let pickerNode = document.querySelector('.daterangepicker');
		pickerNode.removeChild(pickerNode.firstElementChild);
		pickerNode.removeChild(pickerNode.lastElementChild);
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
					autoApply: true,
					parentEl: '#dateRangeTopContainer',
					opens: 'right',
					drops: 'down',
					// buttonClasses: 'btn btn-sm',
					// applyButtonClasses: 'btn-primary',
					// cancelButtonClasses: 'btn-default',
					locale: {
						direction: 'custom-controls',
						// applyLabel: 'Apply',
						// cancelLabel: 'Cancel',
						// weekLabel: 'W',
					},
				}}
			>
				<input type='text' className='form-control' />
			</DateRangePicker>
		</div>
	);
}
