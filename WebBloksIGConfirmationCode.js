__d("WebBloksIGConfirmationCode", ["WebBloksComponentContext", "WebBloksStyle", "nullthrows", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = e.node,
            n = t.getValues(),
            a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.executeCatch,
            l = n.digit_count !== null ? r("nullthrows")(n.digit_count) : 6,
            c = u(""),
            d = c[0],
            m = c[1];

        function p(e) {
            e.target.value = e.target.value.substring(0, l), m(e.target.value);
            var n = t.getExpression("on_change");
            n != null && i(t, n, [e.target.value])
        }
        for (var _ = [], f = 0; f < l; f++) _.push(s.createElement("div", babelHelpers.extends({}, {
            0: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p"
            },
            4: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p xskfcea x13fuv20 xamhcws"
            },
            2: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p x1diwwjn"
            },
            6: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p xskfcea x13fuv20 xamhcws x1diwwjn"
            },
            1: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p xbmvrgn"
            },
            5: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p xskfcea x13fuv20 xamhcws xbmvrgn"
            },
            3: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p x1diwwjn xbmvrgn"
            },
            7: {
                className: "x1fgtraw xl56j7k xr9ek0c xvy4d1p xskfcea x13fuv20 xamhcws x1diwwjn xbmvrgn"
            }
        } [(f >= d.length) << 2 | (f > 0) << 1 | (f < l - 1) << 0], {
            key: f
        })));
        var g = 24,
            h = g * (2 * l - 1),
            y = 36;
        return s.jsxs("div", {
            "data-bloks-name": t.styleId,
            children: [s.jsx("div", {
                className: "x138ruz1 xl56j7k x67bb7w x1n2onr6",
                children: s.jsx("input", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                    width: String(h + y) + "px"
                }), {
                    className: "x1yrzqix x9dqhi0 x1ejq31n x18oe1m7 x1sy0etr xstzfhl xbuiw85 x5n08af x26hppt x1q74xe4 x1fgtraw x1mggxy7 xexx8yu xyri2b x18d9i69 x1c1uobl xquy46f x1usv16b xexwhla xqn9uap x1o2p5dk x1vnlled x1d51z3f xuyawhz xcwdoar xbf5lw3 x1l9t207",
                    onInput: function(t) {
                        p(t)
                    },
                    type: "number"
                }))
            }), s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
                justifyContent: "center",
                left: String(y / 2) + "px",
                width: String(h) + "px"
            }), {
                children: _
            }))]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)