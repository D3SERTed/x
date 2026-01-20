__d("PolarisDesktopNav.react", ["cx", "IGDSBox.react", "InstagramODS", "PolarisAutoplayViewpointManager.react", "PolarisDesktopLogo.react", "PolarisGenericNavBackButton.react", "PolarisIsLoggedIn", "PolarisLoggedOutCtaClickLogger", "PolarisLogoutButton.react", "PolarisNavBarConstants", "PolarisViewpointReact.react", "cr:4477", "react", "react-compiler-runtime", "usePolarisPageID"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useRef,
        d = {
            tap_point: "topnav-link"
        };

    function m(e) {
        var t = o("react-compiler-runtime").c(24),
            a = e.ctaTrigger,
            i = e.handleBackButton,
            l = e.hideSignUpAndLogInText,
            s = e.onLogoutLogging,
            m = e.showBackButton,
            p = e.showLogout,
            _ = c(null),
            f = r("usePolarisPageID")(),
            g;
        t[0] !== f ? (g = function() {
            o("PolarisIsLoggedIn").isLoggedIn() ? r("InstagramODS").incr("web.navigation.click.desktop.logo") : o("PolarisLoggedOutCtaClickLogger").logLoggedOutCtaClickEvent("signup", "logo", f)
        }, t[0] = f, t[1] = g) : g = t[1];
        var h = g,
            y, C;
        t[2] === Symbol.for("react.memo_cache_sentinel") ? (y = u.jsx(o("PolarisViewpointReact.react").ViewpointClipRegion, {
            height: o("PolarisNavBarConstants").NAV_BAR_VIEWPOINT_CLIP_REGION_HEIGHT,
            id: "desktopNav",
            top: 0
        }), C = u.jsx(o("PolarisAutoplayViewpointManager.react").AutoplayViewpointClipRegion, {
            height: o("PolarisNavBarConstants").NAV_BAR_VIEWPOINT_CLIP_REGION_HEIGHT,
            id: "desktopNav",
            top: 0
        }), t[2] = y, t[3] = C) : (y = t[2], C = t[3]);
        var b;
        t[4] !== i || t[5] !== m ? (b = m === !0 && u.jsx("div", {
            className: "_acuu",
            children: u.jsx(r("PolarisGenericNavBackButton.react"), {
                onClick: i
            })
        }), t[4] = i, t[5] = m, t[6] = b) : b = t[6];
        var v;
        t[7] !== h ? (v = u.jsx("div", {
            className: "_acup",
            children: u.jsx(r("IGDSBox.react"), {
                direction: "row",
                position: "relative",
                children: u.jsx(r("PolarisDesktopLogo.react"), {
                    onClick: h,
                    productAttribution: d
                })
            })
        }), t[7] = h, t[8] = v) : v = t[8];
        var S;
        t[9] !== a || t[10] !== l ? (S = n("cr:4477") != null ? u.jsx("div", {
            className: "_acus",
            children: u.jsx(n("cr:4477"), {
                ctaTrigger: a,
                hideSignUpAndLogInText: l
            })
        }) : null, t[9] = a, t[10] = l, t[11] = S) : S = t[11];
        var R;
        t[12] !== s || t[13] !== p ? (R = p === !0 && u.jsx(r("PolarisLogoutButton.react"), {
            onLogoutLogging: s
        }), t[12] = s, t[13] = p, t[14] = R) : R = t[14];
        var L;
        t[15] !== S || t[16] !== R ? (L = u.jsxs("div", {
            className: "_acuq _acur",
            children: [S, R]
        }), t[15] = S, t[16] = R, t[17] = L) : L = t[17];
        var E;
        t[18] !== v || t[19] !== L ? (E = u.jsxs("div", {
            className: "_acun",
            children: [v, L]
        }), t[18] = v, t[19] = L, t[20] = E) : E = t[20];
        var k;
        return t[21] !== b || t[22] !== E ? (k = u.jsxs("div", {
            className: "_acum",
            "data-testid": void 0,
            ref: _,
            children: [y, C, b, E]
        }), t[21] = b, t[22] = E, t[23] = k) : k = t[23], k
    }
    l.default = m
}), 98)