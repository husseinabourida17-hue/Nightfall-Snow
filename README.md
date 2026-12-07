# ❄️ Nightfall — Midnight Dark Theme & Falling Snow for VS Code

**Nightfall** is a sleek, high-contrast winter dark theme for Visual Studio Code featuring two carefully tuned dark background variants and smooth, toggleable falling snow right inside your editor.

Designed for long coding sessions in **TypeScript, React, Next.js, Node.js, and C++**, Nightfall pairs deep midnight tones with crisp icy-cyan, frost-blue, lavender, and warm amber syntax highlights.

---

## ✨ Features

- **🎨 Two Curated Dark Variants:**
  - **Nightfall** — Deep midnight-blue (`#0a0e17`) for a calm, low-strain coding environment.
  - **Nightfall OLED (Pitch Black)** — True `#000000` pitch-black background built for OLED displays and maximum contrast.
- **❄️ Smooth Falling Snow:** Gently drifting, softly glowing snowballs rendered at 30 FPS with minimal CPU and RAM usage.
- **⚡ Lightweight & Fast:** Bundled with `esbuild` so your editor stays snappy.

---

## 🚀 Getting Started

### 1. Activate the Theme

1. Open the Command Palette (`Ctrl + Shift + P` on Windows/Linux, `Cmd + Shift + P` on macOS).
2. Search for **Preferences: Color Theme** (`Ctrl + K Ctrl + T`).
3. Select **Nightfall** or **Nightfall OLED (Pitch Black)**.

### 2. Toggle Falling Snow

Falling snow starts automatically when a **Nightfall** theme is active. You can turn it on or off anytime:

1. Open the Command Palette (`Ctrl + Shift + P` / `Cmd + Shift + P`).
2. Run **`Nightfall: Toggle Falling Snow`**.

---

## 🎨 Color Palette

| Role                      | Color              | Hex       |
| :------------------------ | :----------------- | :-------- |
| **Background (Midnight)** | Deep Midnight Blue | `#0a0e17` |
| **Background (OLED)**     | True Pitch Black   | `#000000` |
| **Functions & Accents**   | Frost Sky Blue     | `#38bdf8` |
| **Types & Classes**       | Ice Cyan           | `#67e8f9` |
| **Keywords**              | Winter Lavender    | `#c084fc` |
| **Strings**               | Mint Frost         | `#6ee7b7` |
| **Numbers & Constants**   | Warm Amber         | `#fbbf24` |

---

## 🛠️ Building from Source

```bash
# Install dependencies
npm install

# Compile TypeScript & bundle with esbuild
npm run compile

# Package into a .vsix file
npx @vscode/vsce package
```

---

## 👤 Author

Created by **Hussein Abourida** - [Portfolio](https://husseinabourida.vercel.app)

---

## 📄 License

This project is licensed under the **MIT License**.
