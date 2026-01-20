__d("polarisManifestHasUnsupportedCodecs", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        if (t === void 0 && (t = "mse"), t === "mmse" && window.ManagedMediaSource == null || t !== "mmse" && window.MediaSource == null || e == null || typeof e != "string") return !1;
        for (var n = /mimeType=\"([^\"]*)\"\s*codecs=\"([^\"]*)\"/g, r; r = n.exec(e);) {
            var o = r[1] + '; codecs="' + r[2] + '"';
            if (t === "mmse") {
                if (!window.ManagedMediaSource.isTypeSupported(o)) return !0
            } else if (!window.MediaSource.isTypeSupported(o)) return !0
        }
        return !1
    }
    i.default = e
}), 66)