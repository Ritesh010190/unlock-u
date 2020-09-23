import React, { Fragment } from 'react';
import T from 'prop-types';

export let BASE_MARGIN = 100;

export default class ForeignObjectElement extends React.PureComponent {
	render() {
		const {
			nodeData,
			nodeSize,
			render,
			foreignObjectWrapper,
			handleOnClick,
			handleToggle,
			handleDeleteOrganization,
		} = this.props;
		const x = nodeSize.x / 2;
		const y = nodeData.parentId === 0 ? nodeSize.y / 2 + 50 : nodeSize.y / 2 - 25;
		const height = nodeData.parentId === 0 ? nodeSize.y - BASE_MARGIN : nodeSize.y / 2;
		console.log(height, nodeData);
		return (
			<Fragment>
				<foreignObject width={nodeSize.x} height={height} {...foreignObjectWrapper}>
					{React.cloneElement(render, { nodeData, handleToggle, handleDeleteOrganization })}
				</foreignObject>
				{nodeData['_children'] && nodeData['_children'].length > 0 && (
					<g
						fill='none'
						transform={`translate(${x},${y})`}
						width={10}
						height={10}
						onClick={handleOnClick}
						opacity='0.5'
					>
						<circle r='9' fill='#39A3FA' stroke='white' />
						{nodeData['_collapsed'] ? (
							<text
								stroke='white'
								transform='translate(-3.5, 4.5)'
								class='minus'
								style={{ fontSize: '15px', fontFamily: 'lighter' }}
							>
								+
							</text>
						) : (
							<text
								stroke='white'
								transform='translate(-2.5, 3.5)'
								class='minus'
								style={{ fontSize: '15px', fontFamily: 'lighter' }}
							>
								-
							</text>
						)}
						}
					</g>
				)}
			</Fragment>
		);
	}
}

ForeignObjectElement.defaultProps = {
	foreignObjectWrapper: {},
};

ForeignObjectElement.propTypes = {
	render: T.oneOfType([T.element, T.node]).isRequired,
	nodeData: T.object.isRequired,
	nodeSize: T.shape({
		x: T.number,
		y: T.number,
	}).isRequired,
	foreignObjectWrapper: T.object,
	handleOnClick: T.func,
};
