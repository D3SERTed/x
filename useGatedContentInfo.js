__d("useGatedContentInfo", ["CometRelay", "isStringNullOrEmpty", "react-compiler-runtime", "useGatedContentInfoFromDict_gating.graphql", "usePolarisGetQueryResponse"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e;

    function s(e) {
        var t = r("usePolarisGetQueryResponse")(e);
        return c(t)
    }

    function u(t) {
        var r = o("CometRelay").useFragment(e !== void 0 ? e : e = n("useGatedContentInfoFromDict_gating.graphql"), t);
        return c(r)
    }

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n;
        t[0] !== e ? (n = e != null ? e : {}, t[0] = e, t[1] = n) : n = t[1];
        var a = n,
            i = a.blocks_logging_data,
            l = a.description,
            s = a.gating_type_thrift,
            u = a.geo_block_rule_type,
            c = a.session_id,
            d = a.title;
        if (r("isStringNullOrEmpty")(d) || r("isStringNullOrEmpty")(l)) return null;
        var m;
        return t[2] !== i || t[3] !== l || t[4] !== s || t[5] !== u || t[6] !== c || t[7] !== d ? (m = {
            blocks_logging_data: i,
            description: l,
            gating_type_thrift: s,
            geo_block_rule_type: u,
            session_id: c,
            title: d
        }, t[2] = i, t[3] = l, t[4] = s, t[5] = u, t[6] = c, t[7] = d, t[8] = m) : m = t[8], m
    }
    l.useGatedContentInfo = s, l.useGatedContentInfoFromDict = u
}), 98)