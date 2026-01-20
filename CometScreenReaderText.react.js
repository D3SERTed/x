__d("CometScreenReaderText.react", ["BaseView.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["text"],
        s, u = s || (s = o("react")),
        c = {
            visuallyHidden: {
                clip: "xzpqnlu",
                clipPath: "x1hyvwdk",
                fontSize: "x14bfe9o",
                height: "xjm9jq1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x10l6tqk",
                width: "x1i1rx1s",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.text,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseView.react"), babelHelpers.extends({}, o, {
            xstyle: c.visuallyHidden,
            children: n
        }))
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)