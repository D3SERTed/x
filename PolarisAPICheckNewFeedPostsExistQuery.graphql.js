__d("PolarisAPICheckNewFeedPostsExistQuery.graphql", ["PolarisAPICheckNewFeedPostsExistQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
            alias: null,
            args: null,
            concreteType: "XDTNewFeedPostsExistResponse",
            kind: "LinkedField",
            name: "xdt_api__v1__new_feed_posts_exist",
            plural: !1,
            selections: [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "new_feed_posts_exist",
                storageKey: null
            }],
            storageKey: null
        }];
        return {
            fragment: {
                argumentDefinitions: [],
                kind: "Fragment",
                metadata: null,
                name: "PolarisAPICheckNewFeedPostsExistQuery",
                selections: e,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: [],
                kind: "Operation",
                name: "PolarisAPICheckNewFeedPostsExistQuery",
                selections: e
            },
            params: {
                id: n("PolarisAPICheckNewFeedPostsExistQuery_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_api__v1__new_feed_posts_exist"]
                },
                name: "PolarisAPICheckNewFeedPostsExistQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)