__d("SCIsolationRollout", ["gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e.startsWith("FBLQ:") || e.startsWith("GRAPHQL:") || e.startsWith("FBGQLS:") || e.startsWith("IGGQLS:") ? !0 : e === "MLCInternCollab" || e === "MLCCollab" ? r("gkx")("3193") : !1
    }
    l.shouldUseSCIsolation = e
}), 98)