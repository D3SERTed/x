__d("react-relay/relay-hooks/useLazyLoadQuery", ["react-relay/relay-hooks/useLazyLoadQueryNode", "react-relay/relay-hooks/useMemoOperationDescriptor", "react-relay/relay-hooks/useRelayEnvironment", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("relay-runtime").__internal.fetchQuery;

    function l(t, r, o) {
        var a = n("react-relay/relay-hooks/useRelayEnvironment")(),
            i = n("react-relay/relay-hooks/useMemoOperationDescriptor")(t, r, o && o.networkCacheConfig ? o.networkCacheConfig : {
                force: !0
            }),
            l = n("react-relay/relay-hooks/useLazyLoadQueryNode")({
                componentDisplayName: "useLazyLoadQuery()",
                fetchKey: o == null ? void 0 : o.fetchKey,
                fetchObservable: e(a, i),
                fetchPolicy: o == null ? void 0 : o.fetchPolicy,
                query: i,
                renderPolicy: o == null ? void 0 : o.UNSTABLE_renderPolicy
            });
        return l
    }
    a.exports = l
}), null)