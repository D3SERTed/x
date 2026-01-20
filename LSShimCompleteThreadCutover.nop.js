__d("LSShimCompleteThreadCutover.nop", ["FBLogger", "I64", "ReQL", "asyncToGeneratorRuntime", "cr:7344", "getChatJidForLSDBJid"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a, i, l, s) {
            var u = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(t.cutover_threads).getKeyRange(l));
            if (u != null) {
                var c = u.showOpenMessageHistory === !1;
                if (c) return [(e || (e = o("I64"))).one];
                var d = yield o("ReQL").firstAsync(o("ReQL").fromTableAscending(t.mi_act_mapping_table.index("jid")).getKeyRange(u.armadilloThreadId));
                if (d != null) {
                    var m = yield o("getChatJidForLSDBJid").getMaybeChatJidForLSDBJid(t, d.serverThreadKey, d.jid);
                    return m == null ? [(e || (e = o("I64"))).one] : (n("cr:7344").load().then(function(t) {
                        var n = t.fireAndForget;
                        n("backend", "insertAdminMessageInCutoverThreads", {
                            openThreadId: (e || (e = o("I64"))).to_string(l),
                            threadJid: m,
                            traceId: s
                        })
                    }).catch(function(e) {
                        r("FBLogger")("messenger_web_product").catching(e).warn("Failed to insert admin message in cutover threads")
                    }), [(e || (e = o("I64"))).zero])
                }
                return [(e || (e = o("I64"))).one]
            }
            return [(e || (e = o("I64"))).one]
        });

        function a(e, n, r, o, a) {
            return t.apply(this, arguments)
        }
        return a
    })();
    s.__nop_name__ = "LSShimCompleteThreadCutover", l.default = s
}), 98)