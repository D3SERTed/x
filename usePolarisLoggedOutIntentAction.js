__d("usePolarisLoggedOutIntentAction", ["PolarisLoggedOutCtaClickLogger", "PolarisLoggedOutIntentDialog.entrypoint", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisLoggedOutOpenAppActions", "usePolarisLoggedOutPostIntentTapBehavior", "usePolarisOpenApp", "usePolarisPageID", "usePolarisProfilePageInteractionBehavior"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e) {
        var t = o("react-compiler-runtime").c(7),
            n;
        t[0] !== e ? (n = e === void 0 ? {} : e, t[0] = e, t[1] = n) : n = t[1];
        var a = n,
            i = c(),
            l = r("useIGDSEntryPointDialog")(r("PolarisLoggedOutIntentDialog.entrypoint"), a),
            s = l[0],
            u = r("usePolarisPageID")(),
            d = r("usePolarisOpenApp")(),
            m;
        return t[2] !== u || t[3] !== i || t[4] !== d || t[5] !== s ? (m = function(t) {
            var e = i(t.source);
            if (e === "open_app") return o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("app_open", "intent_action", u, {
                isDismissible: !0
            }, t.source), d();
            if (e === "open_dialog") return s(t)
        }, t[2] = u, t[3] = i, t[4] = d, t[5] = s, t[6] = m) : m = t[6], m
    }

    function c() {
        var e = o("react-compiler-runtime").c(5),
            t = r("usePolarisPageID")(),
            n = r("usePolarisLoggedOutOpenAppActions")(),
            a = o("usePolarisProfilePageInteractionBehavior").usePolarisProfilePageInteractionBehavior(),
            i = o("usePolarisLoggedOutPostIntentTapBehavior").usePolarisLoggedOutPostIntentTapBehavior(),
            l;
        return e[0] !== i || e[1] !== a || e[2] !== t || e[3] !== n ? (l = function(r) {
            return t === "profilePage" ? a(r) : t === "postPage" ? i(r) : t === "StarterPackPage" ? "open_dialog" : n() ? "open_app" : "open_dialog"
        }, e[0] = i, e[1] = a, e[2] = t, e[3] = n, e[4] = l) : l = e[4], l
    }
    l.default = u
}), 98)