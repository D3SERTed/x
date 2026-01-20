__d("PolarisBrowserCookieConsentModal.react", ["IGCoreModal.react", "InstagramODS", "PolarisBrowserCookieConsentContent.react", "PolarisUpdatedCookieConsentDialogFalcoEvent", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(3),
            n = e.onAccept,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = [], t[0] = a) : a = t[0], u(d, a), o("PolarisUpdatedCookieConsentDialogFalcoEvent").UpdatedCookieConsentFalcoEvent.log("render_consent_flow");
        var i;
        return t[1] !== n ? (i = s.jsx(r("IGCoreModal.react"), {
            "data-testid": void 0,
            disablePopInAnimation: !0,
            fixedHeight: !0,
            fixedWidth: !0,
            isCriticalToPrivacyControls: !0,
            isMobileFullScreen: !1,
            size: "large",
            children: s.jsx(r("PolarisBrowserCookieConsentContent.react"), {
                onAccept: n
            })
        }), t[1] = n, t[2] = i) : i = t[2], i
    }

    function d() {
        r("InstagramODS").incr("web.logged_out_3p_consent_dialog.new_dialog_shown")
    }
    l.default = c
}), 98)