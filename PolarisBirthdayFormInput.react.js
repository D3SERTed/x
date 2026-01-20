__d("PolarisBirthdayFormInput.react", ["PolarisAgeCollectionHelpers", "PolarisDOBFieldSelect.react", "PolarisDateHelpers", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = o("react-compiler-runtime").c(13),
            n = e.birthday,
            a = e.className,
            i = e.flex,
            l = e.onBirthdayChange,
            c = e.shouldShowRedesignedSignup,
            d = c === void 0 ? !1 : c,
            m, p, _;
        t[0] !== n ? (m = n != null ? o("PolarisDateHelpers").dateStringToDateType(n) : o("PolarisDateHelpers").getOneYearAgoDateType(), p = u, _ = o("PolarisAgeCollectionHelpers").getDOBInvalidInputMessage(m), t[0] = n, t[1] = m, t[2] = p, t[3] = _) : (m = t[1], p = t[2], _ = t[3]);
        var f = p(_),
            g = f[0],
            h = f[1],
            y;
        t[4] !== l ? (y = function(t) {
            h(o("PolarisAgeCollectionHelpers").getDOBInvalidInputMessage(t)), l(t)
        }, t[4] = l, t[5] = y) : y = t[5];
        var C = y,
            b;
        return t[6] !== a || t[7] !== m || t[8] !== g || t[9] !== i || t[10] !== C || t[11] !== d ? (b = s.jsx(r("PolarisDOBFieldSelect.react"), {
            className: a,
            date: m,
            errorColor: "ig-secondary-text",
            errorMessage: g,
            flex: i,
            onDateChange: C,
            shouldShowRedesignedSignup: d,
            showAge: !1
        }), t[6] = a, t[7] = m, t[8] = g, t[9] = i, t[10] = C, t[11] = d, t[12] = b) : b = t[12], b
    }
    l.default = c
}), 98)