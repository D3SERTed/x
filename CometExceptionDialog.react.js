__d("CometExceptionDialog.react", ["BaseModal.react", "CometExceptionDialog", "FDSCometExceptionDialog.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("CometExceptionDialog").getInjectedImplementation();
        return s.jsx(r("BaseModal.react"), {
            stackingBehavior: "above-everything",
            children: t == null ? s.jsx(r("FDSCometExceptionDialog.react"), babelHelpers.extends({}, e)) : s.jsx(t, babelHelpers.extends({}, e))
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)