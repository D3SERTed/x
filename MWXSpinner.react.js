__d("MWXSpinner.react", ["fbt", "CometScreenReaderText.react", "cr:5028", "cr:8931", "react", "react-strict-dom"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = function(t) {
            return t <= 12 ? 12 : t <= 16 ? 16 : t <= 24 ? 24 : 32
        };

    function d(e) {
        var t = e.color,
            a = e.size,
            i = e.xstyle,
            l = t === "disabled_DEPRECATED" ? "dark" : t;
        return n("cr:8931") != null ? u.jsxs(o("react-strict-dom").html.div, {
            children: [u.jsx(r("CometScreenReaderText.react"), {
                text: s._( /*BTDS*/ "Loading...")
            }), u.jsx(n("cr:8931"), {
                color: l,
                isDecorative: !0,
                size: a,
                xstyle: i
            })]
        }) : n("cr:5028") != null ? u.jsx(n("cr:5028"), {
            color: l === "blue" ? "blue" : "grey",
            size: c(16),
            xstyle: i
        }) : null
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)