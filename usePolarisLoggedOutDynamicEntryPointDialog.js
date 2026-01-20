__d("usePolarisLoggedOutDynamicEntryPointDialog", ["PolarisLoggedOutDynamicDialog.entrypoint", "PolarisLoggedOutDynamicDialogGlimmer.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisDynamicDesktopLandingUpsell", "usePolarisDynamicIpadUpsell", "usePolarisLoggedOutDialogOnOpenCloseHandlers", "usePolarisLoggedOutDynamicBlockingDialog", "usePolarisLoggedOutDynamicFeatureWall"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e, t) {
        var n = o("react-compiler-runtime").c(4),
            a = r("usePolarisLoggedOutDynamicBlockingDialog")(),
            i;
        return n[0] !== a || n[1] !== t || n[2] !== e ? (i = {
            dialogType: "feature_wall",
            isDismissible: !1,
            preloadedParams: e,
            preloadTriggerType: t,
            shouldShow: a,
            textAlign: "center",
            variantShownV2: "blocking_dialog"
        }, n[0] = a, n[1] = t, n[2] = e, n[3] = i) : i = n[3], m(i)
    }

    function c(e, t) {
        var n = o("react-compiler-runtime").c(4),
            a = r("usePolarisLoggedOutDynamicFeatureWall")(),
            i;
        return n[0] !== a || n[1] !== t || n[2] !== e ? (i = {
            dialogType: "feature_wall",
            isDismissible: !0,
            preloadedParams: e,
            preloadTriggerType: t,
            shouldShow: a,
            textAlign: "center",
            variantShownV2: "interaction_dialog"
        }, n[0] = a, n[1] = t, n[2] = e, n[3] = i) : i = n[3], m(i)
    }

    function d(e, t) {
        var n = o("react-compiler-runtime").c(8),
            r = o("usePolarisDynamicDesktopLandingUpsell").usePolarisDynamicDesktopLandingUpsell(),
            a = o("usePolarisDynamicIpadUpsell").usePolarNewIpadUpsellExperience(),
            i = a ? "landing_page_mweb" : "landing_page_desktop",
            l;
        n[0] !== r || n[1] !== a ? (l = function() {
            return r || a
        }, n[0] = r, n[1] = a, n[2] = l) : l = n[2];
        var s;
        return n[3] !== t || n[4] !== e || n[5] !== i || n[6] !== l ? (s = {
            dialogType: i,
            preloadedParams: e,
            preloadTriggerType: t,
            shouldShow: l,
            textAlign: "start",
            variantShownV2: "landing_dialog"
        }, n[3] = t, n[4] = e, n[5] = i, n[6] = l, n[7] = s) : s = n[7], m(s)
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(13),
            n = e.dialogType,
            a = e.isDismissible,
            i = e.preloadedParams,
            l = e.preloadTriggerType,
            u = e.shouldShow,
            c = e.textAlign,
            d = e.variantShownV2,
            m;
        t[0] !== c ? (m = function(t) {
            return s.jsx(r("PolarisLoggedOutDynamicDialogGlimmer.react"), {
                onClose: t,
                textAlign: c
            })
        }, t[0] = c, t[1] = m) : m = t[1];
        var p = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutDynamicDialog.entrypoint"), i, l, m),
            _ = p[0],
            f = p[4],
            g = r("usePolarisLoggedOutDialogOnOpenCloseHandlers")(),
            h = g[0],
            y = g[1];
        if (!u()) {
            var C;
            return t[2] === Symbol.for("react.memo_cache_sentinel") ? (C = [null, null], t[2] = C) : C = t[2], C
        }
        var b;
        t[3] !== n || t[4] !== a || t[5] !== y || t[6] !== h || t[7] !== _ || t[8] !== d ? (b = function(t, r) {
            var e = t.source;
            h({
                source: e
            }), _(babelHelpers.extends({
                dialogType: n,
                isDismissible: a,
                variantShownV2: d
            }, t), function() {
                r == null || r(), y()
            })
        }, t[3] = n, t[4] = a, t[5] = y, t[6] = h, t[7] = _, t[8] = d, t[9] = b) : b = t[9];
        var v = b,
            S;
        return t[10] !== f || t[11] !== v ? (S = [v, f], t[10] = f, t[11] = v, t[12] = S) : S = t[12], S
    }
    l.usePolarisLoggedOutDynamicBlockingEntryPointDialog = u, l.usePolarisLoggedOutDynamicIntentEntryPointDialog = c, l.usePolarisLoggedOutDynamicLandingEntryPointDialog = d
}), 98)