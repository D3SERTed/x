__d("makeGraphQLSubscriptionRequest", ["RealtimeGraphQLRequest"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.doc_id,
            n = e.variables,
            o = e.graphiql_impersonation,
            a = e.resumption_group_name,
            i = e.enable_canonical_naming,
            l = e.instrumentation_data,
            s = e.product,
            u = e.graphiql_sandbox,
            c = e.streamOptions,
            d = e.page_id,
            m = e.usecase,
            p = e.routing_hint,
            _ = e.is_distillery,
            f = _ === !0 ? "IGGQLS" : "FBGQLS",
            g = {
                method: m == null ? f : f + ":" + m.toUpperCase(),
                doc_id: t,
                body: n
            };
        u != null && (g = babelHelpers.extends({}, g, {
            graphiql_sandbox: u
        }));
        var h = {};
        return d != null && (h = h || {}, h = babelHelpers.extends({}, h, {
            page_id: d
        })), o != null && (h = h || {}, h = babelHelpers.extends({}, h, {
            graphiql_impersonation: o
        })), i === !0 && (h = h || {}, h = babelHelpers.extends({}, h, {
            enable_canonical_naming: !0
        })), a != null && (h = babelHelpers.extends({}, h, {
            resumption_group_name: a
        })), p != null && (h = babelHelpers.extends({}, h, {
            routing_hint: p
        })), s != null && (h = babelHelpers.extends({}, h, {
            product: s
        })), h != null && (g = babelHelpers.extends({}, g, {
            extra_headers: h
        })), l != null && (g = babelHelpers.extends({}, g, {
            instrumentation_data: l
        })), c != null && (g = babelHelpers.extends({}, g, {
            options: c
        })), new(r("RealtimeGraphQLRequest"))(g)
    }
    l.default = e
}), 98)