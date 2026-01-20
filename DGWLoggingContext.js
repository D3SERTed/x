__d("DGWLoggingContext", ["$InternalEnum", "DgwClientFalcoEvent", "ODS", "Random"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "dgw_client",
        u = n("$InternalEnum")({
            STREAM_GROUP_COMPONENT: "WebStreamGroup",
            GROUPED_STREAM_COMPONENT: "GroupedWebStream",
            WEBSOCKET_TRANSPORT_COMPONENT: "WebSocketTransport",
            ACK_MANAGER_COMPONENT: "WebStreamAckManager",
            CODEC_COMPONENT: "WebCodec",
            RAW_CLIENT: "RAWDGWClient",
            PINGER: "DGWPinger"
        }),
        c = {
            VERBOSE: -1,
            INFO: 0,
            WARNING: 1,
            ERROR: 2,
            FATAL: 3
        };

    function d(e) {
        switch (e) {
            case u.GROUPED_STREAM_COMPONENT:
            case u.ACK_MANAGER_COMPONENT:
                return !0;
            default:
                return !1
        }
    }
    var m = (function() {
        function t(e, t, n, r, o, a, i) {
            a === void 0 && (a = !1), i === void 0 && (i = !1), this.$5 = "" + e, this.$1 = t, this.$4 = n, this.$3 = r, this.sgTransportId = o, this.$2 = a, this.$6 = i
        }
        t.bumpODSKey = function(n, r, a) {
            if (a === void 0 && (a = 1), !!o("Random").coinflip(a)) {
                var t = n + "." + r;
                (e || (e = o("ODS"))).bumpEntityKey(3589, "dgw_web_client", t, a)
            }
        };
        var n = t.prototype;
        return n.bumpODSKey = function(n, r, a) {
            if (a === void 0 && (a = 1), !!o("Random").coinflip(a)) {
                var t = this.$4 + "." + n + "." + r;
                (e || (e = o("ODS"))).bumpEntityKey(3589, "dgw_web_client", t, a)
            }
        }, n.logEvent = function(t, n, r, o, a) {
            o === void 0 && (o = !1), this.$2 || this.$7(t, n, null, c.INFO, r, o, a)
        }, n.$7 = function(t, n, o, a, i, l, s) {
            var e = this;
            l === void 0 && (l = !1), !(l && !this.$6) && (d(t) && this.$1 != null || !d(t) && this.sgTransportId != null) && r("DgwClientFalcoEvent").log(function() {
                return {
                    event: n,
                    logging_id: s != null ? s : e.$1,
                    dgw_version: e.$5,
                    message: o,
                    severity: a,
                    uuid: e.$3,
                    dgw_component: t,
                    extra_info: i,
                    destination_tier: e.$4,
                    sg_transport_id: e.sgTransportId,
                    source: 2
                }
            })
        }, n.logError = function(t, n, r, o, a, i) {
            a === void 0 && (a = !1), this.$2 || this.$7(t, n, r, c.ERROR, o, a, i)
        }, n.logWarn = function(t, n, r, o, a) {
            a === void 0 && (a = !1), this.$2 || this.$7(t, n, r, c.WARNING, o, a)
        }, t
    })();
    l.DGW_MODULE = s, l.DGWLoggingComponent = u, l.DGWLoggingContext = m
}), 98)