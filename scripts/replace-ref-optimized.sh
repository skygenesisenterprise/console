#!/bin/bash
set -e

# Optimized script to replace console, console references with console

REPO_ROOT="/home/liam/Bureau/enterprise/console"
cd "$REPO_ROOT"

echo "Starting replacements..."
echo ""

# Pattern for file types
FILE_PATTERN="\( -name \"*.ts\" -o -name \"*.tsx\" -o -name \"*.js\" -o -name \"*.jsx\" -o -name \"*.json\" -o -name \"*.md\" -o -name \"*.yaml\" -o -name \"*.yml\" -o -name \"*.txt\" -o -name \"*.html\" -o -name \"*.css\" \)"

# Exclusion patterns
EXCLUDE_PATTERN="! -path \"./node_modules/*\" ! -path \"./.git/*\" ! -path \"./.pnpm-store/*\" ! -path \"*/node_modules/*\""

# Step 1: Replace console (case-insensitive) with console
echo "=== Step 1: Replacing console ==="
find . -type f \( $FILE_PATTERN \) $EXCLUDE_PATTERN -exec grep -l "console" {} + | while read -r file; do
    sed -i 's/console/console/gi' "$file"
done
echo "Step 1 completed"
echo ""

# Step 2: Replace Console (with space) with Console
echo "=== Step 2: Replacing Console ==="
find . -type f \( $FILE_PATTERN \) $EXCLUDE_PATTERN -exec grep -l "Console" {} + | while read -r file; do
    sed -i 's/Console/Console/g' "$file"
done
echo "Step 2 completed"
echo ""

# Step 3: Replace console (case-insensitive) with console
echo "=== Step 3: Replacing console ==="
find . -type f \( $FILE_PATTERN \) $EXCLUDE_PATTERN -exec grep -l "console" {} + | while read -r file; do
    sed -i 's/console/console/gi' "$file"
done
echo "Step 3 completed"
echo ""

# Step 4: Replace Notploy (case-sensitive) with Console
echo "=== Step 4: Replacing Notploy ==="
find . -type f \( $FILE_PATTERN \) $EXCLUDE_PATTERN -exec grep -l "Notploy" {} + | while read -r file; do
    sed -i 's/Notploy/Console/g' "$file"
done
echo "Step 4 completed"
echo ""

echo "All replacements completed!"
echo ""
echo "Checking for remaining references..."
echo ""

# Check for remaining references
REMAINING_ASTRON=$(grep -r "console" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.json" --include="*.md" --include="*.yaml" --include="*.yml" --include="*.txt" --include="*.html" --include="*.css" -l 2>/dev/null | grep -v node_modules | wc -l)
REMAINING_NOTPLOY=$(grep -r "console" --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.json" --include="*.md" --include="*.yaml" --include="*.yml" --include="*.txt" --include="*.html" --include="*.css" -l 2>/dev/null | grep -v node_modules | wc -l)

echo "Remaining files with console: $REMAINING_ASTRON"
echo "Remaining files with console: $REMAINING_NOTPLOY"
