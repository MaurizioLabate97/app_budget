package it.personal.appbudget;

import android.os.Build;
import android.os.Bundle;
import android.view.ViewGroup.MarginLayoutParams;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        fitWebViewInsideSystemBars();
    }

    /**
     * Da Android 15 (API 35) le app sono edge-to-edge: la WebView finirebbe sotto
     * la barra di stato, la barra di navigazione e la tastiera. Qui le diamo dei
     * margini pari a barre, notch e tastiera, così l'app resta nell'area visibile
     * e la tastiera "ridimensiona" la pagina come faceva adjustResize.
     * Sulle versioni precedenti il sistema lo fa già da solo.
     */
    private void fitWebViewInsideSystemBars() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM) return;
        WebView webView = getBridge().getWebView();
        ViewCompat.setOnApplyWindowInsetsListener(webView, (view, windowInsets) -> {
            Insets bars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
            MarginLayoutParams params = (MarginLayoutParams) view.getLayoutParams();
            params.leftMargin = bars.left;
            params.topMargin = bars.top;
            params.rightMargin = bars.right;
            params.bottomMargin = Math.max(bars.bottom, ime.bottom);
            view.setLayoutParams(params);
            return WindowInsetsCompat.CONSUMED;
        });
    }
}
