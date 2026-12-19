#!/usr/bin/env bash
# Ralph loop: a worker agent implements one task, then a fresh reviewer agent checks it for goal drift.
# Run from the project root: ./ralph/ralph.sh

# Agent commands. Non-interactive commands that read the prompt from stdin. Example: claude -p
worker()   { {WORKER_COMMAND}; }
reviewer() { {REVIEWER_COMMAND}; }
MAX_LOOPS=30

cd "$(dirname "$0")/.." || exit 1
TASK_FILE="ralph/task.md"

for ((i = 1; i <= MAX_LOOPS; i++)); do
  if grep -q '^## \[!\]' "$TASK_FILE"; then
    echo "Stopped: a task needs human review. See [!] in $TASK_FILE and ralph/reviews/."
    exit 1
  fi
  if ! grep -q '^## \[ \]' "$TASK_FILE"; then
    echo "No open tasks left. Done."
    exit 0
  fi

  echo "=== Loop $i / $MAX_LOOPS: work ==="
  rm -f ralph/last-task.txt
  worker < ralph/prompt.md

  if [ ! -f ralph/last-task.txt ]; then
    echo "Stopped: the worker did not finish a task (ralph/last-task.txt missing)."
    exit 1
  fi
  task_id=$(tr -d '[:space:]' < ralph/last-task.txt)

  echo "=== Loop $i / $MAX_LOOPS: review $task_id ==="
  sed "s/{TASK_ID}/$task_id/g" ralph/review-prompt.md | reviewer
done

echo "Stopped: reached the loop limit ($MAX_LOOPS)."
