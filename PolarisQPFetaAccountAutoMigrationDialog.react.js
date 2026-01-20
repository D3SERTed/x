__d("PolarisQPFetaAccountAutoMigrationDialog.react", ["FXFetaMigrationMomentPromptDialog.entrypoint", "react", "react-compiler-runtime", "useIGDSEntryPointDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = e || (e = r("react")),
        d = u.useEffect,
        m = u.useRef;

    function p() {
        var e = o("react-compiler-runtime").c(4),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {}, e[0] = t) : t = e[0];
        var n = r("useIGDSEntryPointDialog")(r("FXFetaMigrationMomentPromptDialog.entrypoint"), t, void 0, _),
            a = n[0],
            i = m(!1),
            l, s;
        return e[1] !== a ? (l = function() {
            i.current === !1 && (i.current = !0, a({
                routeProps: {
                    noticeType: "IG_MIGRATION_MOMENT_NOTICE"
                }
            }))
        }, s = [a], e[1] = a, e[2] = l, e[3] = s) : (l = e[2], s = e[3]), d(l, s), null
    }

    function _() {
        return c.jsx("div", {})
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = p
}), 98)