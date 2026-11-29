#!/usr/bin/env bash
set -euo pipefail
project_dir=$(cd "$(dirname "$0")/.." && pwd)
workspace_dir=${1:-$(cat "$project_dir/.cache/firmware-work-path")}
: "${ZEPHYR_SDK_INSTALL_DIR:=$workspace_dir/zephyr-sdk-0.17.4}"
export ZEPHYR_SDK_INSTALL_DIR
export PATH="$project_dir/.venv/bin:$PATH"
cd "$project_dir"
bun scripts/generate-firmware.ts
mkdir -p "$workspace_dir/custom_sofle" "$project_dir/outputs/firmware"
cp -a "$project_dir/firmware/." "$workspace_dir/custom_sofle/"
cd "$workspace_dir/zmk"
for half in left right; do
  west build -s app -b "custom_sofle_$half/nrf52840" -d "$workspace_dir/build-$half" -- \
    -DBOARD_ROOT="$workspace_dir/custom_sofle" \
    -DZMK_EXTRA_MODULES="$workspace_dir/custom_sofle" \
    -DZMK_CONFIG="$workspace_dir/custom_sofle/config" \
    -DKEYMAP_FILE="$workspace_dir/custom_sofle/config/custom_sofle.keymap" \
    > "$project_dir/outputs/firmware/build-$half.log" 2>&1
  for ext in bin hex; do
    cp "$workspace_dir/build-$half/zephyr/zmk.$ext" "$project_dir/outputs/firmware/custom_sofle_$half-DEVELOPMENT.$ext"
  done
  cp "$workspace_dir/build-$half/zephyr/.config" "$project_dir/outputs/firmware/$half.config"
  cp "$workspace_dir/build-$half/zephyr/zephyr.dts" "$project_dir/outputs/firmware/$half.dts"
  tail -8 "$project_dir/outputs/firmware/build-$half.log"
done

python "$project_dir/scripts/record-firmware-build.py" "$workspace_dir"
