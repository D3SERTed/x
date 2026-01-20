__d("makeGraphQLLiveQueryRequest", ["RealtimeGraphQLRequest"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "FBLQ",
        s = "GRAPHQL";

    function u(t) {
        var n = t.doc_id,
            o = t.variables,
            a = t.graphiql_sandbox,
            i = t.graphiql_impersonation,
            l = t.resumption_group_name,
            u = t.enable_canonical_naming,
            c = t.instrumentation_data,
            d = t.oncall,
            m = t.product,
            p = t.operation_name,
            _ = t.config_id,
            f = t.actor_id,
            g = t.access_token,
            h = t.logging_context,
            y = t.last_response_digest,
            C = s + ":" + p;
        _ != null && _ !== "" && (C = e + ":" + _);
        var b = {
            method: C,
            doc_id: n,
            body: {
                variables: o != null ? o : {}
            }
        };
        a != null && (b = babelHelpers.extends({}, b, {
            graphiql_sandbox: a
        }));
        var v = {};
        if (y != null && (v = babelHelpers.extends({}, v, {
                last_response_digest: y
            })), f != null) {
            var S = f;
            v = babelHelpers.extends({}, v, {
                actor_id: f,
                page_id: S
            })
        }
        return h != null && (v = babelHelpers.extends({}, v, {
            logging_context: h
        })), g != null && (v = babelHelpers.extends({}, v, {
            access_token: g
        })), i != null && (v = babelHelpers.extends({}, v, {
            graphiql_impersonation: i
        })), u === !0 && (v = babelHelpers.extends({}, v, {
            enable_canonical_naming: !0
        })), l != null && (v = babelHelpers.extends({}, v, {
            resumption_group_name: l
        })), d != null && (v = babelHelpers.extends({}, v, {
            oncall: d
        })), m != null && (v = babelHelpers.extends({}, v, {
            product: m
        })), b = babelHelpers.extends({}, b, {
            extra_headers: v
        }), c != null && (b = babelHelpers.extends({}, b, {
            instrumentation_data: c
        })), new(r("RealtimeGraphQLRequest"))(b)
    }
    i.exports = u
}), 34)