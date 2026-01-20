__d("PolarisDirectGQLAPIEBUploadMessagesMutation.graphql", ["PolarisDirectGQLAPIEBUploadMessagesMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = (function() {
        var e = [{
                defaultValue: null,
                kind: "LocalArgument",
                name: "input"
            }],
            t = [{
                alias: null,
                args: [{
                    kind: "Variable",
                    name: "data",
                    variableName: "input"
                }],
                concreteType: "XIGTIGUploadMessageHandlerResponse",
                kind: "LinkedField",
                name: "xig_ig_open_upload_msg_to_backup",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "is_success",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "delete_mailbox",
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    concreteType: "XIGTIGProtobufParams",
                    kind: "LinkedField",
                    name: "protobuf_params",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "delete_on_success",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "rtu_protocol",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisDirectGQLAPIEBUploadMessagesMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisDirectGQLAPIEBUploadMessagesMutation",
                selections: t
            },
            params: {
                id: n("PolarisDirectGQLAPIEBUploadMessagesMutation_instagramRelayOperation"),
                metadata: {},
                name: "PolarisDirectGQLAPIEBUploadMessagesMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)