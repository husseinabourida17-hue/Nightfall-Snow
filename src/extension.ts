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

  const startSnow = () => {
    if (snowTimer) {
      return;
    }
    isSnowing = true;

    snowTimer = setInterval(() => {
      if (!vscode.window.state.focused) {
        return;
      }

      const editors = vscode.window.visibleTextEditors;
      if (editors.length === 0) {
        return;
      }

      tick += 0.05;

      const computedBalls = balls.map((b) => {
        b.y += b.speed;
        if (b.y > 102) {
          b.y = -2;
          b.x = Math.random() * 100;
        }
        const swayX = b.x + Math.sin(tick + b.swayOffset) * 1.5;
        return { ...b, swayX };
      });

      for (const editor of editors) {
        const visibleRange = editor.visibleRanges[0];
        if (!visibleRange) {
          continue;
        }

        const anchorPos = new vscode.Position(visibleRange.start.line, 0);

        const decorations: vscode.DecorationOptions[] = computedBalls.map(
          (b) => ({
            range: new vscode.Range(anchorPos, anchorPos),
            renderOptions: {
              before: {
                contentText: "",
                width: `${b.size}px`,
                height: `${b.size}px`,
                backgroundColor: `rgba(186, 230, 253, ${b.opacity})`,
                borderRadius: "50%",
                textDecoration: `none; position: fixed; left: ${b.swayX.toFixed(2)}vw; top: ${b.y.toFixed(2)}vh; pointer-events: none; z-index: 9999; box-shadow: 0 0 ${b.size + 4}px rgba(125, 211, 252, 0.55);`,
              },
            },
          }),
        );

        editor.setDecorations(snowDecoration, decorations);
      }
    }, 33);
  };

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

  context.subscriptions.push(toggleCmd, themeListener, snowDecoration);
}

export function deactivate() {
  if (snowTimer) {
    clearInterval(snowTimer);
  }
}
