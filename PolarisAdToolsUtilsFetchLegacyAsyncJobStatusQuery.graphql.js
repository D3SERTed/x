__d("PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery.graphql", ["PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "async_job_instance_id"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "async_job_instance_id",
                    variableName: "async_job_instance_id"
                }],
                kind: "ScalarField",
                name: "xfb_get_edit_boosted_component_async_job_status",
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery",
                selections: t,
                type: "Query",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery",
                selections: t
            },
            params: {
                id: n("PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery_instagramRelayOperation"),
                metadata: {
                    live: {
                        polling_interval: 1e3
                    }
                },
                name: "PolarisAdToolsUtilsFetchLegacyAsyncJobStatusQuery",
                operationKind: "query",
                text: null
            }
        }
    })();
    a.exports = e
}), null)