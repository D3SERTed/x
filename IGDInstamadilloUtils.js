__d("IGDInstamadilloUtils", ["IGDThreadTTLCUtils", "LSThreadBitOffset", "gkx", "isInstamadillo"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return (e == null ? void 0 : e.transportKey) === "Instamadillo"
    }

    function s(e) {
        return e == null ? !1 : o("LSThreadBitOffset").has(214, e)
    }

    function u(e) {
        return e == null ? !1 : o("LSThreadBitOffset").has(212, e)
    }

    function c(e) {
        return e == null ? !1 : o("LSThreadBitOffset").has(38, e)
    }

    function d(e) {
        return e == null ? !1 : o("LSThreadBitOffset").has(211, e)
    }

    function m(e) {
        var t = s(e),
            n = p(e);
        return n || t
    }

    function p(e) {
        if (r("gkx")("6650")) return !1;
        var t = c(e),
            n = s(e),
            a = o("IGDThreadTTLCUtils").threadHasInstamadilloTTLCCapability(e);
        return t && (n || a)
    }

    function _(t, n) {
        var r = e(t) && t.ephemeralExpirationTs != null;
        return n && r || !n && !r
    }

    function f(t) {
        var n = e(t);
        return n ? r("isInstamadillo")() : !0
    }
    l.isInstamadilloMessage = e, l.isInstamadilloCutover = s, l.isInstamadilloDMToggleEnabled = u, l.isIGDDisappearingModeEnabled = c, l.isInstamadilloTransportEnabled = d, l.isInstamadilloHardblockEnabled = m, l.isDMHardblockedEnabled = p, l.shouldRenderMessageReply = _, l.canMutateIGDMessage = f
}), 98)