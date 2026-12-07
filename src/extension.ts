import * as vscode from "vscode";

let snowTimer: NodeJS.Timeout | undefined;
let isSnowing = false;

interface Snowball {
  x: number; // 0 to 100 (vw)
  y: number; // -2 to 102 (vh)
  size: number;
  speed: number; // vh per frame
  swayOffset: number;
  opacity: number;
}

export function activate(context: vscode.ExtensionContext) {
  const snowDecoration = vscode.window.createTextEditorDecorationType({});

  const balls: Snowball[] = Array.from({ length: 45 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 3,
    speed: Math.random() * 0.35 + 0.18,
    swayOffset: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.45 + 0.25,
  }));

  let tick = 0;

  const isNightfallActive = () => {
    const currentTheme = vscode.workspace
      .getConfiguration("workbench")
      .get<string>("colorTheme");
    return Boolean(currentTheme && currentTheme.startsWith("Nightfall"));
  };

  const renderSnow = (editor: vscode.TextEditor) => {
    const ranges = editor.visibleRanges;
    if (!ranges.length) {
      return;
    }

    // Map each particle into the visible ranges, skipping folded lines.
    const count = ranges.reduce((sum, r) => sum + r.end.line - r.start.line + 1, 0);
    const wholeFileFits = ranges.length === 1 && count === editor.document.lineCount;
    const decorations: vscode.DecorationOptions[] = [];
    for (const ball of balls) {
      if (ball.y < 0 || ball.y >= 100) {
        continue;
      }
      const row = ball.y * count / 100;
      let remaining = Math.floor(row);
      let anchor = ranges[0].start;
      let top = `${ball.y.toFixed(2)}vh`;
      if (!wholeFileFits) {
        for (const range of ranges) {
          const length = range.end.line - range.start.line + 1;
          if (remaining < length) {
            anchor = remaining === 0 ? range.start : new vscode.Position(range.start.line + remaining, 0);
            break;
          }
          remaining -= length;
        }
        top = `${((row % 1) * 100).toFixed(1)}%`;
      }

      const left = ball.x + Math.sin(tick + ball.swayOffset) * 1.5;
      decorations.push({
        range: new vscode.Range(anchor, anchor),
        renderOptions: {
          before: {
            contentText: "",
            width: `${ball.size}px`,
            height: `${ball.size}px`,
            backgroundColor: `rgba(186, 230, 253, ${ball.opacity})`,
            textDecoration: `none; position: absolute; border-radius: 50%; left: ${left.toFixed(2)}vw; top: ${top}; pointer-events: none; z-index: 9999; box-shadow: 0 0 ${ball.size + 4}px rgba(125, 211, 252, 0.55);`,
          },
        },
      });
    }
    editor.setDecorations(snowDecoration, decorations);
  };

  const startSnow = () => {
    if (snowTimer) {
      return;
    }
    isSnowing = true;
    snowTimer = setInterval(() => {
      if (!vscode.window.state.focused || !vscode.window.visibleTextEditors.length) {
        return;
      }
      tick += 0.05;
      for (const ball of balls) {
        ball.y += ball.speed;
        if (ball.y > 102) {
          ball.y = -2;
          ball.x = Math.random() * 100;
        }
      }
      vscode.window.visibleTextEditors.forEach(renderSnow);
    }, 33);
  };

  const scrollListener = vscode.window.onDidChangeTextEditorVisibleRanges(({ textEditor }) => {
    if (isSnowing) {
      renderSnow(textEditor);
    }
  });

  const stopSnow = () => {
    isSnowing = false;
    if (snowTimer) {
      clearInterval(snowTimer);
      snowTimer = undefined;
    }
    for (const editor of vscode.window.visibleTextEditors) {
      editor.setDecorations(snowDecoration, []);
    }
  };

  if (isNightfallActive()) {
    startSnow();
  }

  const themeListener = vscode.workspace.onDidChangeConfiguration((e) => {
    if (e.affectsConfiguration("workbench.colorTheme")) {
      if (isNightfallActive()) {
        startSnow();
      } else {
        stopSnow();
      }
    }
  });

  const toggleCmd = vscode.commands.registerCommand(
    "nightfall.toggleSnow",
    () => {
      if (isSnowing) {
        stopSnow();
        vscode.window.showInformationMessage("Nightfall Snow: OFF");
      } else {
        startSnow();
        vscode.window.showInformationMessage("Nightfall Snow: ON ❄");
      }
    },
  );

  context.subscriptions.push(toggleCmd, themeListener, scrollListener, snowDecoration);
}

export function deactivate() {
  if (snowTimer) {
    clearInterval(snowTimer);
  }
}
