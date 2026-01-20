__d("JSONRPC", ["Log"], function(e, t, n, r, o, a) {
    e = (function() {
        "use strict";

        function e(e) {
            var t = this;
            this.$1 = 0, this.$2 = {}, this.remote = function(e) {
                return t.$3 = e, t.remote
            }, this.local = {}, this.$4 = e
        }
        var n = e.prototype;
        return n.stub = function(e) {
            var t = this;
            this.remote[e] = function() {
                for (var n = {
                        jsonrpc: "2.0",
                        method: e
                    }, r = arguments.length, o = new Array(r), a = 0; a < r; a++) o[a] = arguments[a];
                typeof o[o.length - 1] == "function" && (n.id = ++t.$1, t.$2[n.id] = o.pop()), n.params = o, t.$4(c("JSON", "stringify", !1, n), t.$3 || {
                    method: e
                })
            }
        }, n.read = function(e, n) {
            e = c("JSON", "parse", !1, e);
            var r = e.id;
            if (!e.method) {
                if (!this.$2[r]) {
                    t("Log").warn("Could not find callback %s", r);
                    return
                }
                var o = this.$2[r];
                delete this.$2[r], delete e.id, delete e.jsonrpc, o(e);
                return
            }
            var a = this;
            o = this.local[e.method];
            var i;
            if (r ? i = function(t, o) {
                    var e = {
                        jsonrpc: "2.0",
                        id: r
                    };
                    e[t] = o, window.setTimeout(function() {
                        a.$4(c("JSON", "stringify", !1, e), n)
                    }, 0)
                } : i = function() {}, !o) {
                t("Log").error('Method "%s" has not been defined', e.method), i("error", {
                    code: -32601,
                    message: "Method not found",
                    data: e.method
                });
                return
            }
            e.params.push(c(i, "bind", !0, null, "result")), e.params.push(c(i, "bind", !0, null, "error"));
            try {
                o = o.apply(n || null, e.params), typeof o != "undefined" && i("result", o)
            } catch (n) {
                t("Log").error("Invokation of RPC method %s resulted in the error: %s", e.method, n.message), i("error", {
                    code: -32603,
                    message: "Internal error",
                    data: n.message
                })
            }
        }, e
    })(), o.exports = e
}, null)