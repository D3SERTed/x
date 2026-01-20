__d("VideoPlayerControlsGroups.react", ["VideoControlsContainerFocusedContext", "VideoPlayerControlsHiddenContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext;

    function c(e) {
        var t = e.children,
            n = e.isVisible,
            o = n === void 0 ? !0 : n,
            a = e.noPaddingEnd,
            i = a === void 0 ? !1 : a,
            l = e.noPaddingStart,
            c = l === void 0 ? !1 : l,
            d = u(r("VideoControlsContainerFocusedContext")),
            m = o || d,
            p = u(r("VideoPlayerControlsHiddenContext"));
        return s.jsx("div", babelHelpers.extends({}, {
            0: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x1gabggj x18d9i69 xaso8d8 x1fmh03i x47corl"
            },
            4: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x18d9i69 xaso8d8 xyri2b x1fmh03i x47corl"
            },
            2: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x1gabggj x18d9i69 x1c1uobl x1fmh03i x47corl"
            },
            6: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x18d9i69 xyri2b x1c1uobl x1fmh03i x47corl"
            },
            1: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x1gabggj x18d9i69 xaso8d8 x1hc1fzr"
            },
            5: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x18d9i69 xaso8d8 xyri2b x1hc1fzr"
            },
            3: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x1gabggj x18d9i69 x1c1uobl x1hc1fzr"
            },
            7: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 xexx8yu x18d9i69 xyri2b x1c1uobl x1hc1fzr"
            }
        } [!!i << 2 | !!c << 1 | !!m << 0], {
            children: s.jsx(r("VideoPlayerControlsHiddenContext").Provider, {
                value: p || !m,
                children: t
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d(e) {
        var t = e.children,
            n = e.isVisible,
            o = n === void 0 ? !0 : n,
            a = e.noPaddingEnd,
            i = e.noPaddingStart,
            l = u(r("VideoControlsContainerFocusedContext")),
            c = o || l,
            d = u(r("VideoPlayerControlsHiddenContext"));
        return s.jsx("div", babelHelpers.extends({}, {
            0: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 x1iyjqo2 x1fmh03i x47corl"
            },
            1: {
                className: "x6s0dn4 x78zum5 x1q0g3np x2lah0s xozqiw3 x1iyjqo2 x1hc1fzr"
            }
        } [!!c << 0], {
            children: s.jsx(r("VideoPlayerControlsHiddenContext").Provider, {
                value: d || !c,
                children: t
            })
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.Contracted = c, l.Expanded = d
}), 98)