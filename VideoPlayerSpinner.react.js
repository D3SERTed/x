__d("VideoPlayerSpinner.react", ["CometLightweightVideoAttachmentContext", "FDSLoadingAnimation.react", "gkx", "react", "stylex", "useDebouncedValue"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useContext,
        d = 36,
        m = {
            spinner: {
                height: "xc9qbxq",
                insetInlineStart: "xbudbmw",
                opacity: "x1hc1fzr",
                position: "x10l6tqk",
                top: "xwa60dl",
                transform: "x11lhmoz",
                transitionDelay: "x5w5eug",
                transitionDuration: "x13dflua",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "xl405pv",
                width: "x14qfxbe",
                $$css: !0
            },
            spinnerHidden: {
                opacity: "xg01cxk",
                transitionDelay: "x2p8vrm",
                transitionDuration: "x13dflua",
                transitionProperty: "x1jl3cmp",
                transitionTimingFunction: "xl405pv",
                visibility: "xlshs6z",
                $$css: !0
            },
            spinnerSnappier: {
                transitionDelay: "x2p8vrm",
                $$css: !0
            },
            spinnerSnappierHidden: {
                transitionDelay: "x1ahifba",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.isVisible,
            o = r("useDebouncedValue")(n, n ? 200 : 500),
            a = c(r("CometLightweightVideoAttachmentContext")),
            i = a.isLightweightVideoAttachment;
        return u.jsx("div", babelHelpers.extends({}, (e || (e = r("stylex"))).props(m.spinner, r("gkx")("24333") ? [m.spinnerSnappier, !n && m.spinnerHidden, !n && m.spinnerSnappierHidden] : [!n && m.spinnerHidden]), {
            children: u.jsx(r("FDSLoadingAnimation.react"), {
                animationPaused: !o,
                color: i ? "media" : "default",
                size: d
            })
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)