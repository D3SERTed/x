__d("PolarisGenericNavBackButton.react", ["cx", "IGDSChevronIcon.react", "PolarisFastLink.react", "PolarisGenericStrings", "PolarisIGCoreSVGIconButton.react", "emptyFunction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.href,
            a = e.onClick,
            i = e.state,
            l = a === void 0 ? r("emptyFunction") : a,
            s;
        return t[0] !== n || t[1] !== l || t[2] !== i ? (s = n != null ? u.jsx(r("PolarisFastLink.react"), {
            className: "_abq6",
            href: n,
            onClick: l,
            state: i ? babelHelpers.extends({}, i) : void 0,
            children: u.jsx(r("IGDSChevronIcon.react"), {
                alt: o("PolarisGenericStrings").BACK_TEXT,
                direction: "back"
            })
        }) : u.jsx(r("PolarisIGCoreSVGIconButton.react"), {
            onClick: l,
            padding: 0,
            children: u.jsx(r("IGDSChevronIcon.react"), {
                alt: o("PolarisGenericStrings").BACK_TEXT,
                direction: "back"
            })
        }), t[0] = n, t[1] = l, t[2] = i, t[3] = s) : s = t[3], s
    }
    l.default = c
}), 98)