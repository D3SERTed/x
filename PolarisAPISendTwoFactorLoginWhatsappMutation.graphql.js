__d("PolarisAPISendTwoFactorLoginWhatsappMutation.graphql", ["PolarisAPISendTwoFactorLoginWhatsappMutation_instagramRelayOperation"], (function(t, n, r, o, a, i) {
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
                    name: "request_data",
                    variableName: "input"
                }],
                concreteType: "XDTSendTwoFactorLoginResponse",
                kind: "LinkedField",
                name: "xdt_send_two_factor_login_whatsapp",
                plural: !1,
                selections: [{
                    alias: null,
                    args: null,
                    concreteType: "XDTTwoFactorLoginInfo",
                    kind: "LinkedField",
                    name: "two_factor_info",
                    plural: !1,
                    selections: [{
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "obfuscated_phone_number",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "show_messenger_code_option",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "show_new_login_screen",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "sms_not_allowed_reason",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "sms_two_factor_on",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "totp_two_factor_on",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "two_factor_identifier",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "username",
                        storageKey: null
                    }, {
                        alias: null,
                        args: null,
                        kind: "ScalarField",
                        name: "whatsapp_two_factor_on",
                        storageKey: null
                    }],
                    storageKey: null
                }, {
                    alias: null,
                    args: null,
                    kind: "ScalarField",
                    name: "two_factor_required",
                    storageKey: null
                }],
                storageKey: null
            }];
        return {
            fragment: {
                argumentDefinitions: e,
                kind: "Fragment",
                metadata: null,
                name: "PolarisAPISendTwoFactorLoginWhatsappMutation",
                selections: t,
                type: "Mutation",
                abstractKey: null
            },
            kind: "Request",
            operation: {
                argumentDefinitions: e,
                kind: "Operation",
                name: "PolarisAPISendTwoFactorLoginWhatsappMutation",
                selections: t
            },
            params: {
                id: n("PolarisAPISendTwoFactorLoginWhatsappMutation_instagramRelayOperation"),
                metadata: {
                    is_distillery: !0,
                    root_field_name: ["xdt_send_two_factor_login_whatsapp"]
                },
                name: "PolarisAPISendTwoFactorLoginWhatsappMutation",
                operationKind: "mutation",
                text: null
            }
        }
    })();
    a.exports = e
}), null)