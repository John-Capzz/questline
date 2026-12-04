#!/usr/bin/env bash
# Runs the Gno realm tests.
#
# On Windows, gno v1.8.0 can't resolve packages from a gnowork.toml workspace
# (it builds pkg paths with backslashes), so we copy our realms into the gno
# source tree's examples/ folder and test them there.
#
# Usage: scripts/test-realms.sh [-update-golden-tests]
# Env:   GNO_SRC (default C:/Users/Capzz/tools/gno-src), tools on PATH or in
#        C:/Users/Capzz/tools/{bin,go/bin}.
set -euo pipefail

here="$(cd "$(dirname "$0")/.." && pwd)"
GNO_SRC="${GNO_SRC:-/c/Users/Capzz/tools/gno-src}"
export PATH="/c/Users/Capzz/tools/bin:/c/Users/Capzz/tools/go/bin:$PATH"
export GNOROOT="$GNO_SRC"

node "$here/realms/make-fixture.mjs" >/dev/null

dest="$GNO_SRC/examples/gno.land/r"
for d in "$here"/realms/r/*/; do
  name="$(basename "$d")"
  rm -rf "${dest:?}/$name"
  cp -r "$d" "$dest/$name"
done

cd "$GNO_SRC/examples"
pkgs=()
for d in "$here"/realms/r/*/*/; do
  pkgs+=("./gno.land/r/$(basename "$(dirname "$d")")/$(basename "$d")")
done
status=0
gno test "$@" "${pkgs[@]}" || status=$?

# With -update-golden-tests, gno rewrites the copies; bring the new expected
# outputs back. Review the diff (git diff realms/) before committing.
if [[ " $* " == *" -update-golden-tests "* ]]; then
  for d in "$here"/realms/r/*/*/; do
    rel="$(basename "$(dirname "$d")")/$(basename "$d")"
    for f in "$dest/$rel"/*_filetest.gno; do
      [ -e "$f" ] && cp "$f" "$d"
    done
  done
fi
exit $status
