__d("PolarisNotificationsBannerV2_badgeCount.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        argumentDefinitions: [],
        kind: "Fragment",
        metadata: null,
        name: "PolarisNotificationsBannerV2_badgeCount",
        selections: [{
            alias: null,
            args: null,
            kind: "ScalarField",
            name: "total_count",
            storageKey: null
        }, {
            alias: null,
            args: null,
            concreteType: "XDTNotificationActivityBadgeCounts",
            kind: "LinkedField",
            name: "activity_badge_counts",
            plural: !1,
            selections: [{
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "comments",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "likes",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "relationships",
                storageKey: null
            }, {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "usertags",
                storageKey: null
            }],
            storageKey: null
        }],
        type: "XDTNotificationBadgeCount",
        abstractKey: null
    };
    a.exports = e
}), null)