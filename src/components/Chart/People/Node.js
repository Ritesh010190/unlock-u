import React, { useState, useRef, useEffect, Fragment } from 'react';
import PropTypes from 'prop-types';
import { dragNodeService, selectNodeService } from './service';
import './node.scss';

const propTypes = {
	datasource: PropTypes.object,
	NodeTemplate: PropTypes.elementType,
	draggable: PropTypes.bool,
	collapsible: PropTypes.bool,
	multipleSelect: PropTypes.bool,
	changeHierarchy: PropTypes.func,
	onClickNode: PropTypes.func,
};

const defaultProps = {
	draggable: false,
	collapsible: true,
	multipleSelect: false,
};

const ChartNode = ({
	datasource,
	NodeTemplate,
	draggable,
	collapsible,
	multipleSelect,
	changeHierarchy,
	onClickNode,
	className,
	childrenCollapsed,
	updateChart,
	handleToggle,
}) => {
	const node = useRef();
	const [isChildrenCollapsed, setIsChildrenCollapsed] = useState(1);
	const [bottomEdgeExpanded, setBottomEdgeExpanded] = useState(false);

	const nodeClass = ['oc-node', isChildrenCollapsed ? 'isChildrenCollapsed' : '', className]
		.filter((item) => item)
		.join(' ');

	const toggleAncestors = (actionNode) => {
		let node = actionNode.parentNode.closest('li');
		if (!node) return;
		const isAncestorsCollapsed = node.firstChild.classList.contains('hidden');
		if (isAncestorsCollapsed) {
			actionNode.classList.remove('isAncestorsCollapsed');
			node.firstChild.classList.remove('hidden');
		} else {
			const isSiblingsCollapsed = Array.from(actionNode.parentNode.children).some((item) =>
				item.classList.contains('hidden')
			);
			if (!isSiblingsCollapsed) {
				toggleSiblings(actionNode);
			}
			actionNode.classList.add(
				...('isAncestorsCollapsed' + (isSiblingsCollapsed ? '' : ' isSiblingsCollapsed')).split(' ')
			);
			node.firstChild.classList.add('hidden');
			if (node.parentNode.closest('li') && !node.parentNode.closest('li').firstChild.classList.contains('hidden')) {
				toggleAncestors(node);
			}
		}
	};

	const bottomEdgeClickHandler = (e, datasource) => {
		updateChart();
		e.stopPropagation();
		if (!bottomEdgeExpanded) {
			setIsChildrenCollapsed(datasource.alignLevel + 1);
		} else {
			setIsChildrenCollapsed(datasource.alignLevel);
		}
		setBottomEdgeExpanded(!bottomEdgeExpanded);
	};

	const toggleSiblings = (actionNode) => {
		let node = actionNode.previousSibling;
		const isSiblingsCollapsed = Array.from(actionNode.parentNode.children).some((item) =>
			item.classList.contains('hidden')
		);
		actionNode.classList.toggle('isSiblingsCollapsed', !isSiblingsCollapsed);
		while (node) {
			if (isSiblingsCollapsed) {
				node.classList.remove('hidden');
			} else {
				node.classList.add('hidden');
			}
			node = node.previousSibling;
		}
		node = actionNode.nextSibling;
		while (node) {
			if (isSiblingsCollapsed) {
				node.classList.remove('hidden');
			} else {
				node.classList.add('hidden');
			}
			node = node.nextSibling;
		}
		const isAncestorsCollapsed = actionNode.parentNode.closest('li').firstChild.classList.contains('hidden');
		if (isAncestorsCollapsed) {
			toggleAncestors(actionNode);
		}
	};

	const filterAllowedDropNodes = (id) => {
		// dragNodeService.sendDragInfo(id);
	};

	const clickNodeHandler = (event) => {
		event.preventDefault();
		event.stopPropagation();
		if (onClickNode) {
			onClickNode(datasource);
		}

		// selectNodeService.sendSelectedNodeInfo(datasource.employeeId);
	};

	const dragstartHandler = (event) => {
		const copyDS = { ...datasource };
		delete copyDS.relationship;
		event.dataTransfer.setData('text/plain', JSON.stringify(copyDS));
		// highlight all potential drop targets
		filterAllowedDropNodes(node.current.id);
	};

	const dragoverHandler = (event) => {
		// prevent default to allow drop
		event.preventDefault();
	};

	const dragendHandler = () => {
		// reset background of all potential drop targets
		// 	dragNodeService.clearDragInfo();
	};

	const dropHandler = (event) => {
		if (!event.currentTarget.classList.contains('allowedDrop')) {
			return;
		}
		//	dragNodeService.clearDragInfo();
		changeHierarchy(JSON.parse(event.dataTransfer.getData('text/plain')), event.currentTarget.id);
	};

	return (
		<li className='oc-hierarchy'>
			<div
				ref={node}
				id={datasource.employeeId}
				className={nodeClass}
				draggable={draggable ? 'true' : undefined}
				onClick={clickNodeHandler}
				onDragStart={dragstartHandler}
				onDragOver={dragoverHandler}
				onDragEnd={dragendHandler}
				onDrop={dropHandler}
			>
				{NodeTemplate ? (
					<NodeTemplate nodeData={datasource} handleToggle={handleToggle} />
				) : (
					<Fragment>
						<div className='oc-heading'>
							{datasource.relationship && datasource.relationship.charAt(2) === '1' && (
								<i className='oci oci-leader oc-symbol' />
							)}
							{datasource.name}
						</div>
						<div className='oc-content'>{datasource.title}</div>
					</Fragment>
				)}
				{collapsible &&
					!datasource.currentUser &&
					datasource.relationship &&
					datasource.relationship.charAt(2) === '1' && (
						<i
							className={`oc-edge verticalEdge bottomEdge oci ${
								bottomEdgeExpanded ? 'oci-chevron-up' : 'oci-chevron-down'
							}`}
							onClick={(e) => bottomEdgeClickHandler(e, datasource)}
						/>
					)}
			</div>
			{datasource.children && datasource.children.length > 0 && (
				<ul
					className={
						datasource.children.findIndex((item) => item.alignLevel > isChildrenCollapsed) > -1 ? 'hidden' : ''
					}
				>
					{datasource.children.map((node) => (
						<ChartNode
							datasource={node}
							NodeTemplate={NodeTemplate}
							id={node.employeeId}
							key={node.employeeId}
							draggable={draggable}
							collapsible={collapsible}
							multipleSelect={multipleSelect}
							changeHierarchy={changeHierarchy}
							onClickNode={onClickNode}
							childrenCollapsed={childrenCollapsed}
							updateChart={updateChart}
							handleToggle={handleToggle}
						/>
					))}
				</ul>
			)}
		</li>
	);
};

ChartNode.propTypes = propTypes;
ChartNode.defaultProps = defaultProps;

export default ChartNode;
