__d("WAGlobals", ["WAJids", "WALogger", "err"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null;

    function u(e) {
        s = e
    }

    function c() {
        if (s == null) throw r("err")("WaMsgr api called before set");
        return s
    }

    function d() {
        var e;
        return (e = c().myJids) == null ? void 0 : e.deviceJid
    }

    function m() {
        var e;
        return (e = c().myJids) == null ? void 0 : e.userJid
    }

    function p(e) {
        return o("WAJids").extractUserJid(e) === o("WAJids").extractUserJid(d())
    }

    function _() {
        return c().config
    }

    function f() {
        return c().dependencies
    }
    var g = "WAOneQueue is not defined";

    function h() {
        var t = c().waOneQueue;
        if (t == null) throw o("WALogger").ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["", ""])), g), r("err")(g);
        return t
    }

    function y() {
        return c().hmacKey
    }
    l.setGlobals = u, l.getMyDeviceJid = d, l.getMyUserJid = m, l.isPeerDevice = p, l.getConfig = _, l.getDependencies = f, l.getWaOneQueue = h, l.getHMACKey = y
}), 98)