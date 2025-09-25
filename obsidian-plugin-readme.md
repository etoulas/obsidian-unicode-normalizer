# Unicode Text Normalizer for Obsidian

A plugin that converts Unicode mathematical characters (like **𝗯𝗼𝗹𝗱**, *𝘪𝘵𝘢𝘭𝘪𝘤*, 𝒮𝒸𝓇𝒾𝓅𝓉, etc.) back to regular text.

## Features

- **Convert selected text**: Normalize only the text you select
- **Convert entire document**: Normalize all Unicode characters in the current document
- **Preview before applying**: See what changes will be made before applying them
- **Supports multiple Unicode styles**:
  - Mathematical Bold (𝐀𝐛𝐜)
  - Mathematical Italic (𝐴𝑏𝑐)
  - Mathematical Bold Italic (𝑨𝒃𝒄)
  - Mathematical Script (𝒜𝒷𝒸)
  - Mathematical Bold Script (𝓐𝓫𝓬)
  - Mathematical Fraktur (𝔄𝔟𝔠)
  - Mathematical Double-struck (𝔸𝕓𝕔)
  - Mathematical Bold Fraktur (𝖆𝖇𝖈)
  - Mathematical Sans-serif (𝖠𝖻𝖼)
  - Mathematical Sans-serif Bold (𝗔𝗯𝗰) ← Your example
  - Mathematical Sans-serif Italic (𝘈𝘣𝘤)
  - Mathematical Sans-serif Bold Italic (𝘼𝙗𝙘)
  - Mathematical Monospace (𝙰𝚋𝚌)

## Installation

### Method 1: Manual Installation (Recommended)

1. Download the plugin files:
   - `main.ts`
   - `manifest.json`
   - `styles.css` (optional, for better styling)

2. Create a new folder in your Obsidian vault:
   ```
   your-vault/.obsidian/plugins/unicode-text-normalizer/
   ```

3. Copy the downloaded files into this folder

4. If you're using the TypeScript file:
   - Install Node.js if you haven't already
   - Run `npm install -g typescript`
   - Compile the TypeScript: `tsc main.ts --target es2018 --module es6 --lib es2018,dom`
   - This will create a `main.js` file

5. Enable the plugin in Obsidian:
   - Go to Settings → Community plugins
   - Turn off "Restricted mode" if it's on
   - Click "Reload plugins"
   - Find "Unicode Text Normalizer" and enable it

### Method 2: Development Setup

If you want to modify the plugin or contribute:

1. Clone or download the plugin files to your vault's plugin directory
2. Install dependencies: `npm install`
3. Build the plugin: `npm run build`
4. Reload plugins in Obsidian

## Usage

### Commands

The plugin adds three commands you can use:

1. **Normalize selected Unicode text**
   - Select the text you want to normalize
   - Use Command Palette (Ctrl/Cmd + P) and search for "Normalize selected"
   - Or assign a hotkey in Settings → Hotkeys

2. **Normalize entire document**
   - Opens the current document
   - Use Command Palette and search for "Normalize entire"
   - Or assign a hotkey

3. **Preview Unicode normalization**
   - Select text or leave nothing selected (will preview entire document)
   - Use Command Palette and search for "Preview"
   - Shows a modal with before/after comparison
   - Choose to apply or cancel

### Settings

Access plugin settings through Settings → Community plugins → Unicode Text Normalizer:

- **Show notifications**: Toggle whether to show success/info messages
- **View supported styles**: See all the Unicode styles the plugin can normalize

## Examples

**Before:**
```
𝗦𝘁𝗿𝗮𝘁𝗲𝗴𝗶𝗰 𝗥𝗼𝗮𝗱𝗺𝗮𝗽
𝙏𝙝𝙞𝙨 𝙞𝙨 𝙢𝙤𝙣𝙤𝙨𝙥𝙖𝙘𝙚
𝓣𝓱𝓲𝓼 𝓲𝓼 𝓼𝓬𝓻𝓲𝓹𝓽
```

**After:**
```
Strategic Roadmap
This is monospace
This is script
```

## Hotkey Recommendations

For quick access, consider setting up hotkeys:

- `Ctrl+Shift+U` for "Normalize selected Unicode text"
- `Ctrl+Shift+Alt+U` for "Preview Unicode normalization"

## Troubleshooting

### Plugin doesn't appear
- Make sure the plugin files are in the correct directory
- Check that `manifest.json` is properly formatted
- Try reloading plugins in Obsidian settings

### Some characters aren't converted
- The plugin focuses on Mathematical Alphanumeric Symbols (U+1D400–U+1D7FF)
- Other Unicode "styled" characters might not be supported
- Check if the character is in the supported list in settings

### TypeScript compilation errors
- Ensure you have TypeScript installed: `npm install -g typescript`
- Use the correct target: `--target es2018`
- Make sure all dependencies are properly typed

## Contributing

Found a bug or want to add support for more Unicode characters? 

1. Check the Unicode blocks you want to support
2. Add the conversion logic in the `convertUnicodeToRegular` method
3. Update the supported styles list in settings
4. Test thoroughly with various text combinations

## License

This plugin is provided as-is for educational and practical use in Obsidian vaults.