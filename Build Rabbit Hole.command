#!/bin/bash
# Local, ad-hoc Mac build. Works with the system bash. No Node installation needed.
set -euo pipefail
cd "$(dirname "$0")"
root="$PWD"
version=45.8.2
dest="$root/Rabbit Hole.app"
if [[ "$(uname -s)" != Darwin ]]; then echo "Build this package on a Mac."; exit 1; fi
if [[ -e "$dest" ]]; then
  echo "Rabbit Hole.app already exists here. Move it before rebuilding, or open it now."
  exit 0
fi
arch=x64
if [[ "$(/usr/sbin/sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" == 1 ]]; then arch=arm64; fi
asset="electron-v$version-darwin-$arch.zip"
url="https://github.com/electron/electron/releases/download/v$version"
work="$(mktemp -d "${TMPDIR:-/tmp}/rabbit-hole.XXXXXXXX")"
trap 'rm -rf "$work"' EXIT
echo "Building Rabbit Hole 0.5 for $arch."
echo "Downloading the Electron runtime from its official release."
/usr/bin/curl --fail --silent --show-error --location --retry 3 "$url/SHASUMS256.txt" -o "$work/sha.txt"
expected="$(awk -v asset="$asset" '{ name=$2;sub(/^\*/,"",name);if(name==asset)print $1 }' "$work/sha.txt")"
if [[ ${#expected} != 64 ]]; then echo "Missing the release checksum. Stopped."; exit 1; fi
/usr/bin/curl --fail --location --retry 3 --progress-bar "$url/$asset" -o "$work/$asset"
(cd "$work" && printf '%s  %s\n' "$expected" "$asset" | /usr/bin/shasum -a 256 -c -)
echo "Assembling the application…"
/usr/bin/ditto -x -k "$work/$asset" "$work/runtime"
bundle="$work/runtime/Electron.app"
base="$bundle/Contents"
res="$base/Resources"
mkdir -p "$res/app"
/bin/cp "$root/src/"{Rabbit-Hole.html,main.cjs,package.json} "$res/app/"
/bin/rm -f "$res/default_app.asar"
if [[ -f "$work/runtime/LICENSE" ]]; then cp "$work/runtime/LICENSE" "$res/Electron-LICENSE"; fi
if [[ -f "$work/runtime/LICENSES.chromium.html" ]]; then cp "$work/runtime/LICENSES.chromium.html" "$res/"; fi
edit(){
 local p="$1" key="$2" value="$3"
 /usr/libexec/PlistBuddy -c "Set :$key $value" "$p" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :$key string $value" "$p"
}
id="fm.strangefrequencies.rabbithole"
edit "$base/Info.plist" CFBundleName "Rabbit Hole"
edit "$base/Info.plist" CFBundleDisplayName "Rabbit Hole"
edit "$base/Info.plist" CFBundleIdentifier "$id"
edit "$base/Info.plist" CFBundleShortVersionString "0.5.0"
edit "$base/Info.plist" CFBundleVersion "5"
edit "$base/Info.plist" NSMicrophoneUsageDescription "Rabbit Hole uses your chosen audio input for live processing and four-bar capture."
edit "$base/Info.plist" LSApplicationCategoryType "public.app-category.music"
edit "$base/Info.plist" CFBundleIconFile "RabbitHole.icns"
cp "$root/src/RabbitHole.icns" "$res/"
for helper in "$base"/Frameworks/Electron\ Helper*.app; do
 [[ -d "$helper" ]] || continue
 hp="$helper/Contents/Info.plist"; old="$(basename "$helper" .app)"
 kind="$(echo "$old"|tr -cd 'A-Za-z'|tr 'A-Z' 'a-z')"
 edit "$hp" CFBundleIdentifier "$id.$kind"
 edit "$hp" CFBundleDisplayName "${old/Electron/Rabbit Hole}"
 edit "$hp" CFBundleName "${old/Electron/Rabbit Hole}"
done
/usr/bin/codesign --force --deep --sign - --timestamp=none "$bundle"
/usr/bin/codesign --verify --deep --strict "$bundle"
/bin/mv "$bundle" "$dest"
echo "Ready. You can move Rabbit Hole.app into Applications."
/usr/bin/open "$dest"
