#!/bin/sh
set -eu
dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
if [ "$(uname -s)" = Linux ] && [ "$(uname -m)" = x86_64 ]; then
  runtime="$dir/运行时/linux-x64/node"
else
  runtime=node
fi
exec "$runtime" "$dir/打开画布.cjs" "$@"
