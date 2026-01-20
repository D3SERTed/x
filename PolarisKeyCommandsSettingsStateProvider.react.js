__d("PolarisKeyCommandsSettingsStateProvider.react", ["CometKeyCommandSettingsContext", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo;

    function m(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            a = c(r("CometKeyCommandSettingsContext")),
            i;
        t[0] !== a ? (i = babelHelpers.extends({}, a, {
            getAreSingleKeysDisabled: p
        }), t[0] = a, t[1] = i) : i = t[1];
        var l = i,
            u;
        return t[2] !== n || t[3] !== l ? (u = s.jsx(r("CometKeyCommandSettingsContext").Provider, {
            value: l,
            children: n
        }), t[2] = n, t[3] = l, t[4] = u) : u = t[4], u
    }

    function p() {
        return !1
    }
    l.default = m
}), 98)