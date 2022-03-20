import { render } from 'react-dom';
import './tribute.css';
import * as React from 'react';
import {
	RichTextEditorComponent,
	HtmlEditor,
	Inject,
	Toolbar,
	QuickToolbar,
	Image,
	Link,
} from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';
import Tribute from 'tributejs';

export class RichTextWithTagging extends SampleBase {
	onCreate() {
		var tribute = new Tribute({
			values: (text, cb) => {
				this.remoteSearch(text, (users) => cb(users));
			},
			lookup: 'name',
			selectTemplate: function (item) {
				return (
					'<span contenteditable="false" id= "user-id-' + item.original.key + '">@' + item.original.value + '</span>'
				);
			},
		});
		tribute.attach(this.rteObj.inputElement);
	}

	remoteSearch = async (text, cb) => {
		if (text.length > 3) {
			let resp;
			resp = await this.props.globalSearchAPIWithTeam(text, 1, 15, 0);
			let entityList = resp.data.entityList;
			if (entityList) {
				entityList = entityList.map((data) => {
					return {
						...data,
						key: data.employeeId,
						name: data.firstName + ' ' + data.lastName,
						value: data.firstName + data.lastName,
					};
				});
				cb(entityList);
			} else {
				cb([]);
			}
			console.log(entityList);
		}
	};

	actionBeginEvent(args) {
		if (args.requestType === 'EnterAction') {
			args.cancel = true;
		}
	}

	render() {
		return (
			<div className='control-pane'>
				<div className='control-section' id='rteImage'>
					<div className='content-wrapper'>
						<RichTextEditorComponent
							id='defaultRTE'
							ref={(richtexteditor) => {
								this.rteObj = richtexteditor;
							}}
							placeholder='Type @ to get the employee list with their email IDs.'
							created={this.onCreate.bind(this)}
							actionBegin={this.actionBeginEvent.bind(this)}
						>
							<Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar]} />
						</RichTextEditorComponent>
					</div>
				</div>
			</div>
		);
	}
}
