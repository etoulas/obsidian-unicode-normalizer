export class Plugin {
  app: any;
  manifest: any;

  constructor(app: any, manifest: any) {
    this.app = app;
    this.manifest = manifest;
  }

  addCommand(_command: any) {}
  addSettingTab(_tab: any) {}
  async loadData() { return {}; }
  async saveData(_data: any) {}
}

export class Modal {
  app: any;
  contentEl: any = {
    createEl: jest.fn().mockReturnValue({
      style: { cssText: '' },
      onclick: null
    }),
    empty: jest.fn()
  };

  constructor(app: any) {
    this.app = app;
  }

  open() {}
  close() {}
  onOpen() {}
  onClose() {}
}

export class PluginSettingTab {
  app: any;
  plugin: any;
  containerEl: any = {
    empty: jest.fn(),
    createEl: jest.fn().mockReturnValue({
      style: { cssText: '' }
    })
  };

  constructor(app: any, plugin: any) {
    this.app = app;
    this.plugin = plugin;
  }

  display() {}
}

export class Notice {
  constructor(_message: string) {}
}

export class Setting {
  constructor(_containerEl: any) {}

  setName(_name: string) { return this; }
  setDesc(_desc: string) { return this; }
  addToggle(_callback: any) { return this; }
}

export class MarkdownView {
  editor: any = {};
}

export interface App {
  workspace: {
    getActiveViewOfType: jest.Mock;
  };
}

export interface Editor {
  getSelection(): string;
  getValue(): string;
  replaceSelection(text: string): void;
  setValue(text: string): void;
}