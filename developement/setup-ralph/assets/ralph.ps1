# Ralph loop: a worker agent implements one task, then a fresh reviewer agent checks it for goal drift.
# Run from the project root: ./ralph/ralph.ps1

# Agent commands. Non-interactive commands that read the prompt from the pipeline (stdin). Example: claude -p
function Invoke-Worker   { $input | {WORKER_COMMAND} }
function Invoke-Reviewer { $input | {REVIEWER_COMMAND} }
$MaxLoops = 30

# Send and receive UTF-8 so Korean prompts are not corrupted.
$Utf8 = New-Object System.Text.UTF8Encoding $false
$OutputEncoding = $Utf8
[Console]::InputEncoding = $Utf8
[Console]::OutputEncoding = $Utf8

Set-Location (Split-Path $PSScriptRoot -Parent)
$TaskFile = "ralph/task.md"

for ($i = 1; $i -le $MaxLoops; $i++) {
    if (Select-String -Path $TaskFile -Pattern '^## \[!\]' -Quiet) {
        Write-Host "Stopped: a task needs human review. See [!] in $TaskFile and ralph/reviews/."
        exit 1
    }
    if (-not (Select-String -Path $TaskFile -Pattern '^## \[ \]' -Quiet)) {
        Write-Host "No open tasks left. Done."
        exit 0
    }

    Write-Host "=== Loop $i / ${MaxLoops}: work ==="
    Remove-Item "ralph/last-task.txt" -ErrorAction SilentlyContinue
    Get-Content "ralph/prompt.md" -Raw -Encoding UTF8 | Invoke-Worker

    if (-not (Test-Path "ralph/last-task.txt")) {
        Write-Host "Stopped: the worker did not finish a task (ralph/last-task.txt missing)."
        exit 1
    }
    $TaskId = (Get-Content "ralph/last-task.txt" -Raw).Trim()

    Write-Host "=== Loop $i / ${MaxLoops}: review $TaskId ==="
    (Get-Content "ralph/review-prompt.md" -Raw -Encoding UTF8) -replace '\{TASK_ID\}', $TaskId | Invoke-Reviewer
}

Write-Host "Stopped: reached the loop limit ($MaxLoops)."
