__d("PolarisTrayPagerButtonV2.react", ["IGDSChevronLeftFilledIcon.react", "IGDSChevronRightFilledIcon.react", "PolarisGenericStrings", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.direction,
            a = e.enabled,
            i = e.onClick,
            l = n === "previous",
            u = r(l ? "IGDSChevronLeftFilledIcon.react" : "IGDSChevronRightFilledIcon.react"),
            d = c,
            m;
        return t[0] !== u || t[1] !== a || t[2] !== l || t[3] !== i ? (m = a ? s.jsx("button", babelHelpers.extends({
            "aria-label": l ? o("PolarisGenericStrings").GO_BACK : o("PolarisGenericStrings").NEXT
        }, {
            0: {
                className: "x6s0dn4 x7r02ix x1c9tyrk xeusxvb x1pahc9y x1ertn4p x1ejq31n x18oe1m7 x1sy0etr xstzfhl xy58vm5 x1ypdohk x78zum5 xqpj2dm x1fgtraw xl56j7k x4ii5y1 xr1yuqi xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk x13vifvy xgd8bvy x1vjfegm xgwqcfx xt8homm x1roy9yf"
            },
            1: {
                className: "x6s0dn4 x7r02ix x1c9tyrk xeusxvb x1pahc9y x1ertn4p x1ejq31n x18oe1m7 x1sy0etr xstzfhl xy58vm5 x1ypdohk x78zum5 xqpj2dm x1fgtraw xl56j7k x4ii5y1 xr1yuqi xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk x13vifvy xgd8bvy x1vjfegm xgwqcfx xt8homm x1e156ul"
            }
        } [!!l << 0], {
            "data-testid": void 0,
            onClick: i,
            onDoubleClick: d,
            tabIndex: -1,
            type: "button",
            children: s.jsx(u, {
                alt: l ? o("PolarisGenericStrings").GO_BACK : o("PolarisGenericStrings").NEXT,
                color: "ig-primary-icon",
                size: 12
            })
        })) : null, t[0] = u, t[1] = a, t[2] = l, t[3] = i, t[4] = m) : m = t[4], m
    }

    function c(e) {
        return e.stopPropagation()
    }
    l.default = u
}), 98)