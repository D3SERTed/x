__d("BaseTooltipBelowCarat.svg.react", ["fbt", "react", "stylex"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = u || (u = o("react"));

    function d(t) {
        var n = t.fillXStyle;
        return c.jsxs("svg", {
            fill: "none",
            height: "8",
            style: {
                transform: "scaleY(-1)"
            },
            title: "tooltip carat",
            viewBox: "0 0 21 8",
            width: "21",
            xmlns: "http://www.w3.org/2000/svg",
            children: [c.jsx("title", {
                id: "tooltipCaratTitle",
                children: s._( /*BTDS*/ "Tooltip Below Carat")
            }), c.jsx("path", babelHelpers.extends({}, (e || (e = r("stylex"))).props(n), {
                clipRule: "evenodd",
                d: "M0 0C4 0 7.819 8 10.5 8C13.1815 8 17.0005 0 21 0H0Z",
                fill: "black",
                fillRule: "evenodd"
            }))]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)