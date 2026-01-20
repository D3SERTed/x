__d("PolarisAPIGetFrCookieQuery.graphql", ["PolarisAPIGetFrCookieQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "_request_data"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "payload"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "_request_data",
                    variableName: "_request_data"
                }, {
                    kind: "Variable",
                    name: "payload",
                    variableName: "payload"
                }],
                concreteType: "XDTGetEncryptedCredentialsResponse",
                kind: "LinkedField",
                name: "xdt_api__v1__web__accounts__get_encrypted_credentials",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "fr",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisAPIGetFrCookieQuery",
                selections: t,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisAPIGetFrCookieQuery",
                selections: t
            },
            params: {
                id: n("PolarisAPIGetFrCookieQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__web__accounts__get_encrypted_credentials"]
                },
                name: "PolarisAPIGetFrCookieQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)