// module.exports = onParentClick;

import collapse from '../utils/collapse';
import plusIcon from '../../assets/plusIcon.svg';
import minusIcon from '../../assets/minusIcon.svg';

export default function onOkrClick(configOnClick, children, record) {
	const { event } = configOnClick;
	event && event.preventDefault();

	const { loadConfig } = configOnClick;
	const config = loadConfig();
	const { loadOKR } = config;
	console.log('in here', configOnClick, children);

	const result = loadOKR(record);
	const handler = handleResult(config, record, children);

	// Check if the result is a promise and render the children
	if (result.then) {
		return result.then(handler);
	} else {
		return handler(result);
	}
}

function handleResult(config, record, datum) {
	const { tree, render } = config;

	return (children) => {
		const result = children;

		// Collapse the nested children
		//children.forEach(collapse);
		result.hasParent = false;
		result.hasChild = false;
		result.children = [];
		result._children = [];

		render({
			...config,
			treeData: { ...result },
			sourceNode: result,
		});
		// Pass in the newly rendered datum as the sourceNode
		// which tells the child nodes where to animate in from
	};
}
