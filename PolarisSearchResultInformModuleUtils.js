__d("PolarisSearchResultInformModuleUtils", ["FBLogger", "PolarisSearchResultInformModuleBehavior"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e != null) {
            var t = c(e);
            if (t == null) return !0;
            switch (t) {
                case r("PolarisSearchResultInformModuleBehavior").BlockResults:
                case r("PolarisSearchResultInformModuleBehavior").AllowButHideResults:
                    return !0;
                case r("PolarisSearchResultInformModuleBehavior").ShowResults:
                case r("PolarisSearchResultInformModuleBehavior").BodylessFooterMessage:
                    return !1
            }
        }
        return !1
    }

    function s(e) {
        if (e != null) {
            var t = c(e);
            if (t == null) return !1;
            switch (t) {
                case r("PolarisSearchResultInformModuleBehavior").ShowResults:
                case r("PolarisSearchResultInformModuleBehavior").BlockResults:
                case r("PolarisSearchResultInformModuleBehavior").BodylessFooterMessage:
                    return !1;
                case r("PolarisSearchResultInformModuleBehavior").AllowButHideResults:
                    return !0
            }
        }
        return !1
    }

    function u(e) {
        if (e != null) {
            var t = c(e);
            return t === r("PolarisSearchResultInformModuleBehavior").BodylessFooterMessage
        }
        return !1
    }

    function c(e) {
        if (e === null) return null;
        var t = r("PolarisSearchResultInformModuleBehavior").cast(e);
        return t === null ? (r("FBLogger")("ig_web").warn("unsupported inform module behavior %i", e), null) : t
    }
    l.getResultsHiddenByDefault = e, l.getCanShowSeeResultsButton = s, l.shouldShowBodylessInformMessage = u
}), 98)