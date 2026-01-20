__d("PolarisAPIQueryWWWGraphQL", ["InstagramODS", "PolarisAPIQueryInstanceKey", "PolarisInstajax", "QuickPerformanceLogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["input"],
        s, u = 3e4,
        c = 0;

    function d(t, n, a) {
        n === void 0 && (n = {}), a === void 0 && (a = !1);
        var i = o("PolarisAPIQueryInstanceKey").getNextInstanceKey();
        (s || (s = r("QuickPerformanceLogger"))).markerStart(r("qpl")._(27471994, "1389"), i), s.markerAnnotate(r("qpl")._(27471994, "1389"), {
            string: {
                api: t
            }
        }, {
            instanceKey: i
        });
        var l = n,
            d = l.input,
            m = babelHelpers.objectWithoutPropertiesLoose(l, e),
            p = babelHelpers.extends({}, m, {
                input: babelHelpers.extends({}, d, {
                    client_mutation_id: c++
                })
            }),
            _ = a ? "https://graphql.instagram.com/graphql/" : "/web/wwwgraphql/ig/query/";
        return o("PolarisInstajax").post_UNTYPED(_, {
            doc_id: t,
            variables: JSON.stringify(p)
        }, {
            timeout: u
        }).then(function(e) {
            var t, n;
            typeof e == "string" ? n = JSON.parse(e) : n = e;
            var o = (t = n.errors) != null ? t : [];
            return Array.isArray(o) && o.length === 0 ? (r("InstagramODS").incr("web.api.wwwgraphql.success"), (s || (s = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27471994, "1389"), 2, i)) : (r("InstagramODS").incr("web.api.wwwgraphql.error"), (s || (s = r("QuickPerformanceLogger"))).markerEnd(r("qpl")._(27471994, "1389"), 3, i)), n
        })
    }
    l.queryWWWGraphQL = d
}), 98)