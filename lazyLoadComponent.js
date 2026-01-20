__d("lazyLoadComponent", ["BootloaderResource", "cr:2448", "react"], (function(t, n, r, o, a, i, l) {
    var e = ["ref"],
        s, u = s || (s = o("react")),
        c = new Map;

    function d(e, t) {
        c.set(e, t)
    }

    function m(e) {
        return c.get(e)
    }

    function p(t) {
        var r = m(t);
        if (r) return r;

        function a(r) {
            var a = r.ref,
                i = a === void 0 ? void 0 : a,
                l = babelHelpers.objectWithoutPropertiesLoose(r, e),
                s = o("BootloaderResource").read(t);
            return n("cr:2448")(t), u.jsx(s, babelHelpers.extends({}, l, {
                ref: i
            }))
        }
        return a.displayName = a.name + " [from " + i.id + "]", a.displayName = "lazyLoadComponent(" + t.getModuleId() + ")", d(t, a), a
    }
    l.default = p
}), 98)