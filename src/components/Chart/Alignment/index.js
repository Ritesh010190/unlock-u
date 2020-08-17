import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle, Fragment } from 'react';
import PropTypes from 'prop-types';
import { selectNodeService } from './service';
import JSONDigger from 'json-digger';
import ChartNode from './ChartNode';
import AlignmentMenu from '../../AlignmentMap/AlignmentMenu';
import './ChartContainer.scss';
import LineTo, { SteppedLineTo } from 'react-lineto';
import KeyCards from '../../AlignmentMap/KeyCards';

const propTypes = {
	datasource: PropTypes.object.isRequired,
	pan: PropTypes.bool,
	zoom: PropTypes.bool,
	zoomoutLimit: PropTypes.number,
	zoominLimit: PropTypes.number,
	containerClass: PropTypes.string,
	chartClass: PropTypes.string,
	NodeTemplate: PropTypes.elementType,
	draggable: PropTypes.bool,
	collapsible: PropTypes.bool,
	multipleSelect: PropTypes.bool,
	onClickNode: PropTypes.func,
	onClickChart: PropTypes.func,
};

const defaultProps = {
	pan: false,
	zoom: false,
	zoomoutLimit: 0.1,
	zoominLimit: 7,
	containerClass: 'align-chart',
	chartClass: '',
	draggable: false,
	collapsible: true,
	multipleSelect: false,
};

const ChartContainer = forwardRef(
	(
		{
			datasource,
			pan,
			zoom,
			zoomoutLimit,
			zoominLimit,
			containerClass,
			chartClass,
			NodeTemplate,
			draggable,
			collapsible,
			multipleSelect,
			onClickNode,
			onClickChart,
			isChildrenCollapsed,
			getChildOrParent,
			updateRoute,
			alignResult,
			resetFeedback,
			handleDeleteObjective,
			openAddKeyResult,
			handleChange,
			checked,
		},
		ref
	) => {
		const container = useRef();
		const chart = useRef();
		const downloadButton = useRef();

		const [startX, setStartX] = useState(0);
		const [startY, setStartY] = useState(0);
		const [transform, setTransform] = useState('');
		const [panning, setPanning] = useState(false);
		const [cursor, setCursor] = useState('default');
		const [open, setOpen] = useState(false);
		const [anchorEl, setAnchorEl] = useState(null);
		const [currentOrg, setCurrentOrg] = useState({});
		const attachRel = (data, flags) => {
			data.relationship = flags + (data.children && data.children.length > 0 ? 1 : 0);
			if (data.children) {
				data.children.forEach(function (item) {
					attachRel(item, '1' + (data.children.length > 1 ? 1 : 0));
				});
			}
			return data;
		};

		const [ds, setDS] = useState(datasource);
		useEffect(() => {
			setDS(datasource);
		}, [datasource]);

		const dsDigger = new JSONDigger(datasource, 'id', 'children');

		const clickChartHandler = (event) => {
			event.preventDefault();
			if (!event.target.closest('.oc-node')) {
				if (onClickChart) {
					// 	onClickChart();
				}
				// selectNodeService.clearSelectedNodeInfo();
			}
		};

		const panEndHandler = () => {
			setPanning(false);
			setCursor('default');
		};

		const panHandler = (e) => {
			let newX = 0;
			let newY = 0;
			if (!e.targetTouches) {
				// pand on desktop
				newX = e.pageX - startX;
				newY = e.pageY - startY;
			} else if (e.targetTouches.length === 1) {
				// pan on mobile device
				newX = e.targetTouches[0].pageX - startX;
				newY = e.targetTouches[0].pageY - startY;
			} else if (e.targetTouches.length > 1) {
				return;
			}
			if (transform === '') {
				if (transform.indexOf('3d') === -1) {
					setTransform('matrix(1,0,0,1,' + newX + ',' + newY + ')');
				} else {
					setTransform('matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,' + newX + ', ' + newY + ',0,1)');
				}
			} else {
				let matrix = transform.split(',');
				if (transform.indexOf('3d') === -1) {
					matrix[4] = newX;
					matrix[5] = newY + ')';
				} else {
					matrix[12] = newX;
					matrix[13] = newY;
				}
				setTransform(matrix.join(','));
			}
		};

		const removePanning = (e) => {
			setPanning(false);
		};

		const panStartHandler = (e) => {
			if (e.target.closest('.oc-node')) {
				setPanning(false);
				return;
			} else {
				setPanning(true);
				setCursor('move');
			}
			let lastX = 0;
			let lastY = 0;
			if (transform !== '') {
				let matrix = transform.split(',');
				if (transform.indexOf('3d') === -1) {
					lastX = parseInt(matrix[4]);
					lastY = parseInt(matrix[5]);
				} else {
					lastX = parseInt(matrix[12]);
					lastY = parseInt(matrix[13]);
				}
			}
			if (!e.targetTouches) {
				// pand on desktop
				setStartX(e.pageX - lastX);
				setStartY(e.pageY - lastY);
			} else if (e.targetTouches.length === 1) {
				// pan on mobile device
				setStartX(e.targetTouches[0].pageX - lastX);
				setStartY(e.targetTouches[0].pageY - lastY);
			} else if (e.targetTouches.length > 1) {
				return;
			}
		};

		const updateChartScale = (newScale) => {
			let matrix = [];
			let targetScale = 1;
			if (transform === '') {
				setTransform('matrix(' + newScale + ', 0, 0, ' + newScale + ', 0, 0)');
			} else {
				matrix = transform.split(',');
				if (transform.indexOf('3d') === -1) {
					targetScale = Math.abs(window.parseFloat(matrix[3]) * newScale);
					if (targetScale > zoomoutLimit && targetScale < zoominLimit) {
						matrix[0] = 'matrix(' + targetScale;
						matrix[3] = targetScale;
						setTransform(matrix.join(','));
					}
				} else {
					targetScale = Math.abs(window.parseFloat(matrix[5]) * newScale);
					if (targetScale > zoomoutLimit && targetScale < zoominLimit) {
						matrix[0] = 'matrix3d(' + targetScale;
						matrix[5] = targetScale;
						setTransform(matrix.join(','));
					}
				}
			}
		};

		const zoomHandler = (e) => {
			let newScale = 1 + (e.deltaY > 0 ? -0.2 : 0.2);
			updateChartScale(newScale);
		};

		const changeHierarchy = async (draggedItemData, dropTargetId) => {
			await dsDigger.removeNode(draggedItemData.id);
			await dsDigger.addChildren(dropTargetId, draggedItemData);
			setDS({ ...dsDigger.ds });
		};

		useImperativeHandle(ref, () => ({
			expandAllNodes: () => {
				chart.current
					.querySelectorAll('.oc-node.hidden, .oc-hierarchy.hidden, .isSiblingsCollapsed, .isAncestorsCollapsed')
					.forEach((el) => {
						el.classList.remove('hidden', 'isSiblingsCollapsed', 'isAncestorsCollapsed');
					});
			},
		}));

		const handleToggle = (event, currentItem) => {
			event.preventDefault();
			event.stopPropagation();
			setAnchorEl(event.target);
			setCurrentOrg(currentItem);
			setOpen(true);
		};

		const handleClose = (event) => {
			setAnchorEl(null);

			setOpen(false);
		};

		return (
			<div
				ref={container}
				className={'align-chart-container ' + containerClass}
				onWheel={zoom ? zoomHandler : undefined}
				onMouseUp={pan && panning ? panEndHandler : undefined}
				onMouseDown={pan ? panStartHandler : undefined}
				onMouseMove={pan && panning ? panHandler : undefined}
				onClick={removePanning}
			>
				<div
					ref={chart}
					className={'orgchart ' + chartClass}
					style={{ transform: transform, cursor: cursor }}
					onClick={clickChartHandler}
				>
					<div style={{ display: 'flex' }} className='parent'>
						{ds.map((item) => (
							<Fragment>
								{item.parent && item.parent.length > 0 && (
									<div style={{ display: 'flex' }}>
										<ul>
											<Fragment>
												{item.parent.map((node) => (
													<Fragment>
														<ChartNode
															datasource={node}
															NodeTemplate={NodeTemplate}
															id={node.employeeId}
															key={node.id}
															className={'parent_1' + node.goalObjectiveId}
															draggable={draggable}
															collapsible={collapsible}
															multipleSelect={multipleSelect}
															changeHierarchy={changeHierarchy}
															onClickNode={onClickNode}
															handleToggle={handleToggle}
															alignResult={alignResult}
															resetFeedback={resetFeedback}
															handleDeleteObjective={handleDeleteObjective}
															openAddKeyResult={openAddKeyResult}
															handleChange={handleChange}
															checked={checked}
														/>
														{
															<SteppedLineTo
																from={'child_2' + item.goalObjectiveId}
																to={'parent_1' + node.goalObjectiveId}
																delay={true}
																zIndex={1}
																borderWidth={2}
																borderColor={'#3fa9fff2'}
															/>
														}
													</Fragment>
												))}
											</Fragment>
										</ul>
									</div>
								)}
							</Fragment>
						))}
					</div>
					<div style={{ display: 'flex' }}>
						{ds.map((item) => (
							<div>
								<ul>
									<ChartNode
										datasource={attachRel(item, '00')}
										NodeTemplate={NodeTemplate}
										draggable={draggable}
										collapsible={collapsible}
										multipleSelect={multipleSelect}
										changeHierarchy={changeHierarchy}
										onClickNode={onClickNode}
										className={'child_2' + item.goalObjectiveId}
										childrenCollapsed={isChildrenCollapsed}
										getChildOrParent={getChildOrParent}
										handleToggle={handleToggle}
										alignResult={alignResult}
										resetFeedback={resetFeedback}
										handleDeleteObjective={handleDeleteObjective}
										openAddKeyResult={openAddKeyResult}
										handleChange={handleChange}
										checked={checked}
									/>
								</ul>
							</div>
						))}
					</div>
					{checked.isOpen && <KeyCards nodeData={checked.nodeData} classes={checked.classes} />}
					{open && (
						<AlignmentMenu
							open={open}
							handleClose={handleClose}
							updateRoute={updateRoute}
							anchorEl={anchorEl}
							okr={currentOrg}
							alignResult={alignResult}
							resetFeedback={resetFeedback}
						/>
					)}
				</div>
			</div>
		);
	}
);

ChartContainer.propTypes = propTypes;
ChartContainer.defaultProps = defaultProps;

export default ChartContainer;
