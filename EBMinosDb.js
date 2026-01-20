__d("EBMinosDb", ["ExecutionEnvironment", "MAWCurrentUser", "MAWIndexedDbMetadata", "MAWWormOdsLogger", "MessengerWebInitData", "Promise", "QPLFlow", "WAHex", "WALogger", "WAResolvable", "Worm", "WormEAR", "WormIDbDriver", "asyncToGeneratorRuntime", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = {
            secure_minos_mailbox_keys: {
                indexes: {},
                primaryKey: "contact_id",
                secure: !0
            },
            secure_minos_message_epoch_heads: {
                indexes: {
                    "[thread_id+message_id]": {
                        fields: ["thread_id", "message_id"],
                        unique: !0
                    }
                },
                primaryKey: "message_id",
                secure: !0
            },
            secure_minos_thread_message_encryption_keys: {
                indexes: {
                    "[roster_hash+minos_thread_id]": {
                        fields: ["roster_hash", "minos_thread_id"],
                        unique: !1
                    }
                },
                primaryKey: "mek_id_blob",
                secure: !0
            },
            secure_minos_thread_message_encryption_keys_v2: {
                indexes: {
                    "[roster_hash+minos_thread_id]": {
                        fields: ["roster_hash", "minos_thread_id"],
                        unique: !1
                    }
                },
                primaryKey: "mek_id_blob",
                secure: !0
            }
        },
        d = null,
        m = 1e4;

    function p() {
        return _.apply(this, arguments)
    }

    function _() {
        return _ = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            if (d != null) return d.promise;
            var t = new(o("WAResolvable")).Resolvable;
            d = t;
            var n = o("MAWIndexedDbMetadata").ebMinosDbName(o("MAWCurrentUser").getID()),
                a = r("qpl")._(1056840657, "2716"),
                i = o("WAHex").parseHex(r("MessengerWebInitData").accountKeyV2),
                l = o("QPLFlow").startQPLFlow(a, {
                    annotations: {
                        bool: {
                            isInSharedWorker: (u || (u = r("ExecutionEnvironment"))).isInSharedWorker
                        },
                        string: {
                            operationType: "initEBMinosDbSchema"
                        }
                    },
                    timeoutInMs: m
                });
            try {
                var s = "ebMinosDev",
                    p = new(o("WormEAR")).WormEAR(c, s, i),
                    _ = new(o("Worm")).WormDatabase(new(o("WormIDbDriver")).WormIDbDriver(n, s, c, p, o("MAWWormOdsLogger").wormOdsWorkerLogger, {}), a);
                return yield _.init({
                    eventFlow: l
                }), l.endSuccess(), t.resolve(_), _
            } catch (n) {
                throw l.endFail("error"), d = null, t.reject(n), o("WALogger").ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["Error performing makeEBMinosDb: ", ""])), n), n
            }
        }), _.apply(this, arguments)
    }

    function f() {
        return p()
    }

    function g() {
        return h.apply(this, arguments)
    }

    function h() {
        return h = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
            var e = Object.keys(c),
                t = yield f();
            return t.runInTransaction(e, "readonly", (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
                    var r = {};
                    return yield(s || (s = n("Promise"))).all(e.map((function() {
                        var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
                            var n = yield t.stores[e].readAll();
                            r[e] = n
                        });
                        return function(t) {
                            return e.apply(this, arguments)
                        }
                    })())), r
                });
                return function(e) {
                    return t.apply(this, arguments)
                }
            })(), "EBMinosDb - Dump").catch(function() {
                return {}
            })
        }), h.apply(this, arguments)
    }
    l.schema = c, l.makeEBMinosDb = p, l.getEBMinosDb = f, l.getDbDump = g
}), 98)