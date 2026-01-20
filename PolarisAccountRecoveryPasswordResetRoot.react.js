__d("PolarisAccountRecoveryPasswordResetRoot.react", ["CometPlaceholder.react", "PolarisResetPasswordPageContainer.react", "PolarisResetPasswordSupportChat.react", "justknobx", "react", "react-compiler-runtime", "withPolarisShell.react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = o("react-compiler-runtime").c(6),
            n;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r("justknobx")._("818"), t[0] = n) : n = t[0];
        var a = n,
            i = u(null),
            l = i[0],
            c = i[1],
            d;
        if (t[1] === Symbol.for("react.memo_cache_sentinel")) {
            var m = function(t) {
                c(t)
            };
            d = s.jsx(r("PolarisResetPasswordPageContainer.react"), {
                onFormSubmit: m
            }), t[1] = d
        } else d = t[1];
        var p;
        t[2] !== l ? (p = a && s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: "PolarisResetPasswordSupportChat",
            children: s.jsx(r("PolarisResetPasswordSupportChat.react"), {
                contactIdentifier: l
            })
        }), t[2] = l, t[3] = p) : p = t[3];
        var _;
        return t[4] !== p ? (_ = s.jsxs(s.Fragment, {
            children: [d, p]
        }), t[4] = p, t[5] = _) : _ = t[5], _
    }
    var d = r("withPolarisShell.react")(c);
    l.default = d
}), 98)