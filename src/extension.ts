import * as vscode from "vscode";

let snowTimer: NodeJS.Timeout | undefined;
let isSnowing = false;

interface Snowball {
  x: number; // horizontal position in px
  y: number; // vertical position in px
  size: number; // ball diameter in px
  speed: number; // fall speed
  swayOffset: number;
  opacity: number;
}

export function activate(context: vscode.ExtensionContext) {
  const snowDecoration = vscode.window.createTextEditorDecorationType({});

  const balls: Snowball[] = Array.from({ length: 35 }, () => ({
    x: Math.random() * 1400,
    y: Math.random() * 900,
    size: Math.random() * 4 + 3, // 3px to 7px smooth circles
    speed: Math.random() * 3.5 + 1.8,
    swayOffset: Math.random() * Math.PI * 2,
    opacity: Math.random() * 0.45 + 0.25,
  }));

  let tick = 0;

  const startSnow = () => {
    if (snowTimer) {
      return;
    }
    isSnowing = true;

    // ~30 FPS smooth animation loop
    snowTimer = setInterval(() => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }

      const visibleRange = editor.visibleRanges[0];
      if (!visibleRange) {
        return;
      }

      tick += 0.05;
      const anchorPos = new vscode.Position(visibleRange.start.line, 0);

      const decorations: vscode.DecorationOptions[] = balls.map((b) => {
        b.y += b.speed;
        if (b.y > 900) {
          b.y = -10;
          b.x = Math.random() * 1400;
        }

        const swayX = b.x + Math.sin(tick + b.swayOffset) * 18;

        return {
          range: new vscode.Range(anchorPos, anchorPos),
          renderOptions: {
            before: {
              contentText: "",
              width: `${b.size}px`,
              height: `${b.size}px`,
              backgroundColor: `rgba(186, 230, 253, ${b.opacity})`,
              borderRadius: "50%",
              textDecoration: `none; position: fixed; left: ${swayX.toFixed(1)}px; top: ${b.y.toFixed(1)}px; pointer-events: none; z-index: 50; box-shadow: 0 0 ${b.size + 3}px rgba(125, 211, 252, 0.5);`,
            },
          },
        };
      });

      editor.setDecorations(snowDecoration, decorations);
    }, 33);
  };

  const stopSnow = () => {
    isSnowing = false;
    if (snowTimer) {
      clearInterval(snowTimer);
      snowTimer = undefined;
    }
    vscode.window.activeTextEditor?.setDecorations(snowDecoration, []);
  };

  const currentTheme = vscode.workspace
    .getConfiguration("workbench")
    .get<string>("colorTheme");

  if (currentTheme && currentTheme.startsWith("Nightfall")) {
    startSnow();
  }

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

  context.subscriptions.push(toggleCmd, snowDecoration);
}

export function deactivate() {
  if (snowTimer) {
    clearInterval(snowTimer);
  }
}
