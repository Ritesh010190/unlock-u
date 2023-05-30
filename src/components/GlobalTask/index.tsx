import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Box, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { CreateTask } from './CreateTask';
import { TaskFilter } from './TaskFilter';
import { TaskList } from './TaskList';
import Header from '../../containers/Header';
import { TaskHeaderTabs, TaskTabPanel } from './TaskHeaderTabs';
import { checkUnSavePopUpVisible } from '../../config/utils';
import AlertDialog from '../Common/Dialog';
import { useDispatch, useSelector } from 'react-redux';
import LinearLoader from '../Common/Loader';

export const GlobalTask: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const globalTaskReducer = useSelector((state: any) => state.globalTaskReducer);
	const ref = useRef<any>(null);
	// const ref3 = useRef<any>(null);

	const [tabSelected, setTabSelected] = useState(1);
	const [isLaunchFormEdited, setIsLaunchFormEdited] = useState<any>(false);
	const [modalProps, setModalProps] = useState<any>({ open: false, type: '', message: '', details: '' });
	const [loader, setLoader] = useState(false);
	const [allTaskList, setAllTaskList] = useState<any>(null);

	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	useEffect(() => {
		// TODO at END
		// document.addEventListener('click', handleClickOutside, true);
		// return () => {
		// 	document.removeEventListener('click', handleClickOutside, true);
		// };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLaunchFormEdited]);

	const handleTabChange = (event: any, newValue: any) => {
		setTabSelected(newValue);
	};
	const handleClickOutside = (event: any) => {
		// if (ref3?.current?.contains(event?.target)) {
		// 	//
		// } else {
		if (ref.current && !ref.current?.contains(event.target) && checkUnSavePopUpVisible(event) && isLaunchFormEdited) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({
					open: true,
					type: 'unSaveChange',
					message: t('unSavedItemAlert'),
					details: null,
					event: event,
				});
			}
		} else {
		}
		// }
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.type === 'unSaveChange') {
				await setIsLaunchFormEdited(false);
				const { target } = modalProps?.event || {};
				if (target) {
					const clonedNativeEvent = document.createEvent('HTMLEvents');
					clonedNativeEvent.initEvent('click', true, false);
					target.dispatchEvent(clonedNativeEvent);
				}

				setModalProps({ open: false, type: '', message: '', details: '' });
			}
		} else {
			setModalProps({ open: false, type: '', message: '', details: '' });
		}
	};
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-task-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};
	console.log('allTaskList ===>', allTaskList);
	return (
		<Fragment>
			{loader && <LinearLoader />}
			<Box className='page-subheader page-subheader-notification' id='page-task-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('tasksLabel')}</Typography>
						</Box>
						<TaskHeaderTabs tabSelected={tabSelected} handleTabChange={handleTabChange} {...props} />
					</Box>
					<Box className='page-subheader-right'>
						<Box className='page-subheader-right-inner'>
							<Header {...props} fromTab={true} isTask={true} />
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container global-task-page'>
				<TaskTabPanel value={tabSelected} index={1}>
					<div ref={ref}>
						<CreateTask
							loader={loader}
							setLoader={setLoader}
							isLaunchFormEdited={isLaunchFormEdited}
							setIsLaunchFormEdited={setIsLaunchFormEdited}
							allTaskList={allTaskList}
							setAllTaskList={setAllTaskList}
						/>
						<TaskFilter />
						<TaskList />
					</div>
				</TaskTabPanel>
				<TaskTabPanel value={tabSelected} index={2}>
					<>Assign by me</>
				</TaskTabPanel>
			</Box>

			{modalProps && modalProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
