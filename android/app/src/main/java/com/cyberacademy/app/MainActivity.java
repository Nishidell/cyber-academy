package com.cyberacademy.app;

import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private boolean webViewPaused = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        applyImmersiveFullscreen();
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            webView.addJavascriptInterface(new HapticsBridge(this), "CyberHaptics");
        }
    }

    private static class HapticsBridge {
        private final Context appContext;

        HapticsBridge(Context context) {
            this.appContext = context.getApplicationContext();
        }

        private Vibrator getVibrator() {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                VibratorManager vm =
                    (VibratorManager) appContext.getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                return vm != null ? vm.getDefaultVibrator() : null;
            }
            return (Vibrator) appContext.getSystemService(Context.VIBRATOR_SERVICE);
        }

        @JavascriptInterface
        public void vibrate(int durationMs) {
            try {
                Vibrator v = getVibrator();
                if (v == null || !v.hasVibrator()) return;
                long clamped = Math.max(8, Math.min(250, durationMs));
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createOneShot(clamped, VibrationEffect.DEFAULT_AMPLITUDE));
                } else {
                    v.vibrate(clamped);
                }
            } catch (Exception ignored) {
                // Ignore devices without vibration hardware
            }
        }

        @JavascriptInterface
        public void vibratePattern(String csvMs) {
            try {
                Vibrator v = getVibrator();
                if (v == null || !v.hasVibrator() || csvMs == null || csvMs.isEmpty()) return;
                String[] parts = csvMs.split(",");
                long[] timings = new long[parts.length + 1];
                timings[0] = 0L;
                for (int i = 0; i < parts.length; i++) {
                    long val = Long.parseLong(parts[i].trim());
                    timings[i + 1] = Math.max(8L, Math.min(250L, val));
                }
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createWaveform(timings, -1));
                } else {
                    v.vibrate(timings, -1);
                }
            } catch (Exception ignored) {
                // Ignore malformed pattern or unsupported device
            }
        }
    }

    @Override
    public void onPause() {
        dispatchAudioLifecycleEvent("cyberAppPause");
        super.onPause();
    }

    @Override
    public void onStop() {
        dispatchAudioLifecycleEvent("cyberAppPause");
        super.onStop();
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null && !webViewPaused) {
            webView.onPause();
            webViewPaused = true;
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null && webViewPaused) {
            webView.onResume();
            webViewPaused = false;
        }
        dispatchAudioLifecycleEvent("cyberAppResume");
    }

    private void dispatchAudioLifecycleEvent(String eventName) {
        WebView webView = getBridge() != null ? getBridge().getWebView() : null;
        if (webView != null) {
            webView.evaluateJavascript(
                "window.dispatchEvent(new Event('" + eventName + "'));",
                null
            );
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            applyImmersiveFullscreen();
        }
    }

    private void applyImmersiveFullscreen() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        WindowInsetsControllerCompat controller =
            WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller != null) {
            controller.hide(WindowInsetsCompat.Type.systemBars());
            controller.setSystemBarsBehavior(
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            );
        }
    }
}
