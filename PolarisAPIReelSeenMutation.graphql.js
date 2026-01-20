__d("PolarisAPIReelSeenMutation.graphql", ["PolarisAPIReelSeenMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "reelId"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "reelMediaId"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "reelMediaOwnerId"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "reelMediaTakenAt"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "viewSeenAt"
            }],
            t = [{
                alias: null,
                args: [{
                    fields: [{
                        kind: "Variable",
                        name: "reelId",
                        variableName: "reelId"
                    }, {
                        kind: "Variable",
                        name: "reelMediaId",
                        variableName: "reelMediaId"
                    }, {
                        kind: "Variable",
                        name: "reelMediaOwnerId",
                        variableName: "reelMediaOwnerId"
                    }, {
                        kind: "Variable",
                        name: "reelMediaTakenAt",
                        variableName: "reelMediaTakenAt"
                    }, {
                        kind: "Variable",
                        name: "viewSeenAt",
                        variableName: "viewSeenAt"
                    }],
                    kind: "ObjectValue",
                    name: "_request_data"
                }],
                concreteType: "XDTEmptyRecord",
                kind: "LinkedField",
                name: "xdt_api__v1__stories__reel__seen",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "__typename",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisAPIReelSeenMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisAPIReelSeenMutation",
                selections: t
            },
            params: {
                id: n("PolarisAPIReelSeenMutation_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__stories__reel__seen"]
                },
                name: "PolarisAPIReelSeenMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)