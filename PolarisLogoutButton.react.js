__d("PolarisLogoutButton.react", ["IGDSTextVariants.react", "PolarisIGCoreButton.react", "PolarisLogoutModal.react", "PolarisNavigationStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n = e.onLogoutLogging,
            a = u(!1),
            i = a[0],
            l = a[1],
            c;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = s.jsx(r("PolarisIGCoreButton.react"), {
            borderless: !0,
            onClick: function() {
                l(!0)
            },
            children: s.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                children: o("PolarisNavigationStrings").LOG_INTO_ANOTHER_ACCOUNT_TEXT
            })
        }), t[0] = c) : c = t[0];
        var d;
        t[1] !== n || t[2] !== i ? (d = i && s.jsx(r("PolarisLogoutModal.react"), {
            onCloseConfirmLogging: function() {
                return n == null ? void 0 : n()
            },
            onCloseModal: function() {
                return l(!1)
            }
        }), t[1] = n, t[2] = i, t[3] = d) : d = t[3];
        var m;
        return t[4] !== d ? (m = s.jsxs(s.Fragment, {
            children: [c, d]
        }), t[4] = d, t[5] = m) : m = t[5], m
    }
    l.default = c
}), 98)