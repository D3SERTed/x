__d("useCometAccessibilityAlerts", ["CometAccessibilityAnnouncement.react", "react", "useAccessibilityAlerts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.alerts;
        return t.map(function(e) {
            var t = e.key,
                n = e.message,
                o = e.options;
            return s.createElement(r("CometAccessibilityAnnouncement.react"), babelHelpers.extends({}, o, {
                key: t
            }), n)
        })
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c() {
        var e = r("useAccessibilityAlerts")(),
            t = e[0],
            n = e[1];
        return {
            accessibilityAlerts: s.jsx(u, {
                alerts: t
            }),
            triggerAccessibilityAlert: n
        }
    }
    l.default = c
}), 98)