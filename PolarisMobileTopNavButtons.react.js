__d("PolarisMobileTopNavButtons.react", ["IGDSBox.react", "IGDSButton.react", "PolarisLoggedOutUpsellExposureV2", "PolarisNavigationLayoutContext", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            button: {
                borderTopStyle: "x1ejq31n",
                borderInlineEndStyle: "x18oe1m7",
                borderBottomStyle: "x1sy0etr",
                borderInlineStartStyle: "xstzfhl",
                height: "xc9qbxq",
                ":visited_color": "x17kgsl5",
                ":visited_textDecoration": "x1nu1rmx",
                $$css: !0
            },
            noPadding: {
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            onMediaButton: {
                borderStartStartRadius: "x1142k65",
                borderStartEndRadius: "x9okykr",
                borderEndEndRadius: "x3hdh8v",
                borderEndStartRadius: "xr0m5pc",
                $$css: !0
            }
        },
        c = 140;

    function d(e) {
        var t = o("react-compiler-runtime").c(11),
            n = e.alwaysWhiteText,
            a = e.applyMarginEnd,
            i = e.disablePadding,
            l = e.href,
            d = e.isSecondary,
            m = e.label,
            p = e.onClick,
            _ = a === void 0 ? !1 : a,
            f = i === void 0 ? !1 : i,
            g = _ && !n ? 4 : 0,
            h = n ? "white" : d ? "secondary_link" : "primary_link",
            y = f && u.noPadding,
            C;
        t[0] !== y ? (C = [u.button, y], t[0] = y, t[1] = C) : C = t[1];
        var b;
        t[2] !== l || t[3] !== m || t[4] !== p || t[5] !== h || t[6] !== C ? (b = s.jsx(r("IGDSButton.react"), {
            href: l,
            label: m,
            onClick: p,
            shouldPreloadLink: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
            variant: h,
            xstyle: C
        }), t[2] = l, t[3] = m, t[4] = p, t[5] = h, t[6] = C, t[7] = b) : b = t[7];
        var v;
        return t[8] !== g || t[9] !== b ? (v = s.jsx(r("IGDSBox.react"), {
            alignContent: "center",
            alignItems: "center",
            direction: "row",
            children: s.jsx(r("IGDSBox.react"), {
                marginEnd: g,
                maxWidth: c,
                children: b
            })
        }), t[8] = g, t[9] = b, t[10] = v) : v = t[10], v
    }

    function m(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.href,
            a = e.label,
            i = e.linkProps,
            l = e.onClick,
            d = e.variant,
            m = e.xstyle,
            p = o("PolarisNavigationLayoutContext").usePolarisNavigationLayoutContext(),
            _ = p.enableTopNavOnMediaStyling,
            f = i == null ? n : void 0,
            g = _ && u.onMediaButton,
            h;
        t[0] !== g || t[1] !== m ? (h = [u.button, g, m], t[0] = g, t[1] = m, t[2] = h) : h = t[2];
        var y;
        return t[3] !== a || t[4] !== i || t[5] !== l || t[6] !== f || t[7] !== h || t[8] !== d ? (y = s.jsx(r("IGDSBox.react"), {
            maxWidth: c,
            children: s.jsx(r("IGDSButton.react"), {
                href: f,
                label: a,
                linkProps: i,
                onClick: l,
                shouldPreloadLink: r("PolarisLoggedOutUpsellExposureV2").xplatform.enable_faster_nav_for_cta,
                variant: d,
                xstyle: h
            })
        }), t[3] = a, t[4] = i, t[5] = l, t[6] = f, t[7] = h, t[8] = d, t[9] = y) : y = t[9], y
    }
    l.SecondaryCTAButton = d, l.PrimaryCTAButton = m
}), 98)