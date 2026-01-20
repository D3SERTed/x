__d("CometAccessibilityAnnouncement.react", ["react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            offscreenAccessibilityElement: {
                clip: "xzpqnlu",
                clipPath: "x1hyvwdk",
                height: "xjm9jq1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x10l6tqk",
                userSelect: "x87ps6o",
                width: "x1i1rx1s",
                $$css: !0
            }
        };

    function c(e) {
        var t = e.assertive,
            n = t === void 0 ? !1 : t,
            r = e.children,
            a = r === void 0 ? null : r,
            i = e.isVisible,
            l = i === void 0 ? !1 : i,
            c = e.role,
            d = c === void 0 ? "alert" : c;
        return s.jsx(o("react-strict-dom").html.div, {
            "aria-atomic": !0,
            "aria-live": n ? "assertive" : "polite",
            role: d,
            style: [l === !1 && u.offscreenAccessibilityElement],
            children: a
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)