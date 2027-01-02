#!/usr/bin/env bash
# Builds android/firing-line.apk from the web game in the repository root, without Gradle or the full Android SDK.
# Needs (Ubuntu): openjdk, android-sdk-platform-23, aapt, dalvik-exchange, zipalign, apksigner, python3.
# Signing key: android/firing-line.keystore, created on first run and never committed. Keep it: updates must use the same key.
# Set KEYSTORE_PASS to choose its password (default below is for local builds only).
set -euo pipefail
cd "$(dirname "$0")"
SDK_JAR=${SDK_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
PASS=${KEYSTORE_PASS:-firingline}
OUT=build; rm -rf "$OUT"; mkdir -p "$OUT/classes" "$OUT/assets/www"

# 1. The game itself: copied from the repository root (already offline: local three.js and fonts)
cp ../index.html ../three.min.js ../fonts.css "$OUT/assets/www/" && cp -r ../fonts ../js ../css "$OUT/assets/www/"
if ls ../voice/*.mp3 >/dev/null 2>&1; then mkdir "$OUT/assets/www/voice" && cp ../voice/*.mp3 "$OUT/assets/www/voice/"; fi

# 2. Java -> dex
javac -nowarn -source 8 -target 8 -bootclasspath "$SDK_JAR" -d "$OUT/classes" src/com/firingline/game/*.java 2>&1 | grep -v "^warning\|^Picked up\|warning$\|bootstrap" || true
dalvik-exchange --dex --output="$OUT/classes.dex" "$OUT/classes"

# 3. Resources + assets + dex -> unsigned APK (resources.arsc stored uncompressed, as Android 11+ requires)
aapt package -f -0 arsc -M AndroidManifest.xml -S res -A "$OUT/assets" -I "$SDK_JAR" -F "$OUT/unsigned.apk"
(cd "$OUT" && aapt add unsigned.apk classes.dex >/dev/null)

# 4. Align and sign
zipalign -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
if [ ! -f firing-line.keystore ]; then
  keytool -genkeypair -keystore firing-line.keystore -storepass "$PASS" -keypass "$PASS" -alias firingline \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Firing Line" 2>&1 | grep -v "Picked up" || true
fi
apksigner sign --ks firing-line.keystore --ks-pass "pass:$PASS" --key-pass "pass:$PASS" --ks-key-alias firingline \
  --min-sdk-version 21 --out firing-line.apk "$OUT/aligned.apk"
apksigner verify firing-line.apk && ls -la firing-line.apk
