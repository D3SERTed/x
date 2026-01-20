__d("createIGRelayQPLLogger", ["QuickPerformanceLogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = 0;

    function u() {
        var t = new Map;
        return function(n) {
            switch (n.name) {
                case "network.start": {
                    var o = ++s,
                        a = n.params.name;
                    (e || (e = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(27466514, "334"), o), e.markerAnnotate(r("qpl")._(27466514, "334"), {
                        bool: {
                            server_preloaded: !1
                        },
                        string: {
                            api: a,
                            method: "POST"
                        }
                    }, {
                        instanceKey: o
                    }), t.set(n.networkRequestId, o);
                    break
                }
                case "network.info": {
                    var i = t.get(n.networkRequestId),
                        l = n.info;
                    if (l != null && typeof l == "object" && typeof l.prefetched == "boolean") {
                        var u = l.prefetched === !0;
                        (e || (e = r("QuickPerformanceLogger"))).markerAnnotate(r("qpl")._(27466514, "334"), {
                            bool: {
                                server_preloaded: u
                            }
                        }, {
                            instanceKey: i
                        })
                    }
                    break
                }
                case "network.complete": {
                    var c = t.get(n.networkRequestId);
                    (e || (e = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27466514, "334"), 2, c), t.delete(n.networkRequestId);
                    break
                }
                case "network.error": {
                    var d = t.get(n.networkRequestId);
                    (e || (e = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27466514, "334"), 3, d), t.delete(n.networkRequestId);
                    break
                }
                case "network.unsubscribe": {
                    t.delete(n.networkRequestId);
                    break
                }
            }
        }
    }
    l.default = u
}), 98)