__d("PolarisExploreUtil", ["$InternalEnum", "PolarisKeywordExploreStrings"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
            FOR_YOU: "for_you",
            NOT_PERSONALIZED: "nonpersonalized"
        }),
        s = function(n) {
            switch (n) {
                case e.FOR_YOU:
                    return o("PolarisKeywordExploreStrings").FOR_YOU;
                case e.NOT_PERSONALIZED:
                    return o("PolarisKeywordExploreStrings").NOT_PERSONALIZED
            }
        },
        u = function(n) {
            return n ? e.NOT_PERSONALIZED : e.FOR_YOU
        };
    l.ExplorePersonalizationOptions = e, l.getExplorePersonalizationOptionName = s, l.getExplorePersonalizationOptionKey = u
}), 98)