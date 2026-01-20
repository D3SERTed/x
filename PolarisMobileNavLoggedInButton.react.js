__d("PolarisMobileNavLoggedInButton.react", ["IGDSBox.react", "PolarisFastLink.react", "PolarisUserAvatar.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(27),
            n = e.altText,
            a = e.badged,
            i = e.color,
            l = e["data-testid"],
            u = e.href,
            c = e.icon,
            d = e.notificationBanner,
            m = e.onClick,
            p = e.onProfile,
            _ = e.productAttribution,
            f = e.viewer,
            g = i === void 0 ? "ig-primary-text" : i,
            h = p === void 0 ? !1 : p,
            y;
        t[0] !== c || t[1] !== n || t[2] !== g || t[3] !== h || t[4] !== f ? (y = f != null ? s.jsxs(s.Fragment, {
            children: [s.jsx("div", babelHelpers.extends({}, {
                0: {},
                1: {
                    className: "xskfcea x15l7z82 x1rx6pd xc5vvuh x1c9tyrk xeusxvb x1pahc9y x1ertn4p x13fuv20 x18b5jzi x1q0q8m5 x1t7ytsu x178xt8z x1lun4ml xso031l xpilrb4 x9f619 x1gnnpzl x10l6tqk x1849jeq"
                }
            } [!!h << 0])), s.jsx(r("PolarisUserAvatar.react"), {
                alt: n,
                isLink: !1,
                profilePictureUrl: f.profilePictureUrl,
                size: 24,
                username: f.username
            })]
        }) : s.jsx(c, {
            alt: n,
            color: g,
            size: 24
        }), t[0] = c, t[1] = n, t[2] = g, t[3] = h, t[4] = f, t[5] = y) : y = t[5];
        var C = y,
            b;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (b = "x78zum5 x5yr21d xl56j7k", t[6] = b) : b = t[6];
        var v;
        t[7] === Symbol.for("react.memo_cache_sentinel") ? (v = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf x1qjc9v5 x1escl5o x10l6tqk"
        }, t[7] = v) : v = t[7];
        var S;
        t[8] !== d ? (S = s.jsx("div", babelHelpers.extends({}, v, {
            children: d
        })), t[8] = d, t[9] = S) : S = t[9];
        var R;
        t[10] === Symbol.for("react.memo_cache_sentinel") ? (R = {
            className: "x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x11njtxf x6s0dn4 x5yr21d xl56j7k x1n2onr6"
        }, t[10] = R) : R = t[10];
        var L;
        t[11] !== C ? (L = s.jsx("div", babelHelpers.extends({}, R, {
            children: C
        })), t[11] = C, t[12] = L) : L = t[12];
        var E;
        t[13] !== u || t[14] !== m || t[15] !== _ || t[16] !== S || t[17] !== L || t[18] !== l ? (E = s.jsxs(r("PolarisFastLink.react"), {
            className: b,
            "data-testid": void 0,
            href: u,
            onClick: m,
            preloadCodeOnMount: !1,
            productAttribution: _,
            children: [S, L]
        }), t[13] = u, t[14] = m, t[15] = _, t[16] = S, t[17] = L, t[18] = l, t[19] = E) : E = t[19];
        var k;
        t[20] !== a ? (k = {
            0: {},
            1: {
                className: "x14vhib7 xr9e8f9 x1e4oeot x1ui04y5 x6en5u8 x1wa3icf x14obwa1 xqu0tyb xdj266r x11t971q xat24cr xvc5jky x10l6tqk xgryjkp x51ohtg"
            }
        } [(a === !0) << 0], t[20] = a, t[21] = k) : k = t[21];
        var I;
        t[22] !== k ? (I = s.jsx("div", babelHelpers.extends({}, k)), t[22] = k, t[23] = I) : I = t[23];
        var T;
        return t[24] !== I || t[25] !== E ? (T = s.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            flex: "grow",
            height: "100%",
            justifyContent: "center",
            position: "relative",
            children: [E, I]
        }), t[24] = I, t[25] = E, t[26] = T) : T = t[26], T
    }
    l.default = u
}), 98)