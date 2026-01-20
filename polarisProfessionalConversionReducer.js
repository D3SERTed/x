__d("polarisProfessionalConversionReducer", ["PolarisProfessionalConversionUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        accountType: o("PolarisProfessionalConversionUtils").InterestAccount.unknown,
        appDisplayName: null,
        categoryId: null,
        collectContactInfo: !0,
        conversionFlowOrder: [],
        conversionStep: o("PolarisProfessionalConversionUtils").ConversionStep.init,
        createBusinessManager: !0,
        creatorBusinessConversionRequestInFlight: !1,
        entryPoint: null,
        fbUserId: null,
        fbUserNonce: null,
        isEligibleForATStoNUX: !1,
        logger: null,
        pageId: null,
        preferredBusinessId: null,
        professionalConversionNuxConfig: {
            should_show_edit_contact_info_step: !1
        },
        requestInFlight: !1,
        shouldShowCategory: !1,
        shouldShowContact: !1,
        sourceAppId: null,
        suggestedCategories: [],
        toastMessage: "",
        whatsappDeeplink: null,
        whatsappLinkRequestId: null,
        whatsappUserNonce: null
    };

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "GO_BACK":
                return babelHelpers.extends({}, t, {
                    conversionStep: t.conversionFlowOrder[t.conversionFlowOrder.indexOf(t.conversionStep) - 1]
                });
            case "GO_FORWARD":
                return babelHelpers.extends({}, t, {
                    conversionStep: t.conversionFlowOrder[t.conversionFlowOrder.indexOf(t.conversionStep) + 1]
                });
            case "SET_ACCOUNT_TYPE":
                return babelHelpers.extends({}, t, {
                    accountType: n.accountType
                });
            case "CATEGORIES_LOADED":
                return babelHelpers.extends({}, t, {
                    suggestedCategories: n.categories
                });
            case "RESET_CATEGORIES":
                return babelHelpers.extends({}, t, {
                    categoryId: null,
                    suggestedCategories: []
                });
            case "CATEGORY_CHOSEN":
                return babelHelpers.extends({}, t, {
                    categoryId: n.categoryId
                });
            case "SET_NUX_CONTACT_INFO_ELIGIBILITY":
                return babelHelpers.extends({}, t, {
                    conversionFlowOrder: n.newConversionFlowOrder
                });
            case "SET_PROFESSIONAL_CONVERSION_NUX_CONFIG":
                return babelHelpers.extends({}, t, {
                    professionalConversionNuxConfig: n.professionalConversionNuxConfig
                });
            case "SET_CREATOR_BUSINESS_CONVERSION_REQUEST_IN_FLIGHT":
                return babelHelpers.extends({}, t, {
                    creatorBusinessConversionRequestInFlight: n.creatorBusinessConversionRequestInFlight
                });
            case "SET_REQUEST_IN_FLIGHT":
                return babelHelpers.extends({}, t, {
                    requestInFlight: n.requestInFlight
                });
            case "SHOULD_SHOW_CATEGORY_CHOSEN":
                return babelHelpers.extends({}, t, {
                    shouldShowCategory: n.shouldShowCategory
                });
            case "SHOULD_SHOW_CONTACT_INFO":
                return babelHelpers.extends({}, t, {
                    shouldShowContact: n.shouldShowContact
                });
            case "INIT_PROFESSIONAL_CONVERSION_FLOW":
                return babelHelpers.extends({}, t, {
                    accountType: n.accountType,
                    appDisplayName: n.appDisplayName,
                    categoryId: n.categoryId,
                    collectContactInfo: n.collectContactInfo,
                    conversionFlowOrder: n.conversionFlowOrder,
                    conversionStep: n.conversionFlowOrder[0],
                    createBusinessManager: n.createBusinessManager,
                    entryPoint: n.entryPoint,
                    fbUserId: n.fbUserId,
                    fbUserNonce: n.fbUserNonce,
                    isEligibleForATStoNUX: n.isEligibleForATStoNUX,
                    logger: n.logger,
                    pageId: n.pageId,
                    preferredBusinessId: n.preferredBusinessId,
                    sourceAppId: n.sourceAppId,
                    whatsappUserNonce: n.whatsappUserNonce
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.professionalConversionReducer = s
}), 98)