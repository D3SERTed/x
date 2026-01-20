__d("WebBloksIGDatePicker", ["PolarisDOBFieldSelect.react", "PolarisDateHelpers", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 1e3;

    function c(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = t.getValues(),
            i = a.seconds;

        function l() {
            var e = new Date(i * u);
            return o("PolarisDateHelpers").dateToDateType(e)
        }

        function c(e) {
            return Math.floor(e.getTime() / u)
        }
        return s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            display: "content"
        }), {
            children: s.jsx(r("PolarisDOBFieldSelect.react"), {
                date: l(),
                onDateChange: function(r) {
                    var e = t.getExpression("on_date_picked");
                    e != null && n.executeCatch(t, e, [c(o("PolarisDateHelpers").dateTypeToDate(r))])
                }
            })
        }))
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)