__d("WebBloksAbstractButton", ["WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["accessibility_label", "badge_count", "className", "icon", "role", "tabIndex", "title", "trailing"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n, r = t.accessibility_label,
            a = t.badge_count,
            i = t.className,
            l = t.icon,
            s = t.role,
            c = s === void 0 ? "button" : s,
            m = t.tabIndex,
            p = m === void 0 ? 0 : m,
            _ = t.title,
            f = t.trailing,
            g = babelHelpers.objectWithoutPropertiesLoose(t, e),
            h = o("WebBloksComponentContext").useWebBloksContext(),
            y = h.objectSet;
        if (l == null && _ == null) return null;
        var C = d.abstractButton,
            b = _ == null,
            v = (n = _ != null ? _ : r) != null ? n : "",
            S = null;
        if (l != null) {
            var R = y.environment,
                L = R.AssetRenderer,
                E = R.logger;
            if (!L) E.mustfix("Trying to render an asset, but AssetRenderer is not defined for %s", JSON.stringify(l));
            else {
                var k = {};
                v && (k.alt = "", b || (k.className = d.marginRight4)), S = u.jsx(L, babelHelpers.extends({
                    src: l
                }, k))
            }
        }
        return u.jsxs(u.Fragment, {
            children: [u.jsxs("div", babelHelpers.extends({
                role: c,
                tabIndex: p
            }, g, {
                className: o("WebBloksStyle").classNames(f === !0 ? d.TrailingButton : "", C, i),
                children: [S, b ? u.jsx("span", {
                    className: d.abstractButton + "_accessible_elem",
                    children: v
                }) : v]
            })), a != null && a > 0 ? a : void 0]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = o("WebBloksStyle").createStyles({
        TrailingButton: {
            backgroundColor: "transparent",
            border: "none",
            color: "rgb(23, 99, 207)"
        },
        marginRight4: {
            marginRight: 4
        },
        abstractButton: function(t) {
            var e;
            return e = {}, e[t] = {
                cursor: "pointer",
                display: "inline-block",
                textDecoration: "none",
                whiteSpace: "nowrap",
                padding: "1px 6px"
            }, e[".gecko " + t + ":focus"] = {
                outline: "1px dotted #3b5998",
                outlineColor: "invert"
            }, e[t + ":hover"] = {
                textDecoration: "none"
            }, e[t + " + " + t] = {
                marginLeft: 4
            }, e[t + "_accessible_elem"] = {
                clip: "rect(1px, 1px, 1px, 1px)",
                height: 1,
                overflow: "hidden",
                position: "absolute",
                whiteSpace: "nowrap",
                width: 1
            }, e
        }
    });
    l.default = c
}), 98)