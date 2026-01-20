__d("PolarisAdToolsUtilsFetchAsyncJobStatusQuery.graphql", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "async_job_instance_id"
            }, {
                defaultValue: null,
                kind: "LocalArgument",
                name: "boost_id"
            }],
            t = [{
                kind: "Variable",
                name: "async_job_instance_id",
                variableName: "async_job_instance_id"
            }, {
                kind: "Variable",
                name: "boost_id",
                variableName: "boost_id"
            }],
            n = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "status",
                storageKey: null
            },
            r = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "boosting_status",
                storageKey: null
            },
            o = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "formatted_time_remaining",
                storageKey: null
            },
            a = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "formatted_total_budget",
                storageKey: null
            },
            i = {
                alias: null,
                args: null,
                kind: "ScalarField",
                name: "stop_time",
                storageKey: null
            };
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisAdToolsUtilsFetchAsyncJobStatusQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XFBIGBoostAsyncEditBoostedComponentJobV2Response",
                    kind: "LinkedField",
                    name: "xfb_edit_boosted_component_async_job_status_v2",
                    plural: !1,
                    selections: [n, {
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "boost_ad",
                        plural: !1,
                        selections: [r, o, a, i],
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
                name: "PolarisAdToolsUtilsFetchAsyncJobStatusQuery",
                selections: [{
                    alias: null,
                    args: t,
                    concreteType: "XFBIGBoostAsyncEditBoostedComponentJobV2Response",
                    kind: "LinkedField",
                    name: "xfb_edit_boosted_component_async_job_status_v2",
                    plural: !1,
                    selections: [n, {
                        alias: null,
                        args: null,
                        concreteType: null,
                        kind: "LinkedField",
                        name: "boost_ad",
                        plural: !1,
                        selections: [{
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "__typename",
                            storageKey: null
                        }, r, o, a, i, {
                            alias: null,
                            args: null,
                            kind: "ScalarField",
                            name: "id",
                            storageKey: null
                        }],
                        storageKey: null
                    }],
                    storageKey: null
                }]
            },
            params: {
                id: "25571059932518435",
                metadata: {
                    live: {
                        polling_interval: 1e3
                    }
                },
                name: "PolarisAdToolsUtilsFetchAsyncJobStatusQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)