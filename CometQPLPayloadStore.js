__d("CometQPLPayloadStore", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = null;

    function l(t) {
        e = t
    }

    function s() {
        return e != null ? e : window.pldmp
    }
    var u = null;

    function c(e) {
        u = e
    }

    function d() {
        return u != null ? u : window.plbs
    }
    i.storePayloadMap = l, i.getPayloadMap = s, i.storePayloadBytesSent = c, i.getPayloadBytesSent = d
}), 66)