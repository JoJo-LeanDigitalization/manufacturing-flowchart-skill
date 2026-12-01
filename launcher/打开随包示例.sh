#!/bin/sh
set -eu
dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
exec sh "$dir/启动流程图.sh" --example "$@"
