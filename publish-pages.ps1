#Requires -Version 7.0
param(
    [Parameter(Mandatory)]
    [ValidateSet('Release','Weekly','Monthly','Review','Annual')]
    [string] $Mode,
    [Parameter(Mandatory)]
    [string] $Message,
    [switch] $CheckOnly
)
$ErrorActionPreference = 'Stop'
$env:GIT_TERMINAL_PROMPT = '0'
$env:GCM_INTERACTIVE = 'never'
function Invoke-ProjectGit {
    & git -C $PSScriptRoot -c http.version=HTTP/1.1 @args
    if ($LASTEXITCODE -ne 0) { throw "Git $($args[0]) failed. No forced update was attempted." }
}
$files = switch ($Mode) {
    Release {
        '.nojekyll','.gitignore','index.html','style.css','catalog.js','app.js','research.html','research.css',
        'research.js','research-ranking.js','research-rating.js','research-baseline.js','research-reviews.js',
        'research-data.js','trends.html','trends.js','check-research.cjs','check-ui.py','publish-pages.ps1','README.md'
    }
    Weekly { 'catalog.js','research-rating.js','research-data.js' }
    Monthly { 'catalog.js' }
    Review { 'research-rating.js','research-reviews.js' }
    Annual { 'research-rating.js','research-baseline.js' }
}
if ((Invoke-ProjectGit branch --show-current) -ne 'main' -or
    (Invoke-ProjectGit remote get-url --push origin) -ne 'https://github.com/xuujii/model-structure.git') {
    throw 'Unexpected target. Check branch or origin.'
}
$base = Invoke-ProjectGit rev-parse HEAD
$remote = Invoke-ProjectGit ls-remote --exit-code origin refs/heads/main
if (($remote -split '\s+')[0] -ne $base) { throw 'Diverged from GitHub main. Reconcile before publishing.' }
if (Invoke-ProjectGit diff --cached --name-only) { throw 'Pre-existing staged changes. Inspect before publishing.' }
$changed = @(Invoke-ProjectGit diff --name-only HEAD) + @(Invoke-ProjectGit ls-files --others --exclude-standard)
foreach ($name in $changed) {
    if ($name -notin $files) { throw "Unrelated file: $name. Keep the release isolated." }
}
$validation = @()
if ($Mode -ne 'Release') { $validation += '--protect-history' }
if ($Mode -eq 'Review') { $validation += '--require-complete-review' }
if ($Mode -eq 'Weekly') { $validation += '--weekly' }
node (Join-Path $PSScriptRoot 'check-research.cjs') @validation
if ($LASTEXITCODE -ne 0) { throw 'Validation failed. Nothing published.' }
if ($CheckOnly -or $changed.Count -eq 0) { Write-Output 'Checks passed. No push.'; return }
Invoke-ProjectGit add -- @files
if ((Invoke-ProjectGit rev-parse HEAD) -ne $base) { throw 'Local branch advanced. Inspect staged changes.' }
Invoke-ProjectGit diff --cached --check
Invoke-ProjectGit commit -m $Message -- @files
Invoke-ProjectGit push origin HEAD:refs/heads/main
Write-Output "Pushed $(Invoke-ProjectGit rev-parse HEAD). Check https://github.com/xuujii/model-structure/actions and verify public pages."
