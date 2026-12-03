package com.onepaperprep.app;

import android.os.Bundle;
import android.view.WindowManager;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // FLAG_SECURE: block screenshots and screen recording in the APK.
        // User-approved (2 Dec 2026) — this is the only way to block
        // screenshots; the web app cannot. Applies to the whole activity
        // window, so every screen (lessons, quizzes, mocks) is protected.
        getWindow().setFlags(
            WindowManager.LayoutParams.FLAG_SECURE,
            WindowManager.LayoutParams.FLAG_SECURE
        );
    }
}
