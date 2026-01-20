__d("PolarisStoryCreationUtils", ["Promise", "getRGBString_NOT_SSR_SAFE_DO_NOT_USE"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;

    function c(e, t, n) {
        var r = {
                croppedHeight: e.height,
                croppedWidth: e.width,
                offsetLeft: 0,
                offsetTop: 0
            },
            o = t / n,
            a = e.width / e.height;
        if (o > a) {
            var i = e.width / o,
                l = (e.height - i) / 2;
            return babelHelpers.extends({}, r, {
                croppedHeight: i,
                offsetTop: l
            })
        } else if (a > o) {
            var s = e.height * o,
                u = (e.width - s) / 2;
            return babelHelpers.extends({}, r, {
                croppedWidth: s,
                offsetLeft: u
            })
        }
        return r
    }

    function d() {
        return new(u || (u = n("Promise")))(function(e, t) {
            navigator.geolocation.getCurrentPosition(function(t) {
                e(t)
            }, function(e) {
                t(e)
            })
        })
    }
    var m = {
            CURVE: "curve",
            DOT: "dot",
            END: "end"
        },
        p = {
            CHISEL: "chisel",
            ERASER: "eraser",
            MAGIC: "magic",
            MARKER: "marker"
        },
        _ = {
            black: "black",
            blue: (s = r("getRGBString_NOT_SSR_SAFE_DO_NOT_USE"))("blue-5"),
            green: s("green-5"),
            orange: s("orange-5"),
            pink: s("pink-5"),
            purple: s("purple-5"),
            white: "white",
            yellow: s("yellow-5")
        },
        f = {
            black: "black",
            blue: "blue-5",
            green: "green-5",
            orange: "orange-5",
            pink: "pink-5",
            purple: "purple-5",
            white: "white",
            yellow: "yellow-5"
        },
        g = (e = {}, e[_.yellow] = 1, e[_.orange] = 2, e[_.pink] = 3, e[_.purple] = 4, e[_.blue] = 5, e[_.green] = 6, e[_.black] = 7, e[_.white] = 8, e);

    function h(e) {
        return Object.keys(e).map(function(t) {
            return [t, e[t]]
        }).sort(function(e, t) {
            return e[1] - t[1]
        }).map(function(e) {
            return e[0]
        })
    }
    var y = h(g),
        C = h(g),
        b = "trash_button_id",
        v = "text",
        S = "placed",
        R = 1,
        L = 22,
        E = 22,
        k = 600,
        I = 52 / E - 1e-6,
        T = {
            GRID_DIV: "gridDiv",
            STICKER: "sticker"
        };
    l.getCropInfo = c, l.getPosition = d, l.LINE_TYPE = m, l.BRUSHES = p, l.TEXT_COLORS_ENUM = _, l.DRAW_COLORS_ENUM = f, l.TEXT_COLORS = y, l.DRAW_COLORS = C, l.TRASH_ID = b, l.TEXT_TYPE = v, l.PLACED_TYPE = S, l.MIN_BRUSH_SIZE = R, l.MAX_BRUSH_SIZE = L, l.DEFAULT_FONT_SIZE = E, l.DEFAULT_FONT_WEIGHT = k, l.MAX_SCALE = I, l.TRAY_ITEM_IDS = T
}), 98)