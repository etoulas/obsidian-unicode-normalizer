# Unicode Text Normalizer

An Obsidian plugin that converts Unicode mathematical characters (bold, italic, script, fraktur, etc.) back to regular ASCII text.

## Purpose

This plugin addresses the common issue of accidentally pasting or importing text with Unicode mathematical styling characters. The motivation for this plugin came from saving social media posts (particularly from LinkedIn) to an Obsidian vault, where these styled Unicode characters are frequently used but cause problems with searching, formatting, and text processing.

These characters look similar to regular text but are actually different Unicode codepoints, making them difficult to search for and process consistently.

For example:
- `𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰` → `Strategic`
- `𝒎𝒂𝒕𝒉𝒆𝒎𝒂𝒕𝒊𝒄𝒂𝒍` → `mathematical`
- `𝟏𝟐𝟑𝟒𝟓` → `12345`

## Supported Unicode Styles

The plugin handles 13 different mathematical Unicode character styles:

- **Mathematical Bold** (𝐀-𝐳, 𝟎-𝟗)
- **Mathematical Italic** (𝐴-𝑧)
- **Mathematical Bold Italic** (𝑨-𝒛)
- **Mathematical Script** (𝒜-𝓏)
- **Mathematical Bold Script** (𝓐-𝔃)
- **Mathematical Fraktur** (𝔄-𝔷)
- **Mathematical Double-struck** (𝔸-𝕫, 𝟘-𝟡)
- **Mathematical Bold Fraktur** (𝖆-𝖟)
- **Mathematical Sans-serif** (𝖠-𝗓, 𝟢-𝟫)
- **Mathematical Sans-serif Bold** (𝗔-𝘇, 𝟬-𝟵)
- **Mathematical Sans-serif Italic** (𝘈-𝘻)
- **Mathematical Sans-serif Bold Italic** (𝘼-𝙯)
- **Mathematical Monospace** (𝙰-𝚣, 𝟶-𝟿)

## Usage

### Commands

The plugin provides three commands accessible via the Command Palette (`Ctrl/Cmd + P`):

1. **Normalize Selected Text** - Converts only the currently selected text
2. **Normalize Entire Document** - Converts all Unicode mathematical characters in the current document
3. **Preview Normalization** - Shows a before/after comparison modal for the selected text or entire document

### How to Use

1. **For Selected Text**:
   - Select the text containing Unicode mathematical characters
   - Open Command Palette (`Ctrl/Cmd + P`)
   - Run "Normalize Selected Text"

2. **For Entire Document**:
   - Open Command Palette (`Ctrl/Cmd + P`)
   - Run "Normalize Entire Document"

3. **To Preview Changes**:
   - Select text or position cursor in document
   - Open Command Palette (`Ctrl/Cmd + P`)
   - Run "Preview Normalization"
   - Review changes in the modal dialog
   - Click "Apply" to confirm or "Cancel" to abort

### Settings

Access plugin settings via Settings → Community Plugins → Unicode Text Normalizer:

- **Show Notifications**: Toggle completion notifications on/off
- **Process Entire Document by Default**: Set default scope for preview command

## Installation

1. Download the plugin files (`main.js`, `manifest.json`)
2. Create a folder named `unicode-text-normalizer` in your vault's `.obsidian/plugins/` directory
3. Place the plugin files in this folder
4. Restart Obsidian or reload plugins
5. Enable the plugin in Settings → Community Plugins

## Technical Details

- **Target Unicode Block**: Mathematical Alphanumeric Symbols (U+1D400–U+1D7FF)
- **Performance**: Optimized for large documents with efficient regex processing
- **Safety**: Non-destructive operations with Obsidian's built-in undo support
- **Dependencies**: None - pure Obsidian plugin

## License

This plugin is open source and available under the MIT License.