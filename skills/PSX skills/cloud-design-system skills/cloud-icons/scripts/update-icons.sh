#!/bin/bash
#
# Syncs the latest Google Cloud icons from google3 into this skill's `icons/` directory.
# This script uses an existing CitC client or creates a temporary one if needed.

set -e

# Define constants
CLIENT_NAME="cds-icons-skill"
ICONS_SRC_RELATIVE="cloud/console/web/common/icons"
ICONS_DEST="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/icons"

# Ensure g4d is available
if ! command -v p4 &> /dev/null; then
  echo "Error: p4 is not installed or not in PATH. This script requires a Google development environment."
  exit 1
fi

# Determine if we are running in a CitC workspace already
CURRENT_CITC_ROOT=$(g4 info 2>/dev/null | grep "Client root:" | cut -d' ' -f3 || true)

if [ -n "$CURRENT_CITC_ROOT" ] && [ -d "$CURRENT_CITC_ROOT/google3/$ICONS_SRC_RELATIVE" ]; then
  echo "Running within a CitC workspace: $CURRENT_CITC_ROOT"
  WORKSPACE_ROOT="$CURRENT_CITC_ROOT"
else
  echo "Checking for dedicated CitC client '${CLIENT_NAME}'..."
  if ! p4 clients -u "${USER}" | grep -q "${CLIENT_NAME}"; then
    echo "Creating new CitC client '${CLIENT_NAME}'..."
    p4 g4d -f "${CLIENT_NAME}" > /dev/null
  else
    echo "Using existing CitC client '${CLIENT_NAME}'."
  fi
  WORKSPACE_ROOT="/google/src/cloud/${USER}/${CLIENT_NAME}"
fi

ICONS_SRC="${WORKSPACE_ROOT}/google3/${ICONS_SRC_RELATIVE}"

echo "Syncing latest changes for icons from google3..."
# We use find to sync individual files to avoid recursive wildcard issues
# This ensures that all existing icons are updated to their latest version.
find "${ICONS_SRC}" -type f -name "*.svg" -print0 | xargs -0 g4 sync || echo "  Warning: some files failed to sync."

if [ ! -d "${ICONS_SRC}" ]; then
  echo "Error: Source directory ${ICONS_SRC} not found even after sync."
  exit 1
fi

echo "Copying icons from ${ICONS_SRC} to ${ICONS_DEST}..."

# Remove old icons to ensure deleted ones aren't left behind
rm -rf "${ICONS_DEST}/*"
mkdir -p "${ICONS_DEST}"

# Find and copy all SVGs, preserving directory structure if desired,
# but the previous manual step just copied everything recursively.
cp -r "${ICONS_SRC}/"* "${ICONS_DEST}/"

echo "Cleaning up non-SVG files..."
# Delete all non-SVG files (e.g., BUILD, METADATA, test files, PNGs)
find "${ICONS_DEST}" -type f ! -name "*.svg" -delete

# Exclude specific logos we do not want to ship
find "${ICONS_DEST}" -name "salesforce_logo.svg" -delete
find "${ICONS_DEST}" -name "postgresql_logo.svg" -delete

# Clean up any empty directories left behind by the deletion
find "${ICONS_DEST}" -type d -empty -delete

# Count the icons to verify
COUNT=$(find "${ICONS_DEST}" -type f -name "*.svg" | wc -l)
echo "Successfully synced ${COUNT} SVG icons to ${ICONS_DEST}."
