__d("LSPlatformServerResponseHandler", ["FBLogger", "Promise", "asyncToGeneratorRuntime", "clearTimeout", "nullthrows", "setTimeout"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = "executeFirstBlockForSyncTransaction",
        u = (function() {
            function t(e) {
                this.eval = e, this.currentlyRunning = new Map
            }
            var o = t.prototype;
            return o.evalWhenReady = (function() {
                var e = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e, t) {
                    var n;
                    try {
                        yield e, n = r("setTimeout")(function() {
                            r("FBLogger")("messenger_web").mustfix("waited longer than 30 seconds to eval sync script")
                        }, 3e4), yield this.eval(t)
                    } finally {
                        r("clearTimeout")(n)
                    }
                });

                function t(t, n) {
                    return e.apply(this, arguments)
                }
                return t
            })(), o.$1 = function(r) {
                var t = this.currentlyRunning.get(r);
                return t == null && (t = (e || (e = n("Promise"))).resolve(), this.currentlyRunning.set(r, t)), t
            }, t.getSyncScriptType = function(t) {
                var e;
                if (!((e = t.sp) != null && e.includes(s))) return {
                    status: "non-transactional"
                };
                var n = (function() {
                    try {
                        var e;
                        return (e = JSON.parse(t.syncScript)) == null ? void 0 : e.step
                    } catch (e) {
                        return null
                    }
                })();
                if (!Array.isArray(n)) return r("FBLogger")("messenger_web").warn("Sync payload appears invalid."), {
                    status: "non-transactional"
                };
                for (var o = [n]; o.length;) {
                    var a = r("nullthrows")(o.shift());
                    for (var i of a)
                        if (Array.isArray(i)) {
                            if (i[0] === 5 && i[1] === s && Array.isArray(i[2])) return {
                                status: "transactional",
                                syncGroup: parseInt(i[2][1], 10)
                            };
                            o.push(i)
                        }
                }
                return {
                    status: "err"
                }
            }, o.maybeEvalInOrderReceived = function(n, o) {
                var e, a = this,
                    i = t.getSyncScriptType(o),
                    l = 0;
                switch (i.status) {
                    case "err":
                        r("FBLogger")("messenger_web").warn("Sync script sync group parsing failed: employed sprocs were %s", JSON.stringify((e = o.sp) != null ? e : void 0));
                        break;
                    case "non-transactional":
                        return this.evalWhenReady(n, o);
                    case "transactional":
                        l = i.syncGroup;
                        break
                }
                var s = this.$1(l),
                    u = s.then(function() {
                        return a.evalWhenReady(n, babelHelpers.extends({}, o, {
                            priority: "sync_script"
                        }))
                    }).catch(function(e) {
                        throw a.currentlyRunning.delete(l), e
                    });
                return this.currentlyRunning.set(l, u), u
            }, t
        })();
    l.default = u
}), 98)