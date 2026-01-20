__d("XPlatReactSVG", ["react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "title", "xstyle"],
        s, u, c = u || (u = o("react"));

    function d(t) {
        var n = t.children,
            o = t.title,
            a = t.xstyle,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return c.jsxs("svg", babelHelpers.extends({}, i, (s || (s = r("stylex"))).props(a), {
            children: [o != null && c.jsx("title", {
                children: o
            }), n]
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        var t = e.children;
        return c.jsx("defs", {
            children: t
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        return c.jsx("path", babelHelpers.extends({}, e))
    }
    p.displayName = p.name + " [from " + i.id + "]";

    function _(e) {
        return c.jsx("circle", babelHelpers.extends({}, e))
    }
    _.displayName = _.name + " [from " + i.id + "]";

    function f(e) {
        return c.jsx("ellipse", babelHelpers.extends({}, e))
    }
    f.displayName = f.name + " [from " + i.id + "]";

    function g(e) {
        return c.jsx("clipPath", babelHelpers.extends({}, e))
    }
    g.displayName = g.name + " [from " + i.id + "]";

    function h(e) {
        return c.jsx("g", babelHelpers.extends({}, e))
    }
    h.displayName = h.name + " [from " + i.id + "]";

    function y(e) {
        return c.jsx("linearGradient", babelHelpers.extends({}, e))
    }
    y.displayName = y.name + " [from " + i.id + "]";

    function C(e) {
        return c.jsx("radialGradient", babelHelpers.extends({}, e))
    }
    C.displayName = C.name + " [from " + i.id + "]";

    function b(e) {
        return c.jsx("pattern", babelHelpers.extends({}, e))
    }
    b.displayName = b.name + " [from " + i.id + "]";

    function v(e) {
        return c.jsx("polyline", babelHelpers.extends({}, e))
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S(e) {
        return c.jsx("rect", babelHelpers.extends({}, e))
    }
    S.displayName = S.name + " [from " + i.id + "]";

    function R(e) {
        return c.jsx("use", babelHelpers.extends({}, e))
    }
    R.displayName = R.name + " [from " + i.id + "]";

    function L(e) {
        return c.jsx("stop", babelHelpers.extends({}, e))
    }
    L.displayName = L.name + " [from " + i.id + "]";

    function E(e) {
        return c.jsx("mask", babelHelpers.extends({}, e))
    }
    E.displayName = E.name + " [from " + i.id + "]";

    function k(e) {
        return c.jsx("line", babelHelpers.extends({}, e))
    }
    k.displayName = k.name + " [from " + i.id + "]", l.Svg = d, l.Defs = m, l.Path = p, l.Circle = _, l.Ellipse = f, l.ClipPath = g, l.G = h, l.LinearGradient = y, l.RadialGradient = C, l.Pattern = b, l.Polyline = v, l.Rect = S, l.Use = R, l.Stop = L, l.Mask = E, l.Line = k
}), 98)