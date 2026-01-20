__d("usePolarisNotificationsNavItemQuery.graphql", ["relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "device_id"
            }],
            t = [{
                kind: "Variable",
                name: "device_id",
                variableName: "device_id"
            }],
            n = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "total_count",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "usePolarisNotificationsNavItemQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTNotificationBadgeResponse",
                    kind: "LinkedField",
                    name: "xdt_notification_badge",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTNotificationBadgeCount",
                        kind: "LinkedField",
                        name: "badge_count",
                        plural: !1,
                        selections: [n, {
                            args: null,
                            kind: "FragmentSpread",
                            name: "PolarisNotificationsBannerV2_badgeCount"
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }],
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "usePolarisNotificationsNavItemQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XDTNotificationBadgeResponse",
                    kind: "LinkedField",
                    name: "xdt_notification_badge",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        concreteType: "XDTNotificationBadgeCount",
                        kind: "LinkedField",
                        name: "badge_count",
                        plural: !1,
                        selections: [n, {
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
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: "29759241103722430",
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_notification_badge"]
                },
                name: "usePolarisNotificationsNavItemQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    n("relay-runtime").PreloadableQueryRegistry.set(e.params.id, e), a.exports = e
}), null)