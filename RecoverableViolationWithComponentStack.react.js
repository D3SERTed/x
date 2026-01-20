__d("RecoverableViolationWithComponentStack.react", ["FBLogger", "cr:7063", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t, n = e.errorMessage,
            o = e.messageParams,
            a = e.project;
        throw (t = r("FBLogger")(a).blameToPreviousFrame()).mustfixThrow.apply(t, [n].concat(o != null ? o : []))
    }
    u.displayName = u.name + " [from " + i.id + "]";

    function c(e) {
        var t = e.errorMessage,
            r = e.fallback,
            o = e.messageParams,
            a = e.projectName;
        return s.jsx(n("cr:7063"), {
            context: {
                project: a,
                type: "error"
            },
            fallback: function() {
                return r != null ? r : null
            },
            children: s.jsx(u, {
                errorMessage: t,
                messageParams: o,
                project: a
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)