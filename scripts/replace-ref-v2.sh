#!/bin/bash
set -e

REPO_ROOT="/home/liam/Bureau/enterprise/console"
cd "$REPO_ROOT"

echo "Starting replacements..."
echo ""

# Step 1: Replace console (case-insensitive) with console
echo "=== Step 1: Replacing console ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "console" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/console/console/gi' "$file"
done
echo "Step 1 completed"
echo ""

# Step 2: Replace Console (with space) with Console
echo "=== Step 2: Replacing Console ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "Console" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/Console/Console/g' "$file"
done
echo "Step 2 completed"
echo ""

# Step 3: Replace console (case-insensitive) with console
echo "=== Step 3: Replacing console ==="
find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "console" {} + | while read -r file; do
    echo "  Replacing in: $file"
    sed -i 's/console/console/gi' "$file"
done
echo "Step 3 completed"
echo ""

echo "All replacements completed!"
echo ""

# Count remaining references
REMAINING_ASTRON=$(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "console" {} + | wc -l)

REMAINING_NOTPLOY=$(find . -type f \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" -o -name "*.json" -o -name "*.md" -o -name "*.yaml" -o -name "*.yml" -o -name "*.txt" -o -name "*.html" -o -name "*.css" \) \
    ! -path "./node_modules/*" \
    ! -path "./.git/*" \
    ! -path "./.pnpm-store/*" \
    -exec grep -l "console" {} + | wc -l)

echo "Remaining files with console: $REMAINING_ASTRON"
echo "Remaining files with console: $REMAINING_NOTPLOY"
