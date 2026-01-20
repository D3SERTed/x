__d("PolarisCallGatingHelpers", ["PolarisUA", "RTWebIncomingRingConfiguration", "gkx", "justknobx", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e() {
        return !(u() || c())
    }

    function s() {
        return r("gkx")("24007")
    }

    function u() {
        return r("gkx")("24007")
    }

    function c() {
        return !o("PolarisUA").isDesktop() || !o("RTWebIncomingRingConfiguration").isSupportedClient()
    }

    function d() {
        return e() ? !r("justknobx")._("471") : !1
    }

    function m() {
        return r("qex")._("83") === !0
    }
    l.isWebCallingEnabled = e, l.isVerifiedUserAndCallingEnabled = s, l.isIncomingCallEnabled = d, l.isCallsPathMigrationEnabled = m
}), 98)