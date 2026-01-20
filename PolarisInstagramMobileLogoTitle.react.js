__d("PolarisInstagramMobileLogoTitle.react", ["fbt", "IGDSInstagramWordmarkIcon.react", "PolarisFastLink.react", "react", "react-compiler-runtime", "usePolarisIsOnFeedPage"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e = o("react-compiler-runtime").c(1),
            t;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = u.jsx(r("IGDSInstagramWordmarkIcon.react"), {
            alt: s._( /*BTDS*/ "Instagram"),
            color: "ig-primary-text",
            size: 103
        }), e[0] = t) : t = e[0], t
    }

    function d(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.isLink,
            a = r("usePolarisIsOnFeedPage")(),
            i = m;
        if (n === !0) {
            var l;
            t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1k70j0n"
            }, t[0] = l) : l = t[0];
            var s = a ? i : void 0,
                d;
            t[1] === Symbol.for("react.memo_cache_sentinel") ? (d = u.jsx(c, {}), t[1] = d) : d = t[1];
            var p;
            return t[2] !== s ? (p = u.jsx("div", babelHelpers.extends({}, l, {
                children: u.jsx(r("PolarisFastLink.react"), {
                    href: "/",
                    onClick: s,
                    children: d
                })
            })), t[2] = s, t[3] = p) : p = t[3], p
        }
        var _;
        return t[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = u.jsx("div", {
            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf xr9ek0c",
            children: u.jsx(c, {})
        }), t[4] = _) : _ = t[4], _
    }

    function m(e) {
        window.scrollTo(0, 0), e.preventDefault()
    }
    l.default = d
}), 226)