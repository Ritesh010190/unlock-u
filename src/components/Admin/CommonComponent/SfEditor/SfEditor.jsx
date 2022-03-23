import React from 'react';
import {
	HtmlEditor,
	Image,
	Inject,
	Link,
	NodeSelection,
	QuickToolbar,
	RichTextEditorComponent,
	Toolbar,
} from '@syncfusion/ej2-react-richtexteditor';
import { toolbarDefaultSettings, smileys, animals } from './SfEditorEnum';
import { TabComponent, TabItemDirective, TabItemsDirective } from '@syncfusion/ej2-react-navigations';
import { DialogComponent } from '@syncfusion/ej2-react-popups';
import { SampleBase } from './sample-base';
import '../../../../../node_modules/@syncfusion/ej2-icons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-splitbuttons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-inputs/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-lists/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-navigations/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-popups/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-richtexteditor/styles/material.css';
import Tribute from 'tributejs';

export default class SfEditor extends SampleBase {
	constructor(props) {
		super(props);
		this.selection = new NodeSelection();
		this.header = 'Insert Emoticons';
		this.target = this.rteSectionEle;
		this.height = 'auto';
		this.rteSectionEle = null;
		this.rteSectionRef = (element) => {
			this.rteSectionEle = element;
		};
	}
	onCreate() {
		this.customBtn = document.getElementById('custom_tbar');
		if (this.customBtn) {
			this.customBtn.onclick = (e) => {
				e.preventDefault();
				this.rteObj.contentModule.getEditPanel().focus();
				this.dialogObj.element.style.display = '';
				this.range = this.selection.getRange(document);
				this.saveSelection = this.selection.save(this.range, document);
				this.dialogObj.content = this.tabObj.element;
				this.dialogObj.show();
			};
		}
		console.log(this.props.enableTagging);
		if (this.props.enableTagging) {
			var tribute = new Tribute({
				values: (text, cb) => {
					this.remoteSearch(text, (users) => cb(users));
				},
				lookup: 'name',
				selectTemplate: function (item) {
					return (
						'<span class="tagged-name" contenteditable="false" id= "user-id-' +
						item.original.key +
						'">@' +
						item.original.value +
						'</span>'
					);
				},
				menuItemTemplate: function (item) {
					return (
						'<div class="avatar-default"><img src="https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/18529316-c242-4e7c-9e03-aa7a2ecaf0ca.jpg" /></div><div class="search-user-info">' +
						item.string +
						'<p class="email-text">smrita.gupta@infoprolearning.com</p></div>'
					);
				},
			});
			tribute.attach(this.rteObj.inputElement);
		}
	}
	dialogCreate() {
		this.dialogCtn = this.tabObj.element;
		this.dialogCtn.onclick = (e) => {
			let activeEle = e.target;
			if (activeEle.classList.contains('char_block')) {
				this.onInsert(activeEle);
			}
		};
	}
	onInsert(activeEle) {
		if (activeEle) {
			if (this.rteObj.formatter.getUndoRedoStack().length === 0) {
				this.rteObj.formatter.saveData();
			}
			this.saveSelection.restore();
			this.rteObj.executeCommand('insertText', activeEle.textContent);
			this.rteObj.formatter.saveData();
			this.rteObj.formatter.enableUndo(this.rteObj);
		}
		this.dialogOverlay();
	}
	dialogOverlay() {
		let activeEle = this.dialogObj.element.querySelector('.char_block.e-active');
		if (activeEle) {
			activeEle.classList.remove('e-active');
		}
		this.dialogObj.hide();
	}
	onOpen() {
		this.tabObj.refresh();
	}
	onCancel() {
		let activeEle = this.element.querySelector('.char_block.e-active');
		if (activeEle) {
			activeEle.classList.remove('e-active');
		}
		this.hide();
	}
	actionCompleteHandler(e) {
		if (e.requestType === 'SourceCode') {
			this.rteObj.getToolbar().querySelector('#custom_tbar').parentElement.classList.add('e-overlay');
		} else if (e.requestType === 'Preview') {
			this.rteObj.getToolbar().querySelector('#custom_tbar').parentElement.classList.remove('e-overlay');
		}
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
		let headerText = [{ text: '&#128578;' }, { text: '&#128053;' }];
		var smileyItems = smileys.map(function (smiley) {
			return (
				<div className='char_block' title={smiley.title} dangerouslySetInnerHTML={{ __html: smiley.content }}></div>
			);
		});
		var animalItems = animals.map(function (animal) {
			return (
				<div className='char_block' title={animal.title} dangerouslySetInnerHTML={{ __html: animal.content }}></div>
			);
		});
		return (
			<div className='control-pane'>
				<div className='control-section e-rte-custom-tbar-section' id='rteCustomTool'>
					<div className='rte-control-section' ref={this.rteSectionRef} id='rteSection'>
						<RichTextEditorComponent
							id='EmotionIconstRTE'
							enabled={!this.props.isDisabled}
							ref={(scope) => {
								this.rteObj = scope;
							}}
							toolbarSettings={toolbarDefaultSettings}
							actionComplete={this.actionCompleteHandler.bind(this)}
							created={this.onCreate.bind(this)}
							value={this.props.value}
							placeholder={this.props.placeholder}
							blur={(data) => {
								this.props.handleEditorChange(data.event.target.innerHTML);
							}}
						>
							<Inject services={[HtmlEditor, Toolbar, Link, Image, QuickToolbar]} />
						</RichTextEditorComponent>
						<DialogComponent
							id='customTbarDlg'
							ref={(scope) => {
								this.dialogObj = scope;
							}}
							overlayClick={this.dialogOverlay.bind(this)}
							header={this.header}
							visible={false}
							showCloseIcon={false}
							width='43%'
							target={'#rteSection'}
							height={this.height}
							open={this.onOpen.bind(this)}
							isModal={true}
						></DialogComponent>
						<div id='tabControl' style={{ display: 'none' }}>
							<TabComponent
								id='defaultTab'
								ref={(tab) => {
									this.tabObj = tab;
								}}
								created={this.dialogCreate.bind(this)}
							>
								<TabItemsDirective>
									<TabItemDirective header={headerText[0]} content='#rteEmoticons-smiley' />
									<TabItemDirective header={headerText[1]} content='#rteEmoticons-animal' />
								</TabItemsDirective>
							</TabComponent>
						</div>
						<div id='rteSpecial_char' style={{ display: 'none' }}>
							<div id='rteEmoticons-smiley'>{smileyItems}</div>

							<div id='rteEmoticons-animal'>{animalItems}</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
}
