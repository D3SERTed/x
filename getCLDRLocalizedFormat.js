__d("getCLDRLocalizedFormat", ["CLDRDateFormatConfig", "FBLogger", "IntlDateFormatsCLDRWidthEnum", "RegionDatetimePatterns", "flipObject"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("CLDRDateFormatConfig").CLDRConfigeratorFormats,
        l = n("CLDRDateFormatConfig").CLDRRegionalConfigeratorFormats,
        s = n("flipObject")(n("RegionDatetimePatterns"));

    function u(t) {
        if (t == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", not supported by configurator.', t);
        var r, o, a = t.split("_"),
            i = a[0],
            u = babelHelpers.arrayLikeToArray(a).slice(1),
            m = i + "Formats";
        switch (t in s ? o = l : o = e, m) {
            case "dateFormats":
            case "timeFormats":
                var p = c(u[0]);
                if (p == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", category: "%s", with unsupported width: "undefined"', t, m);
                if (r = o[m][p], r == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", category: "%s", width: "%s", with unsupported localization', t, m, p);
                break;
            case "dateTimeFormats":
                var _ = c(u[0]),
                    f = c(u[1]);
                if (_ == null || f == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", category: "%s", with unsupported width: dateFormatKey="undefined" timeFormatKey="undefined"', t, m);
                r = o[m][_];
                var g = o.dateFormats[_],
                    h = o.timeFormats[f];
                if (r == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", category: "%s", date width: "%s", and time width: "%s", with unsupported localization', t, m, _, f);
                r = r.replace("{0}", h).replace("{1}", g);
                break;
            default:
                m = "availableFormats";
                var y = i;
                if (y.includes("j") && (y = d(y, o.timeFormats)), r = o[m][y], r == null) throw n("FBLogger")("internationalization").mustfixThrow('Format: "%s", with key: "%s", not supported by CLDR', t, y)
        }
        return r
    }

    function c(e) {
        if (e == null) throw n("FBLogger")("internationalization").mustfixThrow("Expected CLDR width key to not be null");
        return n("IntlDateFormatsCLDRWidthEnum")[e.toUpperCase()]
    }

    function d(e, t) {
        var r, o = t.short;
        return o == null ? (n("FBLogger")("formatDate").blameToPreviousFile().warn('CLDR `timeFormat`, width `short` required for 24 hour localization not found for availableKey: "%s"', e), r = "h") : r = o.includes("H") ? "H" : "h", e.replace("j", r)
    }
    a.exports = u
}), null)