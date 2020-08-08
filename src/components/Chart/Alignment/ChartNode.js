import React, { useState, useRef, useEffect, Fragment } from 'react';
import PropTypes from 'prop-types';
import { dragNodeService, selectNodeService } from './service';
import './ChartNode.scss';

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
	childrenCollapsed,
	getChildOrParent,
}) => {
	const node = useRef();
	const [isChildrenCollapsed, setIsChildrenCollapsed] = useState(childrenCollapsed);
	const [topEdgeExpanded, setTopEdgeExpanded] = useState();
	const [bottomEdgeExpanded, setBottomEdgeExpanded] = useState();

	const nodeClass = ['oc-node', isChildrenCollapsed ? 'isChildrenCollapsed' : ''].filter((item) => item).join(' ');

	const addArrows = (e) => {
		const node = e.target.closest('li');
		try {
			const parent = node.parentNode.closest('li');
			const isAncestorsCollapsed = node && parent ? parent.firstChild.classList.contains('hidden') : undefined;

			setTopEdgeExpanded(!isAncestorsCollapsed);
			setBottomEdgeExpanded(!isChildrenCollapsed);
		} catch (e) {
			console.error(e);
		}
	};

	const removeArrows = () => {
		setTopEdgeExpanded(undefined);
		setBottomEdgeExpanded(undefined);
	};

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

	const topEdgeClickHandler = (e) => {
		e.stopPropagation();
		setTopEdgeExpanded(!topEdgeExpanded);
		toggleAncestors(e.target.closest('li'));
	};

	const bottomEdgeClickHandler = (e) => {
		e.stopPropagation();
		setIsChildrenCollapsed(!isChildrenCollapsed);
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
		dragNodeService.sendDragInfo(id);
	};

	const clickNodeHandler = (event) => {
		if (onClickNode) {
			onClickNode(datasource);
		}

		selectNodeService.sendSelectedNodeInfo(datasource.id);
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
		dragNodeService.clearDragInfo();
	};

	const dropHandler = (event) => {
		if (!event.currentTarget.classList.contains('allowedDrop')) {
			return;
		}
		dragNodeService.clearDragInfo();
		changeHierarchy(JSON.parse(event.dataTransfer.getData('text/plain')), event.currentTarget.id);
	};

	return (
		<li className='oc-hierarchy'>
			<div
				ref={node}
				id={datasource.id}
				className={nodeClass}
				draggable={draggable ? 'true' : undefined}
				onClick={clickNodeHandler}
				onDragStart={dragstartHandler}
				onDragOver={dragoverHandler}
				onDragEnd={dragendHandler}
				onDrop={dropHandler}
				onMouseEnter={addArrows}
				onMouseLeave={removeArrows}
			>
				{NodeTemplate && <NodeTemplate nodeData={datasource} />}
				{collapsible && datasource.relationship && datasource.relationship.charAt(0) === '1' && (
					<i
						className={`oc-edge verticalEdge topEdge oci ${
							topEdgeExpanded === undefined ? '' : topEdgeExpanded ? 'oci-chevron-down' : 'oci-chevron-up'
						}`}
						onClick={topEdgeClickHandler}
					/>
				)}
				{collapsible && datasource.relationship && datasource.relationship.charAt(2) === '1' && (
					<i
						className={`oc-edge verticalEdge bottomEdge oci ${
							bottomEdgeExpanded === undefined ? '' : bottomEdgeExpanded ? 'oci-chevron-up' : 'oci-chevron-down'
						}`}
						onClick={(e) => bottomEdgeClickHandler(e)}
					/>
				)}
			</div>
			{datasource.children && datasource.children.length > 0 && (
				<ul className={isChildrenCollapsed ? 'hidden' : ''}>
					{datasource.children.map((node) => (
						<ChartNode
							datasource={node}
							NodeTemplate={NodeTemplate}
							id={node.id}
							key={node.id}
							draggable={draggable}
							collapsible={collapsible}
							multipleSelect={multipleSelect}
							changeHierarchy={changeHierarchy}
							onClickNode={onClickNode}
							childrenCollapsed={childrenCollapsed}
							getChildOrParent={getChildOrParent}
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
