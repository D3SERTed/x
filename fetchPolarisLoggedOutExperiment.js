__d("fetchPolarisLoggedOutExperiment", ["CometRelay", "FBLogger", "PolarisConfig", "asyncToGeneratorRuntime", "exp", "fetchPolarisLoggedOutExperimentQuery.graphql"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e !== void 0 ? e : e = n("fetchPolarisLoggedOutExperimentQuery.graphql");

    function u(e) {
        return c.apply(this, arguments)
    }

    function c() {
        return c = n("asyncToGeneratorRuntime").asyncToGenerator(function*(e) {
            for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), a = 1; a < t; a++) n[a - 1] = arguments[a];
            n.forEach(function(e) {
                e.ig_did = o("PolarisConfig").getDeviceId()
            });
            var i = yield o("CometRelay").fetchQuery(e, s, {
                checks: n
            }, {
                networkCacheConfig: {
                    force: !1
                }
            }).toPromise();
            if (i == null) throw r("FBLogger")("ig_web").mustfixThrow("Failed to fetch experiment value");
            var l = n.map(function(e) {
                var t, n = r("exp")(e.name, e.param),
                    o = i.experiments.find(function(e) {
                        return e.id === n
                    });
                if ((o == null ? void 0 : o.param) == null) return new d((o == null ? void 0 : o.value) === "true");
                var a;
                switch (o == null || (t = o.param) == null ? void 0 : t.type) {
                    case "bool":
                        a = (o == null ? void 0 : o.value) === "true";
                        break;
                    case "int":
                        a = parseInt(o == null ? void 0 : o.value, 10);
                        break;
                    case "float":
                        a = parseFloat(o == null ? void 0 : o.value);
                        break
                }
                return new d(a != null ? a : o == null ? void 0 : o.value)
            });
            return l.length === 1 ? l[0] : l
        }), c.apply(this, arguments)
    }
    var d = (function() {
        function e(e) {
            this.value = e
        }
        var t = e.prototype;
        return t.getBooleanMaybe = function() {
            return typeof this.value == "boolean" ? this.value : null
        }, t.getNumberMaybe = function() {
            return typeof this.value == "number" ? this.value : null
        }, t.getStringMaybe = function() {
            return typeof this.value == "string" ? this.value : null
        }, e
    })();
    l.default = u
}), 98)