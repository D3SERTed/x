__d("IGDBadgeIconImpressionLoggingWrapper.react", ["MessengerWebUXLogger", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(4),
            n = e.children,
            a;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
            eventName: "visit_inbox"
        }, t[0] = a) : a = t[0];
        var i = r("MessengerWebUXLogger").useImpressionLoggerRef(a),
            l;
        return t[1] !== n || t[2] !== i ? (l = s.jsx("div", {
            ref: i,
            children: n
        }), t[1] = n, t[2] = i, t[3] = l) : l = t[3], l
    }
    l.default = u
}), 98)