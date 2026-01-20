__d("PolarisAIStudioNavItemWithBadge.react", ["fbt", "IGDSAIStudioLogoIcon.react", "IGDSBadge.react", "IGXGenAIStudioHomeControllerRouteBuilder", "KirbyClientLogger", "PolarisNavigationItem.react", "PolarisSuspenseWithErrorBoundary.react", "gkx", "react", "react-compiler-runtime", "useKirbyImpressionLogging"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            badge: {
                backgroundColor: "xtvsq51",
                paddingTop: "x1nn3v0j",
                paddingInlineEnd: "x14vy60q",
                paddingBottom: "x1120s5i",
                paddingInlineStart: "xyiysdx",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(21),
            n = e.collapsed,
            a = e.hasPadding,
            i = e.productAttribution,
            l = e.size,
            d = o("KirbyClientLogger").useLogger(),
            m;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (m = {
            event: "kirby_ig_web_leftnav_entrypoint_shown"
        }, t[0] = m) : m = t[0];
        var p = r("useKirbyImpressionLogging")(m),
            _;
        if (t[1] === Symbol.for("react.memo_cache_sentinel")) {
            var f;
            _ = (f = r("IGXGenAIStudioHomeControllerRouteBuilder").buildUri({}).setSubDomain("aistudio")) == null || (f = f.addQueryParam("utm_source", "ig_web_nav")) == null ? void 0 : f.toString(), t[1] = _
        } else _ = t[1];
        var g = _,
            h;
        t[2] !== n ? (h = r("gkx")("3458") && u.jsx(r("IGDSBadge.react"), {
            xstyle: c.badge,
            children: n === !1 ? s._( /*BTDS*/ "NEW") : void 0
        }), t[2] = n, t[3] = h) : h = t[3];
        var y = h,
            C = n === !1 && y,
            b;
        t[4] !== y || t[5] !== n ? (b = n === !0 ? u.jsx("div", {
            className: "x1eftoo1 x4fivb0 xmn1u35 x1nn3v0j x14vy60q x1120s5i xyiysdx x10l6tqk xn0lweg x1vjfegm",
            children: y
        }) : void 0, t[4] = y, t[5] = n, t[6] = b) : b = t[6];
        var v = a === !0,
            S;
        t[7] !== l ? (S = u.jsx(r("IGDSAIStudioLogoIcon.react"), {
            alt: "",
            color: "ig-primary-icon",
            size: l
        }), t[7] = l, t[8] = S) : S = t[8];
        var R;
        t[9] !== d ? (R = function() {
            d({
                event: "kirby_ig_web_leftnav_entrypoint_clicked"
            })
        }, t[9] = d, t[10] = R) : R = t[10];
        var L;
        t[11] !== i || t[12] !== C || t[13] !== b || t[14] !== v || t[15] !== S || t[16] !== R ? (L = u.jsx(r("PolarisNavigationItem.react"), {
            actionName: "userMenuAIStudioClick",
            addonEnd: C,
            badge: b,
            disableLabelTransition: !0,
            hasPadding: v,
            href: g,
            icon: S,
            label: "AI Studio",
            onClick: R,
            productAttribution: i,
            target: "_blank"
        }), t[11] = i, t[12] = C, t[13] = b, t[14] = v, t[15] = S, t[16] = R, t[17] = L) : L = t[17];
        var E;
        return t[18] !== p || t[19] !== L ? (E = u.jsx("div", {
            ref: p,
            children: L
        }), t[18] = p, t[19] = L, t[20] = E) : E = t[20], E
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.collapsed,
            a = e.hasPadding,
            i = e.productAttribution,
            l = e.size,
            s;
        return t[0] !== n || t[1] !== a || t[2] !== i || t[3] !== l ? (s = u.jsx(r("PolarisSuspenseWithErrorBoundary.react"), {
            children: u.jsx(d, {
                collapsed: n,
                hasPadding: a,
                productAttribution: i,
                size: l
            })
        }), t[0] = n, t[1] = a, t[2] = i, t[3] = l, t[4] = s) : s = t[4], s
    }
    l.default = m
}), 226)