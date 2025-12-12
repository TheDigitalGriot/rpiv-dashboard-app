# RPIV Dashboard

Windows desktop dashboard for the RPIV workflow — a structured approach to AI-assisted development. Track phases, monitor context, reference commands.

![RPIV Dashboard](https://img.shields.io/badge/RPIV-Dashboard-8b5cf6?style=for-the-badge)
![Tauri](https://img.shields.io/badge/Tauri-2.0-24C8DB?style=for-the-badge&logo=tauri)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)

## Features

- **Interactive Workflow Visualization** — Navigate the 4 phases (Research → Plan → Implement → Validate)
- **Context Meter** — Monitor context usage with color-coded thresholds
- **Command Reference** — All slash commands with copyable examples
- **Agent Directory** — Specialized agents for research and planning
- **Project Structure Guide** — Directory templates and CLAUDE.md examples
- **Decision Matrix** — Know when to use full RPIV vs. abbreviated workflows

## Prerequisites

### 1. Install Rust

**Windows (recommended):**
```powershell
winget install Rustlang.Rust.MSVC
```

**Or download from:** https://rustup.rs

After installation, restart your terminal and verify:
```bash
rustc --version
cargo --version
```

### 2. Install Node.js (LTS)

**Windows:**
```powershell
winget install OpenJS.NodeJS.LTS
```

**Or download from:** https://nodejs.org

Verify:
```bash
node --version
npm --version
```

### 3. Install Windows Build Tools

Tauri requires some Windows-specific build tools. If you installed Rust via `rustup` with the MSVC toolchain, you should be good. Otherwise, install:

```powershell
# Visual Studio Build Tools (C++ workload)
winget install Microsoft.VisualStudio.2022.BuildTools
```

Or install Visual Studio 2022 with the "Desktop development with C++" workload.

### 4. Install WebView2

Windows 10 (1803+) and Windows 11 have WebView2 pre-installed. If not:
```powershell
winget install Microsoft.EdgeWebView2Runtime
```

## Quick Start

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/yourusername/rpiv-dashboard.git
cd rpiv-dashboard
npm install
```

### 2. Generate App Icons

Before building, you need to generate icons. You can use the Tauri CLI:

```bash
# Create a 1024x1024 PNG icon first, then:
npm run tauri icon path/to/your-icon.png
```

Or manually place icons in `src-tauri/icons/`:
- `32x32.png`
- `128x128.png`
- `128x128@2x.png`
- `icon.ico` (Windows)
- `icon.icns` (macOS, optional)

**Quick placeholder (for testing):**
```bash
# Skip icons temporarily by removing the icon lines from tauri.conf.json
```

### 3. Development Mode

```bash
npm run tauri dev
```

This starts:
- Vite dev server on http://localhost:1420
- Tauri app window with hot-reload

### 4. Build for Production

```bash
npm run tauri build
```

Output locations:
- **MSI Installer:** `src-tauri/target/release/bundle/msi/RPIV Dashboard_1.0.0_x64_en-US.msi`
- **NSIS Installer:** `src-tauri/target/release/bundle/nsis/RPIV Dashboard_1.0.0_x64-setup.exe`
- **Standalone EXE:** `src-tauri/target/release/rpiv-dashboard.exe`

## Project Structure

```
rpiv-dashboard/
├── src/                    # React frontend
│   ├── App.jsx             # Main dashboard component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── src-tauri/              # Tauri/Rust backend
│   ├── src/
│   │   ├── main.rs         # Rust entry point
│   │   └── lib.rs          # Core app logic
│   ├── icons/              # App icons
│   ├── tauri.conf.json     # Tauri configuration
│   ├── Cargo.toml          # Rust dependencies
│   └── build.rs            # Build script
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
└── package.json            # Node dependencies
```

## Configuration

### Window Settings (`src-tauri/tauri.conf.json`)

```json
{
  "app": {
    "windows": [
      {
        "title": "RPIV Dashboard",
        "width": 1200,
        "height": 800,
        "minWidth": 900,
        "minHeight": 600,
        "center": true,
        "resizable": true
      }
    ]
  }
}
```

### Bundle Settings

The app is configured to generate:
- **MSI** — Standard Windows installer
- **NSIS** — Alternative installer with more options

To change, edit `bundle.targets` in `tauri.conf.json`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server only |
| `npm run build` | Build frontend only |
| `npm run tauri dev` | Development mode with hot-reload |
| `npm run tauri build` | Production build |
| `npm run tauri icon <path>` | Generate icons from source image |

## Troubleshooting

### "cargo: command not found"
Restart your terminal after installing Rust, or add to PATH:
```powershell
$env:Path += ";$env:USERPROFILE\.cargo\bin"
```

### Build fails with linker errors
Install Visual Studio Build Tools with C++ workload.

### WebView2 errors
Install/update WebView2 runtime:
```powershell
winget install Microsoft.EdgeWebView2Runtime
```

### Slow first build
The first build compiles all Rust dependencies (~2-5 min). Subsequent builds are much faster.

### Icons not found
Either generate icons with `npm run tauri icon` or temporarily remove the `icon` array from `tauri.conf.json` for testing.

## Customization

### Adding Tauri Commands

In `src-tauri/src/lib.rs`:
```rust
#[tauri::command]
fn my_command(arg: String) -> String {
    format!("Result: {}", arg)
}

// Add to invoke_handler:
.invoke_handler(tauri::generate_handler![greet, my_command])
```

Call from React:
```javascript
import { invoke } from '@tauri-apps/api/core';
const result = await invoke('my_command', { arg: 'test' });
```

### System Tray (Optional)

Add to `tauri.conf.json`:
```json
{
  "app": {
    "trayIcon": {
      "iconPath": "icons/icon.png",
      "iconAsTemplate": true
    }
  }
}
```

## Credits

- **RPIV Workflow** — Inspired by [HumanLayer](https://humanlayer.dev)
- **Built with** — [Tauri](https://tauri.app), [React](https://react.dev), [Vite](https://vitejs.dev)
- **Icons** — [Lucide](https://lucide.dev)

## License

MIT License — see [LICENSE](LICENSE) for details.
