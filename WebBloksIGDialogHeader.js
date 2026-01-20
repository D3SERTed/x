__d("WebBloksIGDialogHeader", ["fbt", "PolarisIGCoreDialogCircleMedia", "PolarisIGTheme.react", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.node,
            n = t.get("image_url"),
            a = t.get("dark_mode_image_url"),
            i = t.get("header_render_type"),
            l = o("PolarisIGTheme.react").useTheme(),
            c = l.getTheme(),
            d = s._( /*BTDS*/ "Dialog header image"),
            m = c === o("PolarisIGTheme.react").IGTheme.Light ? n : a;
        if (m == null) return null;
        var p = null,
            _ = 32,
            f = o("WebBloksStyle").getStyleProps({
                height: "96px",
                objectFit: "cover",
                width: "96px"
            });
        switch (i) {
            case "rectangle":
            case "full_width":
                p = u.jsx("img", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                    objectFit: "cover",
                    width: "100%"
                }), {
                    alt: d,
                    src: m
                })), _ = 0;
                break;
            case "square":
                p = u.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto"
                }), {
                    children: u.jsx("img", babelHelpers.extends({}, f, {
                        alt: d,
                        src: m
                    }))
                }));
                break;
            case "circle":
            default:
                p = u.jsx(r("PolarisIGCoreDialogCircleMedia"), {
                    icon: u.jsx("img", babelHelpers.extends({}, f, {
                        alt: d,
                        src: m
                    }))
                })
        }
        return u.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            marginTop: _
        }), {
            "data-bloks-name": t.styleId,
            children: p
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)