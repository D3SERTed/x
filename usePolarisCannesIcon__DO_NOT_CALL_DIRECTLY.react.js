__d("usePolarisCannesIcon__DO_NOT_CALL_DIRECTLY.react", ["$InternalEnum", "IGDS13PlusOutline24Icon.react", "IGDSLimitedContentIndonesianOutline24Icon.react", "IGDSLimitedContentItalianOutline24Icon.react", "IGDSLimitedContentPolishOutline24Icon.react", "IGDSLimitedContentTypeSquircleOutline24Icon.react", "IGDSMatureContentIndonesianOutline24Icon.react", "IGDSMatureContentItalianOutline24Icon.react", "IGDSMatureContentPolishOutline24Icon.react", "IGDSMoreContentTypeSquircleOutline24Icon.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react")),
        u = n("$InternalEnum")({
            DISTILLERY_13_PLUS: "teen_account_with_plus_13_badge",
            DISTILLERY_LIMITED_CONTENT: "teen_account_with_ff_badge",
            DISTILLERY_MORE_CONTENT: "teen_account_with_plus_18_badge",
            WWW_13_PLUS: "13-plus",
            WWW_LIMITED_CONTENT: "limited-content-icon",
            WWW_MORE_CONTENT: "mature-content",
            WWW_LIMITED_CONTENT_INDONESIAN: "limited-content-indonesian",
            WWW_LIMITED_CONTENT_ITALIAN: "limited-content-italian",
            WWW_LIMITED_CONTENT_POLISH: "limited-content-polish",
            WWW_MATURE_CONTENT_INDONESIAN: "mature-content-indonesian",
            WWW_MATURE_CONTENT_ITALIAN: "mature-content-italian",
            WWW_MATURE_CONTENT_POLISH: "mature-content-polish"
        });

    function c(e, t) {
        var n = o("react-compiler-runtime").c(5),
            a = t === void 0 ? "ig-primary-icon" : t,
            i = u.cast(e);
        if (i == null) return null;
        var l;
        n[0] !== i ? (l = i === u.DISTILLERY_13_PLUS ? r("IGDS13PlusOutline24Icon.react") : i === u.DISTILLERY_LIMITED_CONTENT ? r("IGDSLimitedContentTypeSquircleOutline24Icon.react") : i === u.DISTILLERY_MORE_CONTENT ? r("IGDSMoreContentTypeSquircleOutline24Icon.react") : i === u.WWW_13_PLUS ? r("IGDS13PlusOutline24Icon.react") : i === u.WWW_LIMITED_CONTENT ? r("IGDSLimitedContentTypeSquircleOutline24Icon.react") : i === u.WWW_LIMITED_CONTENT_INDONESIAN ? r("IGDSLimitedContentIndonesianOutline24Icon.react") : i === u.WWW_LIMITED_CONTENT_ITALIAN ? r("IGDSLimitedContentItalianOutline24Icon.react") : i === u.WWW_LIMITED_CONTENT_POLISH ? r("IGDSLimitedContentPolishOutline24Icon.react") : i === u.WWW_MORE_CONTENT ? r("IGDSMoreContentTypeSquircleOutline24Icon.react") : i === u.WWW_MATURE_CONTENT_INDONESIAN ? r("IGDSMatureContentIndonesianOutline24Icon.react") : i === u.WWW_MATURE_CONTENT_ITALIAN ? r("IGDSMatureContentItalianOutline24Icon.react") : i === u.WWW_MATURE_CONTENT_POLISH ? r("IGDSMatureContentPolishOutline24Icon.react") : (function() {
            throw Error("Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " + i)
        })(), n[0] = i, n[1] = l) : l = n[1];
        var c = l,
            d;
        return n[2] !== c || n[3] !== a ? (d = s.jsx(c, {
            alt: "",
            color: a,
            size: 15
        }), n[2] = c, n[3] = a, n[4] = d) : d = n[4], d
    }
    l.default = c
}), 98)