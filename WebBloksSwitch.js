__d("WebBloksSwitch", ["WebBloksAppAccessibilityStyles", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksConstants", "WebBloksEnvironmentContext", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t, n, r = e.node,
            a = e.externalStyle,
            i = o("WebBloksTheme").useTheme().getTheme(),
            l = o("WebBloksEnvironmentContext").useWebBloksEnvironment().isRtl,
            c = o("WebBloksStyle").useStyle(r, a),
            d = c.wrapper,
            _ = c.wrapperProps,
            f = o("WebBloksComponentContext").useWebBloksContext(),
            g = o("WebBloksBooleanUtils").isTrue(r.get("checked")),
            h = u(g),
            y = h[0],
            C = h[1],
            b = o("WebBloksBooleanUtils").isFalse(r.get("enabled")) || _.disabled === !0,
            v = o("WebBloksBooleanUtils").isTrue(r.get("is_controlled")),
            S = function(t) {
                if (!b) {
                    v || C(t);
                    var e = r.getExpression("on_toggle");
                    e != null && f.executeCatch(r, e, [r, t, f])
                }
            },
            R = v ? g : y,
            L = (t = r.get("on_color")) != null ? t : r.get(b ? "track_color_disabled_on" : "track_color_on"),
            E = (n = r.get("off_color")) != null ? n : r.get(b ? "track_color_disabled_off" : "track_color_off"),
            k = r.get(b ? "thumb_color_disabled_on" : "thumb_color_on"),
            I = r.get(b ? "thumb_color_disabled_off" : "thumb_color_off"),
            T = function(t) {
                t.keyCode === o("WebBloksConstants").KEY_SPACE && t.preventDefault()
            },
            D = function(t) {
                b || (t.keyCode === o("WebBloksConstants").KEY_SPACE || t.keyCode === o("WebBloksConstants").KEY_RETURN) && S(!R)
            };
        return d(s.jsxs("div", babelHelpers.extends({
            className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, m.switch, m.innerShadow, b ? m.switchDisabled : m.switchEnabled, p.outlines),
            style: !R && E ? {
                background: o("WebBloksUtils").getRGBColorWithTheme(E, i)
            } : null,
            "aria-checked": R,
            onKeyDown: T,
            onKeyUp: D,
            role: "switch",
            tabIndex: 0
        }, _, {
            children: [s.jsx("div", {
                style: R && L ? {
                    background: o("WebBloksUtils").getRGBColorWithTheme(L, i)
                } : null,
                className: o("WebBloksStyle").classNames(m.background, R && m.backgroundActive)
            }), s.jsx("div", {
                style: R && k ? {
                    background: o("WebBloksUtils").getRGBColorWithTheme(k, i)
                } : !R && I ? {
                    background: o("WebBloksUtils").getRGBColorWithTheme(I, i)
                } : null,
                className: o("WebBloksStyle").classNames(m.slider, l ? m.sliderRight : m.sliderLeft, R && m.sliderActive, R && (l ? m.sliderActiveLeft : m.sliderActiveRight))
            }), s.jsx("input", {
                checked: R,
                disabled: b,
                onChange: function(t) {
                    S(t.target.checked)
                },
                tabIndex: -1,
                type: "checkbox",
                className: o("WebBloksStyle").classNames(m.switchInput, b ? m.switchInputDisabled : m.switchInputEnabled)
            })]
        })))
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = 28,
        m = o("WebBloksStyle").createStyles({
            background: {
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["switch-active"],
                borderRadius: d / 2,
                bottom: 0,
                boxSizing: "border-box",
                left: 0,
                opacity: 0,
                pointerEvents: "none",
                position: "absolute",
                right: 0,
                top: 0,
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-out"],
                transitionProperty: "opacity",
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-out"]
            },
            backgroundActive: {
                opacity: 1,
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-in"],
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-in"]
            },
            switchDisabled: {
                opacity: .4,
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-in"],
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-in"]
            },
            switchEnabled: {
                opacity: 1
            },
            innerShadow: {
                boxShadow: "inset 0 0 0 0.5px " + o("WebBloksTheme").WebBloksThemeVars["media-inner-border"]
            },
            slider: {
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["always-white"],
                borderRadius: 12,
                boxShadow: "0 1px 2px " + o("WebBloksTheme").WebBloksThemeVars["shadow-5"],
                height: 24,
                pointerEvents: "none",
                position: "absolute",
                top: 2,
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-out"],
                transitionProperty: "transform, background-color",
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-out"],
                width: 24
            },
            sliderLeft: {
                left: 2
            },
            sliderRight: {
                right: 2
            },
            sliderActive: {
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-in"],
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-in"]
            },
            sliderActiveLeft: {
                transform: "translateX(-24px)"
            },
            sliderActiveRight: {
                transform: "translateX(24px)"
            },
            switch: {
                flexShrink: 0,
                flexGrow: 0,
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars.divider,
                borderRadius: d / 2,
                boxSizing: "border-box",
                display: "inline-block",
                height: d,
                overflow: "hidden",
                padding: 0,
                position: "relative",
                transitionDuration: o("WebBloksTheme").WebBloksThemeVars["fds-duration-extra-short-out"],
                transitionProperty: "opacity",
                transitionTimingFunction: o("WebBloksTheme").WebBloksThemeVars["fds-animation-move-out"],
                width: 52
            },
            switchInput: {
                height: "100%",
                margin: 0,
                opacity: 0,
                outline: "none",
                padding: 0,
                position: "absolute",
                top: 0,
                width: "100%"
            },
            switchInputDisabled: {
                pointerEvents: "none"
            },
            switchInputEnabled: {
                cursor: "pointer"
            }
        }),
        p = o("WebBloksStyle").createStylesIfSupported({
            type: "selector",
            selector: ":focus-visible"
        }, {
            outlines: function(t) {
                var e;
                return e = {}, e[t + ":focus-visible"] = {
                    outline: o("WebBloksAppAccessibilityStyles").FOCUS_OUTLINE
                }, e
            }
        });
    l.default = c
}), 98)