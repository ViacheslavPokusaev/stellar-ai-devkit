# Stellar AI DevKit — плагин (v0.3)

Плагин Claude Code: **spec-driven реализация** с гейтами человека и контекстом из графа **Understand-Anything**. Граф ставится автоматически.

## Навыки
- **implement** — флоу: контекст → ⟡ план → docs → код → 🔁 проверки → ⟡ ревью → PR.
- **context-gather** — контекст напрямую из графа Understand-Anything (+ Context7, коммиты).

## Установка
```
/plugin marketplace add ViacheslavPokusaev/stellar-ai-devkit
/plugin install stellar-ai-devkit
```
→ граф `understand-anything` подтянется автоматически как зависимость (см. `marketplace.json` + `plugin.json` → `dependencies`).

Фоллбэк: SessionStart-хук `hooks/ensure-graph.js` один раз тихо ставит граф даже при прямой установке `.plugin` (гард-файл `~/.stellar-ai-graph-installed`, на ошибках молчит). Требует `claude` CLI в PATH.

> Нюанс Claude Code #17298 (вложенные маркетплейсы) может мешать основному пути — тогда сработает хук.

## Уровни правил
Org-правила: `skills/implement/references/rules.md` (override: `never`/`conditional`/`allowed`). Проектные/юзерские — оверлей в проекте; always-on baseline — `AGENTS.md` в проекте.

## Roadmap
- Навыки: `bugfix`, `spike`, `tests`.
- Роли: BA (Fireflies → задачи в Jira), Tester (регресс v↔v).
- Генерация Cursor-плагина из того же источника (rulesync); CI-сборка под оба таргета.
