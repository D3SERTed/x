__d("PolarisDirectGQLAPICDNRestorationQuery.graphql", ["PolarisDirectGQLAPICDNRestorationQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "payload"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "payload",
                    variableName: "payload"
                }],
                concreteType: "XIGIGDirectInstamadilloRestoreCDNUrlResponse",
                kind: "LinkedField",
                name: "xig_fetch_ig_direct_restore_cdn_url",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "restoration_cdn_url",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisDirectGQLAPICDNRestorationQuery",
                selections: t,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisDirectGQLAPICDNRestorationQuery",
                selections: t
            },
            params: {
                id: n("PolarisDirectGQLAPICDNRestorationQuery_instagramRelayOperation"),
                metadata: {},
                name: "PolarisDirectGQLAPICDNRestorationQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)