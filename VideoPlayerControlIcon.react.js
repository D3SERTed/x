__d("VideoPlayerControlIcon.react", ["BaseFocusRing.react", "BaseTooltip.react", "CometPressable.react", "CometTooltipImpl.react", "FDSIcon.react", "VideoPlayerControlsHiddenContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["tooltipOffsetY", "children"],
        s = ["color", "disabled", "icon", "label", "tooltip", "tooltipAlign", "tooltipImpl", "tooltipOffsetY"],
        u, c = u || (u = o("react")),
        d = u.useContext,
        m = {
            default: {
                backgroundColor: "xjbqb8w",
                borderTop: "x76ihet",
                borderInlineEnd: "xtmcdsl",
                borderBottom: "x112ta8",
                borderInlineStart: "x4gj9lk",
                cursor: "x1ypdohk",
                display: "x1rg5ohu",
                height: "x1qx5ct2",
                marginTop: "x1k70j0n",
                marginInlineEnd: "xbelrpt",
                marginBottom: "xzueoph",
                marginInlineStart: "xdzw4kq",
                opacity: "x1iy03kw",
                outline: "x1a2a7pz",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                ":hover_opacity": "x1o7uuvo",
                $$css: !0
            },
            disabled: {
                cursor: "xt0e3qv",
                opacity: "xbyyjgo",
                ":hover_opacity": "xj34u2y",
                $$css: !0
            },
            dropShadow: {
                filter: "x1qo4wvw",
                $$css: !0
            }
        };

    function p(t) {
        var n = t.tooltipOffsetY,
            o = t.children,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = Math.min(0, n != null ? n : 0);
        return c.jsx("span", {
            className: "xuk3077 x78zum5 x14atkfc",
            style: {
                marginTop: i
            },
            children: c.jsx(r("BaseTooltip.react"), babelHelpers.extends({}, a, {
                children: c.jsx("span", {
                    className: "xuk3077 x78zum5 x14atkfc",
                    style: {
                        paddingTop: -i
                    },
                    children: typeof o == "function" ? o(void 0) : o
                })
            }))
        })
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _(e) {
        var t = e.color,
            n = t === void 0 ? "white" : t,
            o = e.disabled,
            a = e.icon,
            i = e.label,
            l = e.tooltip,
            u = l === void 0 ? null : l,
            _ = e.tooltipAlign,
            f = _ === void 0 ? "start" : _,
            g = e.tooltipImpl,
            h = e.tooltipOffsetY,
            y = babelHelpers.objectWithoutPropertiesLoose(e, s),
            C = d(r("VideoPlayerControlsHiddenContext"));
        return c.jsx(p, {
            align: f,
            position: "above",
            tooltip: u,
            tooltipImpl: g != null ? g : r("CometTooltipImpl.react"),
            tooltipOffsetY: h,
            children: c.jsx(r("BaseFocusRing.react"), {
                children: function(t) {
                    return c.jsx(r("CometPressable.react"), babelHelpers.extends({}, y, {
                        disabled: o,
                        display: "inline",
                        label: i,
                        overlayDisabled: !0,
                        testid: void 0,
                        xstyle: [m.default, o === !0 && m.disabled, t, C === !0 && m.dropShadow],
                        children: c.jsx(r("FDSIcon.react"), {
                            color: n,
                            icon: a,
                            size: 20
                        })
                    }))
                }
            })
        })
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 98)