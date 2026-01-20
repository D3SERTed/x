__d("usePolarisLoggedOutContentWallEntryPointDialog", ["PolarisLoggedOutContentWallDialog.entrypoint", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisLoggedOutDialogOnOpenCloseHandlers", "usePolarisLoggedOutOptimizedEntrypointDialogs"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = o("react-compiler-runtime").c(8),
            a = r("usePolarisLoggedOutOptimizedEntrypointDialogs")(),
            i = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutContentWallDialog.entrypoint"), e, t),
            l = i[0],
            s = i[4],
            u = r("usePolarisLoggedOutDialogOnOpenCloseHandlers")(!0),
            c = u[0],
            d = u[1];
        if (a()) {
            var m;
            return n[0] === Symbol.for("react.memo_cache_sentinel") ? (m = [null, null], n[0] = m) : m = n[0], m
        }
        var p;
        n[1] !== d || n[2] !== c || n[3] !== l ? (p = function(t, n) {
            var e = t.contentReportingLink,
                r = t.nextUrl,
                o = t.source;
            c({
                contentReportingLink: e,
                nextUrl: r,
                source: o
            }), l(t, function() {
                n == null || n(), d()
            })
        }, n[1] = d, n[2] = c, n[3] = l, n[4] = p) : p = n[4];
        var _;
        return n[5] !== s || n[6] !== p ? (_ = [p, s], n[5] = s, n[6] = p, n[7] = _) : _ = n[7], _
    }
    l.default = e
}), 98)