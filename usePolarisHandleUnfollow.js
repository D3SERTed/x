__d("usePolarisHandleUnfollow", ["QPLUserFlow", "qpl", "react", "react-compiler-runtime", "requireDeferred", "useIGDSDeferredDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback,
        u = r("requireDeferred")("PolarisUnfollowDialog.react").__setRef("usePolarisHandleUnfollow");

    function c(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.analyticsContext,
            a = e.analyticsExtra,
            i = e.onUnfollowUser,
            l = e.shouldShowUnfollowDialog,
            s = e.userId,
            c = r("useIGDSDeferredDialog")(u),
            d;
        return t[0] !== n || t[1] !== a || t[2] !== i || t[3] !== l || t[4] !== c || t[5] !== s ? (d = function() {
            r("QPLUserFlow").start(r("qpl")._(379193744, "299"), {
                annotations: {
                    string: {
                        source: n
                    }
                }
            }), l === !0 ? c({
                analyticsContext: n,
                analyticsExtra: a != null ? a : {},
                onUnfollowUser: i,
                userId: s
            }) : i(s, n, a)
        }, t[0] = n, t[1] = a, t[2] = i, t[3] = l, t[4] = c, t[5] = s, t[6] = d) : d = t[6], d
    }
    l.default = c
}), 98)