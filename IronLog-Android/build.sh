#!/bin/bash
# Builds and signs IronLog.apk without Gradle, using the Android SDK build-tools directly.
# Needs: JDK 17 (~/Library/Java/jdk-17*) and the SDK (~/Library/Android/sdk) with platform 34 + build-tools 34.0.0.
# The signing key lives OUTSIDE the repo (~/Library/Android/ironlog-release.jks); keep it, because every
# update must be signed with the same key or Android refuses to install it over the old version.
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME="${JAVA_HOME:-$(ls -d ~/Library/Java/jdk-17*/Contents/Home | head -1)}"
SDK="${ANDROID_HOME:-$HOME/Library/Android/sdk}"
BT="$SDK/build-tools/34.0.0"; JAR="$SDK/platforms/android-34/android.jar"
KS="$HOME/Library/Android/ironlog-release.jks"; PASSF="$HOME/Library/Android/ironlog-keystore.pass"
VERSION_CODE="${VERSION_CODE:-1}"; VERSION_NAME="${VERSION_NAME:-1.0}"

rm -rf build && mkdir -p build/res build/gen build/obj build/dex build/assets/web/icons
# the same web files as the website (repo root)
cp ../index.html ../app.js ../styles.css ../manifest.webmanifest build/assets/web/
cp ../icons/*.png ../icons/*.svg build/assets/web/icons/

"$BT/aapt2" compile --dir res -o build/res/
"$BT/aapt2" link -I "$JAR" --manifest AndroidManifest.xml -A build/assets -o build/base.apk \
  --java build/gen --min-sdk-version 24 --target-sdk-version 34 \
  --version-code "$VERSION_CODE" --version-name "$VERSION_NAME" build/res/*.flat
"$JAVA_HOME/bin/javac" -source 8 -target 8 -bootclasspath "$JAR:$BT/core-lambda-stubs.jar" -Xlint:-options -d build/obj \
  $(find src build/gen -name '*.java')
"$BT/d8" --release --lib "$JAR" --min-api 24 --output build/dex $(find build/obj -name '*.class')
(cd build/dex && zip -q -j ../base.apk classes.dex)
"$BT/zipalign" -f -p 4 build/base.apk build/aligned.apk

if [ ! -f "$KS" ]; then
  umask 077; openssl rand -base64 24 | tr -d '/+=' > "$PASSF"
  "$JAVA_HOME/bin/keytool" -genkeypair -keystore "$KS" -alias ironlog -keyalg RSA -keysize 3072 -validity 10000 \
    -storepass:file "$PASSF" -keypass:file "$PASSF" -dname "CN=Iron Log, O=Iron Log" >/dev/null
  echo "Created signing key $KS (password in $PASSF). Back both up."
fi
"$BT/apksigner" sign --ks "$KS" --ks-key-alias ironlog --ks-pass "file:$PASSF" \
  --out build/IronLog.apk build/aligned.apk
"$BT/apksigner" verify build/IronLog.apk
echo "Built $(pwd)/build/IronLog.apk"
