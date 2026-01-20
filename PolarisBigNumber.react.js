__d("PolarisBigNumber.react", ["PolarisBigNumberFormatter", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.shortenNumber,
            n = e.supportGlobalIntl,
            r = e.supportSSR,
            a = e.value,
            i = o("PolarisBigNumberFormatter").formatValue(a, {
                shouldShorten: t === !0 && a >= 1e4,
                supportGlobalIntl: n,
                supportSSR: r
            });
        return s.jsx(o("react-strict-dom").html.span, {
            children: i
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)