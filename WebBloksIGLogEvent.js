__d("WebBloksIGLogEvent", ["FalcoLoggerInternal", "PolarisConfig", "WebBloksFalcoPolicyData"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n, a) {
        var i = o("PolarisConfig").getViewerId(),
            l = o("FalcoLoggerInternal").create(t, r("WebBloksFalcoPolicyData").get(t));
        l.log(function() {
            return babelHelpers.extends({
                pk: i
            }, a)
        })
    }
    l.default = e
}), 98)