__d("PolarisLoggingOutDialog.react", ["fbt", "IGCoreDialog.react", "PolarisAuthStrings", "PolarisNavigationUtils", "PolarisRoutes", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(2),
            n;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = s._( /*BTDS*/ "You need to log back in."), t[0] = n) : n = t[0];
        var r;
        return t[1] === Symbol.for("react.memo_cache_sentinel") ? (r = u.jsx(o("IGCoreDialog.react").IGCoreDialog, {
            body: n,
            isCriticalToPrivacyControls: !0,
            title: s._( /*BTDS*/ "Logging Out"),
            children: u.jsx(o("IGCoreDialog.react").IGCoreDialogItem, {
                onClick: d,
                children: o("PolarisAuthStrings").LOG_IN_BUTTON_TEXT
            })
        }), t[1] = r) : r = t[1], r
    }

    function d() {
        return o("PolarisNavigationUtils").openURLWithFullPageReload(o("PolarisRoutes").LOGIN_PATH)
    }
    l.default = c
}), 226)