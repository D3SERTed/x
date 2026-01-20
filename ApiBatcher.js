__d("ApiBatcher", ["invariant", "ApiClientUtils", "QueryString", "sdk.safelyParseResponse", "whitelistObjectKeys"], function(e, t, n, r, o, a, i, l) {
    "use strict";
    var s = 50,
        u = 105440539523;
    e = (function() {
        function e(e, t) {
            this.$1 = [], this.$2 = [], this.$4 = null, this.executeRequest = e, this.$3 = t
        }
        var t = e.prototype;
        return t.scheduleBatchCall = function() {
            for (var t = this, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
            var a = e.prepareBatchParams(r),
                i = a.body,
                l = a.callback,
                u = a.method,
                c = a.relative_url,
                d = {
                    method: u,
                    relative_url: c
                };
            i && (d.body = i), this.$1.push(d), this.$2.push(l), this.$1.length == s ? (this.$4 && window.clearTimeout(this.$4), this.$5()) : this.$4 || (this.$4 = window.setTimeout(function() {
                t.$5()
            }, 0))
        }, e.prepareBatchParams = function(e, t) {
            t === void 0 && (t = []), e = r("ApiClientUtils").parseCallDataFromArgs(e);
            var o = e.uri,
                a = e.callback;
            e = e.params.method;
            var i, l = o.removeQueryData("method").toString();
            if (e.toLowerCase() == "post") {
                var s = o.getQueryData();
                i = n("QueryString").encode(s), s = n("whitelistObjectKeys")(s, t), l = o.setQueryData(s).toString()
            }
            return {
                body: i,
                callback: a,
                method: e,
                relative_url: l
            }
        }, t.$5 = function() {
            this.$1.length > 0 || l(0, 4698), this.$1.length === this.$2.length || l(0, 4699);
            var e = this.$1,
                t = this.$2;
            if (this.$1 = [], this.$2 = [], this.$4 = null, e.length === 1) {
                var r = e[0],
                    o = t[0],
                    a = r.body ? n("QueryString").decode(r.body) : null;
                this.executeRequest(r.relative_url, r.method, a, o);
                return
            }
            this.executeRequest("/", "POST", {
                batch: e,
                include_headers: !1,
                batch_app_id: this.$3 || u
            }, function(e) {
                Array.isArray(e) ? e.forEach(function(e, r) {
                    t[r](n("sdk.safelyParseResponse")(e && e.body))
                }) : t.forEach(function(e) {
                    return e({
                        error: {
                            message: "Fatal: batch call failed."
                        }
                    })
                })
            })
        }, e
    })(), i.default = e
}, 98)