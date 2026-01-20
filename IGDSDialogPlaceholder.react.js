__d("IGDSDialogPlaceholder.react", ["IGDSDialogLegacy.react", "IGDSSpinner.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(6),
            n;
        t[0] !== e.children || t[1] !== e.suppressFocusRing ? (n = e.children != null ? e.children : s.jsx("div", {
            className: "x6s0dn4 x78zum5 x5yr21d xl56j7k xh8yej3",
            children: s.jsx(r("IGDSSpinner.react"), {
                suppressFocusRing: e.suppressFocusRing
            })
        }), t[0] = e.children, t[1] = e.suppressFocusRing, t[2] = n) : n = t[2];
        var a;
        return t[3] !== e || t[4] !== n ? (a = s.jsx(r("IGDSDialogLegacy.react"), babelHelpers.extends({}, e, {
            closeButtonPosition: "hidden",
            enablePopInAnimation: !0,
            suppressFocusRing: e.suppressFocusRing,
            children: n
        })), t[3] = e, t[4] = n, t[5] = a) : a = t[5], a
    }
    l.default = u
}), 98)