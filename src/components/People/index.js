/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment, useRef, useState } from 'react';
import { Typography } from '@material-ui/core';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import PeopleTree from '../ChartD3/PeopleTree';
import '../../styles/people.scss';
import '../../styles/customTree.scss';
import PeopleImage from '../../images/people-bg.svg';
import MainHead from './MainHead';
import { useTranslation } from 'react-i18next';
import { AnimatedIcon } from '../Common/AnimatedIcon';

export default function People(props) {
	const { getPeopleViewList, peopleViewStatus, peopleViewResult, resetPeople } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [createData, setCreateData] = useState({});
	const [isLoading, setIsLoading] = useState(true);
	const [translate, setTranslate] = useState({ x: 0, y: 0 });
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const treeRef = useRef();
	const ref = React.createRef();
	const { t } = useTranslation();

	useEffect(() => {
		//
		removeLocalStorageItem('people_scale');
		if (cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}`;
			getPeopleViewList(data);
		}
		return () => {
			setCreateData({});
			removeLocalStorageItem('people_scale');
			resetPeople();
		};
	}, []);

	useEffect(() => {
		if (peopleViewResult && peopleViewResult.employeeId) {
			setIsLoading(false);
			const currentUser = drawRelationShip(peopleViewResult);
			setCreateData({ ...currentUser });
			const dimensions = treeRef?.current?.getBoundingClientRect();

			if (peopleViewResult.peopleAlignmentResponse && peopleViewResult.peopleAlignmentResponse.length > 0) {
				setTranslate({
					x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
					y: 0,
				});
			} else {
				setTranslate({
					x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
					y: 0,
				});
			}
		}
	}, [peopleViewResult]);

	const drawRelationShip = (peopleResult) => {
		const peopleData = { ...peopleResult };
		const noParentLevel = peopleData.peopleAlignmentResponse.filter((item) => item.alignLevel !== 0);
		const result = [];
		noParentLevel.forEach((node) => {
			if (node.alignFromId === peopleResult.employeeId) return result.push(node);
			const parentIndex = noParentLevel.findIndex(
				(el) => el.employeeId === node.alignFromId && node.alignLevel === el.alignLevel + 1
			);
			if (noParentLevel[parentIndex] && !noParentLevel[parentIndex].children) {
				return (noParentLevel[parentIndex].children = [node]);
			}

			noParentLevel[parentIndex] && noParentLevel[parentIndex].children.push(node);
		});

		const currentUser = {
			...peopleData,
			currentUser: true,
			parent: peopleData.peopleAlignmentResponse.filter((item) => item.alignLevel === 0),
			children: [...result],
		};
		return currentUser;
	};

	return (
		<Fragment>
			{!isLoading && (
				<Fragment>
					<div className='people-map-area' ref={ref}>
						{peopleViewStatus === 'success' &&
						peopleViewResult.peopleAlignmentResponse &&
						peopleViewResult.peopleAlignmentResponse.length > 0 ? (
							<div className='people-map'>
								<PeopleTree
									data={createData}
									allowForeignObjects
									translate={translate}
									orientation={'vertical'}
									nodeSvgShape={{
										shape: 'none',
									}}
									nodeSize={{ x: 300, y: 300 }}
									separation={{ siblings: 1.1, nonSiblings: 1.1 }}
									styles={{
										links: {
											stroke: '#39A3FA',
											strokeWidth: 2,
										},
									}}
									transitionDuration={100}
									initialDepth={1}
									peopleViewResult={peopleViewResult}
									{...props}
								/>
							</div>
						) : (
							<div>
								{peopleViewStatus !== 'pending' && (
									<Fragment>
										<MainHead />
										<div>
											<div className='welcome-content'>
												<div align='center'>
													<AnimatedIcon
														className=''
														width='486'
														type='image/svg+xml'
														alt='people'
														imagePath={PeopleImage}
													/>
													<Typography variant='h2'>{t('executionOfYourGoals')}</Typography>
													<Typography>{t('relationshipYourGoals')}</Typography>
												</div>
											</div>
										</div>
									</Fragment>
								)}
							</div>
						)}
						{peopleViewStatus === 'success' &&
							peopleViewResult.peopleAlignmentResponse &&
							peopleViewResult.peopleAlignmentResponse.length > 0 && (
								<div className='scroll-drag-info'>
									<Typography variant='body2'>{t('scrollZoomLabel')}</Typography>
									<Typography variant='body2'>{t('dragToMoveView')}</Typography>
								</div>
							)}
					</div>
				</Fragment>
			)}
		</Fragment>
	);
}
