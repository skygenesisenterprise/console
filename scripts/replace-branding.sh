#!/bin/bash

# Script to replace console, discord, and console references with console

set -euo pipefail

REPO_ROOT="/home/liam/Bureau/enterprise/console"
cd "$REPO_ROOT"

# Files to exclude
exclude_patterns=(
    "./node_modules/*"
    "./.pnpm/*"
    "./.next/*"
    "./dist/*"
    "./.git/*"
    "*/.next/*"
    "*/dist/*"
    "*/node_modules/*"
)

# Build find command with exclusions
find_cmd="find . -type f \("
for pattern in "${exclude_patterns[@]}"; do
    find_cmd+=" !-path '$pattern'"
done
find_cmd+=" \)"

# Function to replace in files
replace_in_files() {
    local pattern="$1"
    local replacement="$2"
    
    echo "Replacing '$pattern' with '$replacement'..."
    
    # Find files containing the pattern
    files=$(eval "$find_cmd" -exec grep -l "$pattern" {} \; 2>/dev/null | grep -v ".sh$" || true)
    
    if [ -z "$files" ]; then
        echo "No files found with pattern: $pattern"
        return
    fi
    
    echo "Found $(echo "$files" | wc -l) files with pattern: $pattern"
    
    # Replace in each file
    while IFS= read -r file; do
        if [ -f "$file" ]; then
            # Use sed to replace, handling special characters
            sed -i "s|$pattern|$replacement|g" "$file"
            echo "  Replaced in: $file"
        fi
    done <<< "$files"
}

# Replace console with console
replace_in_files "console" "console"
replace_in_files "CONSOLE" "CONSOLE"
replace_in_files "console" "console"

# Replace console with console
replace_in_files "console" "console"
replace_in_files "Notploy" "Console"
replace_in_files "NOTPLOY" "CONSOLE"

# Replace discord references (but be careful with URLs)
# We'll handle URLs separately

# Replace discord webhook URLs with console equivalents
replace_in_files "discord.gg/GUkDugVh34" "console.com/community"
replace_in_files "discord.com/api/webhooks" "console.com/api/webhooks"

# Replace discord notification type with console
replace_in_files 'notificationType: z.literal("discord")' 'notificationType: z.literal("console")'
replace_in_files 'type: z.literal("discord")' 'type: z.literal("console")'

# Replace discord table references
replace_in_files 'discord: true,' 'console: true,'
replace_in_files 'discordId' 'consoleId'

# Replace package names
replace_in_files "@console/server" "@console/server"
replace_in_files "@console/status" "@console/status"

# Replace directory names in comments
replace_in_files "apps/astron" "apps/console"

# Replace in Docker image names
replace_in_files "skygenesisenterprise/console" "skygenesisenterprise/console"

echo ""
echo "Replacement complete!"
echo "Please review the changes and test the application."
