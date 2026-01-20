__d("HasteResponse", ["Bootloader", "BootloaderConfig", "BootloaderEvents", "ClientConsistencyEventEmitter", "HasteSupportData", "ServerJS", "TimeSlice", "__debug", "fb-error", "performanceAbsoluteNow"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l = n("fb-error").getSimpleHash,
        s = new Set,
        u = {
            handleSRPayload: function(t, r) {
                var e = t.hsdp,
                    o = t.hblp;
                e && n("HasteSupportData").handle(e, r == null ? void 0 : r.hsdp), o && n("Bootloader").handlePayload(o, r == null ? void 0 : r.hblp), (o == null ? void 0 : o.consistency) != null && n("ClientConsistencyEventEmitter").emit("newEntry", o.consistency)
            },
            handle: function(r, o) {
                var t = r.jsmods,
                    a = r.allResources,
                    i = r.hsrp,
                    c = r.tieredResources,
                    d = o.source,
                    m = o.sourceDetail,
                    p = o.onBlocking,
                    _ = o.onLog,
                    f = o.onAll,
                    g = (e || (e = n("performanceAbsoluteNow")))(),
                    h;
                if (m == null) h = !0;
                else {
                    var y = l(d, m);
                    s.has(y) ? h = !1 : (h = !0, s.add(y))
                }
                var C = {
                    hsdp: {
                        entry: 0,
                        dup_entry: 0
                    },
                    hblp: {
                        rsrc: 0,
                        dup_rsrc: 0,
                        comp: 0,
                        dup_comp: 0
                    },
                    sjsp: {
                        define: 0,
                        dup_user_define: 0,
                        dup_system_define: 0,
                        require: 0
                    }
                };
                i && u.handleSRPayload(i, C);
                var b = 0,
                    v = 0,
                    S = function() {
                        C.sjsp.require += ((t == null ? void 0 : t.require) || []).length, C.sjsp.define += ((t == null ? void 0 : t.define) || []).length;
                        var r = n("__debug").getDupCount(),
                            o = r[0],
                            a = r[1];
                        C.sjsp.dup_user_define -= o, C.sjsp.dup_system_define -= a, b = (e || (e = n("performanceAbsoluteNow")))(), new(n("ServerJS"))().handle(t || {}), v = e();
                        var i = n("__debug").getDupCount();
                        o = i[0], a = i[1], C.sjsp.dup_user_define += o, C.sjsp.dup_system_define += a, p == null || p()
                    },
                    R = function(r) {
                        var t = {
                            source: d,
                            sourceDetail: m,
                            isFirstIdentical: h,
                            timesliceContext: n("TimeSlice").getContext(),
                            startTime: g,
                            logTime: (e || (e = n("performanceAbsoluteNow")))(),
                            jsmodsStart: b,
                            jsmodsEnd: v,
                            rsrcs: r,
                            payloadStats: C
                        };
                        _ == null || _(t), n("BootloaderEvents").notifyHasteResponse(t)
                    };
                n("BootloaderConfig").tieredLoadingFromTier <= 3 && c != null ? n("Bootloader").loadTieredResources(c, {
                    onBlocking: S,
                    onAll: f,
                    onLog: R
                }) : n("Bootloader").loadResources(a != null ? a : [], {
                    onBlocking: S,
                    onAll: f,
                    onLog: R
                })
            }
        };
    a.exports = u
}), null)