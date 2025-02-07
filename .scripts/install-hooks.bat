@echo off
setlocal enabledelayedexpansion

:: Get script directory
set "SCRIPT_DIR=%~dp0"
set "HOOKS_SOURCE_DIR=%SCRIPT_DIR%hooks"
set "TEMPLATES_DIR=%SCRIPT_DIR%templates"

:: Find Git root directory
for /f "tokens=*" %%a in ('git rev-parse --git-dir') do set "GIT_ROOT=%%a"
if errorlevel 1 (
    echo Error: Not a git repository
    exit /b 1
)

set "GIT_HOOKS_DIR=%GIT_ROOT%\hooks"

:: Create directories if they don't exist
if not exist "%GIT_HOOKS_DIR%" mkdir "%GIT_HOOKS_DIR%"
if not exist "%TEMPLATES_DIR%" mkdir "%TEMPLATES_DIR%"

:: Copy and set up the hooks
echo Installing git hooks...
copy /Y "%HOOKS_SOURCE_DIR%\prepare-commit-msg" "%GIT_HOOKS_DIR%\prepare-commit-msg"
copy /Y "%HOOKS_SOURCE_DIR%\commit-msg" "%GIT_HOOKS_DIR%\commit-msg"

:: Set up the commit message template
echo Setting up commit message template...
copy /Y "%TEMPLATES_DIR%\.gitmessage" "%GIT_ROOT%\..\.gitmessage"
git config commit.template .gitmessage

echo Git hooks and commit template installed successfully!
echo Hooks installed in: %GIT_HOOKS_DIR%
echo Template installed in: %GIT_ROOT%\..\.gitmessage

endlocal
