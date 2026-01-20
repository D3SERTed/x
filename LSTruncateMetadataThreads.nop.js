__d("LSTruncateMetadataThreads.nop", ["I64", "LSIntEnum", "Promise", "ReQL", "asyncToGeneratorRuntime", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = (function() {
        var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t, a) {
            if (r("gkx")("9855")) {
                for (var i = t.mi_act_mapping_table.keys(new WeakMap);;) {
                    var l, c = yield i.next();
                    if (c.done) break;
                    yield(l = t.mi_act_mapping_table).delete.apply(l, c.value)
                }
                for (var d = o("ReQL").fromTableAscending(t.threads).filter(function(e) {
                        return e.syncGroup != null && (s || (s = o("I64"))).equal(e.syncGroup, (u || (u = o("LSIntEnum"))).ofNumber(95))
                    }).iterator(new WeakMap);;) {
                    var m, p = yield d.next();
                    if (p.done) break;
                    yield(m = t.threads).delete.apply(m, p.value[0])
                }
            }
            return (e || (e = n("Promise"))).resolve()
        });

        function a(e, n) {
            return t.apply(this, arguments)
        }
        return a
    })();
    c.__nop_name__ = "LSTruncateMetadataThreads", l.default = c
}), 98)