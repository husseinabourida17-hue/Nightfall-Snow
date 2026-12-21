# ❄️ Nightfall Snow — Midnight Dark Theme & Falling Snow for VS Code

**Nightfall Snow** is a sleek, high-contrast winter dark theme for Visual Studio Code featuring two carefully tuned dark background variants and smooth, toggleable falling snow right inside your editor.

Designed for long coding sessions in **TypeScript, React, Next.js, Node.js, and C++**, Nightfall Snow pairs midnight indigo with lavender keywords, pastel blue functions and mint strings. The OLED variant retains its original syntax colors on pure black.

---

## ✨ Features

- **🎨 Two Curated Dark Variants:**
  - **Nightfall Snow** — Midnight indigo (`#191b34`) for a calm, low-strain coding environment.
  - **Nightfall Snow-OLED** — True `#000000` pitch-black background built for OLED displays and maximum contrast.
- **❄️ Smooth Falling Snow:** Gently drifting, softly glowing snowballs rendered at 30 FPS with minimal CPU and RAM usage.
- **⚡ Lightweight & Fast:** Bundled with `esbuild` so your editor stays snappy.

---

## 🚀 Getting Started

### 1. Activate the Theme

1. Open the Command Palette (`Ctrl + Shift + P` on Windows/Linux, `Cmd + Shift + P` on macOS).
2. Search for **Preferences: Color Theme** (`Ctrl + K Ctrl + T`).
3. Select **Nightfall Snow** or **Nightfall Snow-OLED**.

### 2. Toggle Falling Snow

Falling snow starts automatically when a **Nightfall Snow** theme is active. You can turn it on or off anytime:

1. Open the Command Palette (`Ctrl + Shift + P` / `Cmd + Shift + P`).
2. Run **`Nightfall: Toggle Falling Snow`**.

---

## 🎨 Color Palette

| Role                      | Color              | Hex       |
| :------------------------ | :----------------- | :-------- |
| **Background (Midnight)** | Deep Midnight Blue | `#191b34` |
| **Background (OLED)**     | True Pitch Black   | `#000000` |
| **Functions & Accents**   | Frost Sky Blue     | `#87cfff` |
| **Types & Classes**       | Ice Cyan           | `#79dfeb` |
| **Keywords**              | Winter Lavender    | `#c2adff` |
| **Strings**               | Mint Frost         | `#92dec3` |
| **Numbers & Constants**   | Warm Amber         | `#ffce8a` |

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
