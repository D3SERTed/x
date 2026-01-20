__d("usePolarisFollowUserUnfollowMutation.graphql", ["usePolarisFollowUserUnfollowMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "target_user_id"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Literal",
                    name: "_request_data",
                    value: {}
                }, {
                    kind: "Variable",
                    name: "target_user_id",
                    variableName: "target_user_id"
                }],
                concreteType: "XDTFriendshipStatusResponse",
                kind: "LinkedField",
                name: "xdt_api__v1__friendships__destroy__target_user_id",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTRelationshipInfoDict",
                    kind: "LinkedField",
                    name: "friendship_status",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "following",
                        storageKey: null
                    }],
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "usePolarisFollowUserUnfollowMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "usePolarisFollowUserUnfollowMutation",
                selections: t
            },
            params: {
                id: n("usePolarisFollowUserUnfollowMutation_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__friendships__destroy__target_user_id"]
                },
                name: "usePolarisFollowUserUnfollowMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)