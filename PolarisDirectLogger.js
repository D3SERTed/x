__d("PolarisDirectLogger", ["FBLogger", "InstagramWebDirectFalcoEvent", "PolarisLogger", "PolarisLoggerUtils", "PolarisPigeonLogger", "cr:5941", "isObject", "keyMirror"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("keyMirror")({
            direct_inbox: null,
            direct_recipient_list: null,
            ig_direct: null,
            ig_direct_realtime: null
        }),
        s = (function() {
            function e(e, t) {
                this.$2 = t, this.$1 = e
            }
            var t = e.prototype;
            return t.getDebugId = function() {
                return this.$2 || ""
            }, t.logError = function(t, n, a) {
                a === void 0 && (a = {});
                var e;
                n instanceof Error ? (r("FBLogger")("ig_web").warn(n.message), e = {
                    errorMessage: n.message,
                    message: t,
                    name: n.name,
                    stack: n.stack
                }) : r("isObject")(n) ? (r("FBLogger")("ig_web").warn(t), e = babelHelpers.extends({}, n, {
                    message: t
                })) : (r("FBLogger")("ig_web").warn(t), e = {
                    error: JSON.stringify(n),
                    message: t
                }), this.logDirectEvent("error", babelHelpers.extends({}, e, o("PolarisLoggerUtils").stripExtraData(a)))
            }, e.logError = function(n, r, a, i) {
                i === void 0 && (i = {}), new e(n).logError(r, a, o("PolarisLoggerUtils").stripExtraData(i))
            }, e.debugTrace = function(n, r, o) {
                new e(n).debugTrace(r, o)
            }, t.$3 = function() {
                return this.$2 != null ? "[" + this.$2 + "," + this.$1 + "]," : "[" + this.$1 + "],"
            }, t.debugTrace = function(t, r) {
                n("cr:5941") == null || n("cr:5941").appendMqttLog("" + this.$3() + t, r)
            }, t.logDirectEvent = function(t, a) {
                var e = this;
                a === void 0 && (a = {});
                var i = a ? JSON.stringify(o("PolarisLoggerUtils").stripExtraData(a)) : void 0,
                    l = o("PolarisLogger").getExtra({
                        event_name: t,
                        mqtt_data: i
                    });
                r("InstagramWebDirectFalcoEvent").log(function() {
                    return {
                        event_name: t,
                        frontend_env: l.frontend_env,
                        ig_userid: l.ig_userid,
                        module: e.$1,
                        mqtt_data: i != null ? i : ""
                    }
                }), n("cr:5941") == null || n("cr:5941").appendMqttLog("" + this.$3() + t, o("PolarisLoggerUtils").stripExtraData(a))
            }, e.logDirectEvent = function(n, r, o) {
                o === void 0 && (o = {}), new e(n).logDirectEvent(r, o)
            }, t.logDirectClientEvent = function(t, r, a, i, l) {
                a === void 0 && (a = {});
                var e = o("PolarisLogger").getExtra({
                    extra: a,
                    sampling_frequency: 1
                });
                o("PolarisLogger").logPigeonEvent(o("PolarisPigeonLogger").createEvent(t, e, babelHelpers.extends({}, l, {
                    module: r
                })), i), n("cr:5941") == null || n("cr:5941").appendMqttLog("" + this.$3() + t, e)
            }, e.logDirectClientEvent = function(n, r, o, a, i) {
                o === void 0 && (o = {}), new e(r).logDirectClientEvent(n, r, o, a, i)
            }, e
        })();
    l.DIRECT_CONTAINER_MODULES = e, l.DirectLogger = s
}), 98)