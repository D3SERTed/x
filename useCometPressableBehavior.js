__d("useCometPressableBehavior", ["BasePlaceholderContext", "CometDangerouslySuppressInteractiveElementsContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useContext;

    function u() {
        var e = s(r("BasePlaceholderContext")),
            t = s(r("CometDangerouslySuppressInteractiveElementsContext"));
        return {
            isPlaceholder: e,
            suppressInteractiveElements: t
        }
    }
    l.default = u
}), 98)