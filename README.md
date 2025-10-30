#  A repro for https://github.com/software-mansion/react-native-reanimated/issues/7435#issuecomment-3460582193

## How to reproduce the bug
1. Clone repo
2. `bun i`
3. `bunx expo prebuild --clean --platform android`
4. `bun run android --device`
5. Tap the `Navigate to Screen B` button and observe it isn't rendered properly

**Then...**

1. Change `android.reactNativeReleaseLevel` from `experimental` to `stable` in `app.json`
2. Change `reanimated.staticFeatureFlags.DISABLE_COMMIT_PAUSING_MECHANISM` from `true` to `false`
3. `bunx expo prebuild --clean --platform android`
4. `bun run android --device`
5. Tap the `Navigate to Screen B` button and observe how Screen B renders properly when using the stable RN Release Level

|Experimental RN + DISABLE_COMMIT_PAUSING_MECHANISM=true|Stable RN + DISABLE_COMMIT_PAUSING_MECHANISM=false     |
| ------------- |:-------------:|
| ![Experimental Release Level](experimental-rn.gif "Experimental Release Level")     | ![Stable Release Level](stable-rn.gif "Stable Release Level") |