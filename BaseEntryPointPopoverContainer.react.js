__d("BaseEntryPointPopoverContainer.react", ["CometRelay", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["entryPointParams", "entryPointReference", "load", "otherProps"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useLayoutEffect,
        m = c.useMemo;

    function p(t) {
        var n = t.entryPointParams,
            r = t.entryPointReference,
            a = t.load,
            i = t.otherProps,
            l = babelHelpers.objectWithoutPropertiesLoose(t, e),
            s = m(function() {
                return babelHelpers.extends({}, i, l)
            }, [i, l]);
        return d(function() {
            r == null && a()
        }, [r, a]), r == null ? null : u.jsx(o("CometRelay").EntryPointContainer, {
            entryPointReference: r,
            props: s
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)