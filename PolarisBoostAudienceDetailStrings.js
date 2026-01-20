__d("PolarisBoostAudienceDetailStrings", ["fbt", "PolarisBoostAudienceUtils", "PolarisBoostDefaultValues"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e = s._( /*BTDS*/ "People similar to your followers");

    function u(e) {
        var t = e === "NONE" ? "off" : "on";
        return s._( /*BTDS*/ "Targeting Expansion: {Targeting expansion status}", [s._param("Targeting expansion status", t)])
    }
    var c = function(t) {
            switch (t) {
                case "FEMALE":
                    return s._( /*BTDS*/ "Women").toString();
                case "MALE":
                    return s._( /*BTDS*/ "Men").toString();
                case "ALL":
                default:
                    return ""
            }
        },
        d = function(t, n, r) {
            var e = t.slice(0, r);
            if (e.length < 2) {
                var o;
                return (o = t[0]) != null ? o : ""
            }
            var a = e.pop(),
                i = e.join(", "),
                l = n === "and" ? s._( /*BTDS*/ "and").toString() : s._( /*BTDS*/ "or").toString();
            return i + " " + l + " " + a
        };

    function m(e, t) {
        var n = e != null && o("PolarisBoostAudienceUtils").getIsDefaultAdvantagePlusAudienceFromAudience(e);
        if (!n && (e == null || e.audienceID == null || e.audienceID === "")) return o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE_DETAILS;
        var r = e.displayName,
            a = e.geoLocations,
            i = e.interests,
            l = e.maxAge,
            s = e.minAge,
            m = e.targetGenders,
            p = e.targetRelaxOption,
            _ = [r];
        if (n) return a && _.push(d(a.map(function(e) {
            return e.display_name
        }), "and", 3)), _.filter(function(e) {
            return e !== ""
        }).join(" | ");
        var f = c(m),
            g = l === o("PolarisBoostDefaultValues").DEFAULT_MAX_AGE ? s + "+" : s + "-" + l;
        return f === "" ? _.push(g) : _.push(f + ", " + g), a && _.push(d(a.map(function(e) {
            return e.display_name
        }), "and", 3)), i && _.push(d(i.map(function(e) {
            return e.name
        }), "or", 3)), t && _.push(u(p).toString()), _.filter(function(e) {
            return e !== ""
        }).join(" | ")
    }
    l.SUGGESTED_AUDIENCE_DETAILS = e, l.getTargetingExpansionLabel = u, l.formatTopN = d, l.createAudienceDetailSummary = m
}), 226)