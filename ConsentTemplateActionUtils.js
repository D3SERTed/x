__d("ConsentTemplateActionUtils", ["FBLogger", "FRLXAuthHomeControllerRouteBuilder", "THXBarcelonaFeedControllerRouteBuilder", "XCometHomeControllerRouteBuilder", "XMessengerDotComCometRootControllerRouteBuilder", "XPolarisFeedControllerRouteBuilder", "goForceFullPageRedirectTo"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        if (t("flow_finished"), n != null) {
            n();
            return
        }
        var o = s(e);
        r("goForceFullPageRedirectTo")(o)
    }

    function s(e) {
        switch (e) {
            case "facebook_comet":
                return r("XCometHomeControllerRouteBuilder").buildURL({});
            case "facebook_weblite":
                return r("XCometHomeControllerRouteBuilder").buildURL({});
            case "messenger_dot_com":
                return r("XMessengerDotComCometRootControllerRouteBuilder").buildURL({});
            case "instagram_web":
                return r("XPolarisFeedControllerRouteBuilder").buildURL({});
            case "meta_comet":
                return r("FRLXAuthHomeControllerRouteBuilder").buildURL({});
            case "barcelona_web":
                return r("THXBarcelonaFeedControllerRouteBuilder").buildURL({});
            default:
                throw r("FBLogger")("consent_core").mustfixThrow("Surface %s is not supported by Consent Template infra and cannot be used for shutdown experience", e)
        }
    }
    l.handleEndOfConsentFlow = e
}), 98)