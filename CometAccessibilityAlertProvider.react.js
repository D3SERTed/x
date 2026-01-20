__d("CometAccessibilityAlertProvider.react", ["CometTriggerAccessibilityAlertContext", "react", "useCometAccessibilityAlerts"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.children,
            n = r("useCometAccessibilityAlerts")(),
            o = n.accessibilityAlerts,
            a = n.triggerAccessibilityAlert;
        return s.jsxs(r("CometTriggerAccessibilityAlertContext").Provider, {
            value: a,
            children: [t, o]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)