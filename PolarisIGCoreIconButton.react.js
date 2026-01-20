__d("PolarisIGCoreIconButton.react", ["cx", "PolarisIGCoreIcon.react", "joinClasses", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.alt,
            a = e.dangerouslySetClassName,
            i = e.icon,
            l = e.noMinSize,
            s = e.onClick,
            c = "_abn5" + (l ? "" : " _abn6"),
            d = a == null ? void 0 : a.__className,
            m;
        t[0] !== c || t[1] !== d ? (m = r("joinClasses")(c, d), t[0] = c, t[1] = d, t[2] = m) : m = t[2];
        var p = m,
            _;
        t[3] !== n || t[4] !== i ? (_ = u.jsx(r("PolarisIGCoreIcon.react"), {
            alt: n,
            icon: i
        }), t[3] = n, t[4] = i, t[5] = _) : _ = t[5];
        var f;
        return t[6] !== p || t[7] !== s || t[8] !== _ ? (f = u.jsx("button", {
            className: p,
            onClick: s,
            children: _
        }), t[6] = p, t[7] = s, t[8] = _, t[9] = f) : f = t[9], f
    }
    l.default = c
}), 98)