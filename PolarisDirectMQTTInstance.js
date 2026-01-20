__d("PolarisDirectMQTTInstance", ["PolarisDirectLogger", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("requireDeferred")("PolarisDirectMQTT").__setRef("PolarisDirectMQTTInstance"),
        s = null,
        u = new Set;

    function c() {
        return s
    }

    function d(e) {
        return u.add(e),
            function() {
                u.delete(e)
            }
    }

    function m(t, n, r, a) {
        var i = new(o("PolarisDirectLogger")).DirectLogger("DirectMQTTInstance", a);
        return i.debugTrace("lazy_load_start"), e.load().then(function(e) {
            return e.DirectMQTT
        }).then(function(e) {
            return i.debugTrace("lazy_load_end"), s ? (i.debugTrace("disconnect_existing"), s.disconnect()) : i.debugTrace("nothing_to_disconnect"), s = new e({
                seq_id: t,
                snapshot_app_version: "web",
                snapshot_at_ms: n,
                subscription_type: r
            }, a), u.forEach(function(e) {
                e(s)
            }), window.__mqtt = s, s
        }, function(e) {
            return i.logError("lazy_load_failed", e), null
        })
    }
    l.getMqttInstance = c, l.subscribeToMQTTCreated = d, l.createMqttInstance = m
}), 98)