__d("PolarisAPIForceStorySeenMutation.graphql", ["PolarisAPIForceStorySeenMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "storyOwnerId"
            }],
            t = [{
                alias: null,
                args: [{
                    fields: [{
                        kind: "Variable",
                        name: "forceSeenStoryId",
                        variableName: "storyOwnerId"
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
                name: "PolarisAPIForceStorySeenMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisAPIForceStorySeenMutation",
                selections: t
            },
            params: {
                id: n("PolarisAPIForceStorySeenMutation_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__stories__reel__seen"]
                },
                name: "PolarisAPIForceStorySeenMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)