__d("PolarisUHLAccountRecoveryLink.react", ["fbt", "IGDSBox.react", "IGDSTextVariants.react", "InstagramQueryParamsHelper", "PolarisAccountSwitcherActions", "PolarisFastLink.react", "PolarisIsLoggedIn", "PolarisLoginLogger", "PolarisReactRedux.react", "PolarisUA", "react", "react-compiler-runtime", "uuidv4"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.isAccountSwitcherOpen,
            a = e.isLoginScreen,
            i = e.source,
            l = e.username,
            c = o("PolarisReactRedux.react").useDispatch(),
            d;
        t[0] !== c ? (d = function() {
            return c(o("PolarisAccountSwitcherActions").closeAccountSwitcher())
        }, t[0] = c, t[1] = d) : d = t[1];
        var m = d,
            p;
        t[2] !== n || t[3] !== m ? (p = function() {
            o("PolarisLoginLogger").logLoginEvent({
                event_name: "recover_your_account_click"
            }), n && m()
        }, t[2] = n, t[3] = m, t[4] = p) : p = t[4];
        var _ = p,
            f;
        t[5] === Symbol.for("react.memo_cache_sentinel") ? (f = s._( /*BTDS*/ "Recover your account"), t[5] = f) : f = t[5];
        var g = f,
            h;
        t[6] === Symbol.for("react.memo_cache_sentinel") ? (h = s._( /*BTDS*/ "Can't reset your password?"), t[6] = h) : h = t[6];
        var y = h,
            C = a ? g : y,
            b;
        t[7] !== C ? (b = o("PolarisUA").isMobile() ? u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "primaryButton",
            children: C
        }) : u.jsx(o("IGDSTextVariants.react").IGDSTextFootnote, {
            color: "link",
            zeroMargin: !0,
            children: C
        }), t[7] = C, t[8] = b) : b = t[8];
        var v = b,
            S, R = i != null ? i : "",
            L = l != null ? l : "",
            E;
        t[9] !== R || t[10] !== L ? (E = o("InstagramQueryParamsHelper").appendQueryParams("/accounts/account_recovery/", {
            source: R,
            username: L,
            waterfall_id: r("uuidv4")()
        }), t[9] = R, t[10] = L, t[11] = E) : E = t[11], S = E;
        var k;
        return t[12] !== v || t[13] !== S || t[14] !== n || t[15] !== _ ? (k = o("PolarisUA").isMobile() && !(n && o("PolarisIsLoggedIn").isLoggedIn()) ? u.jsx(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "center",
            marginBottom: 2,
            marginEnd: 10,
            marginStart: 10,
            paddingY: 1,
            position: "relative",
            children: u.jsx(r("PolarisFastLink.react"), {
                href: S,
                onClick: _,
                children: v
            }, "uhl")
        }) : u.jsx(r("PolarisFastLink.react"), {
            className: o("PolarisUA").isMobile() ? {
                0: "x173jzuc x1fhwpqd x1lr0zt7 x1sgpng x2b8uid",
                1: "x173jzuc x1fhwpqd x1lr0zt7 x2b8uid x91k8ka x1k70j0n"
            } [!!(n && o("PolarisIsLoggedIn").isLoggedIn()) << 0] : "x7l2uk3 xxjqeqe x1yc6y37 x1fhwpqd x9hjye6 x1717ian x1lr0zt7 x1b95m5r xk9bwil x2b8uid x15djs9u x11yv9i9",
            href: S,
            onClick: _,
            children: v
        }, "uhl"), t[12] = v, t[13] = S, t[14] = n, t[15] = _, t[16] = k) : k = t[16], k
    }
    l.default = c
}), 226)