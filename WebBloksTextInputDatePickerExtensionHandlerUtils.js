__d("WebBloksTextInputDatePickerExtensionHandlerUtils", ["WebBloksComponentContext", "WebBloksUtils"], (function(t, n, r, o, a, i, l) {
    function e(e) {
        var t = e.get("extensions"),
            n = o("WebBloksComponentContext").useWebBloksContext(),
            r = n.bloksContext,
            a = n.executeOnNextTickCatch,
            i = o("WebBloksUtils").findExtension(t, "bk.components.TextInputDatePickerExtension");
        if (!i) return null;
        var l = i.getValues(),
            c = l.initial_time_seconds,
            d = l.maximum_time_seconds,
            m = l.minimum_time_seconds,
            p = l.mode,
            _ = i.getExpression("on_date_change");
        return p === "time" ? {
            typeOverride: "time",
            initialValue: u(c != null ? c * 1e3 : Date.now()),
            minmaxProps: null,
            onChange: function(n) {
                if (n) {
                    var t = n.split(":").map(Number),
                        o = t[0],
                        i = t[1],
                        l = new Date;
                    l.setUTCHours(o, i, 0, 0), _ != null && a(e, _, [parseInt(l.getTime() / 1e3, 10), e, r])
                }
            }
        } : {
            typeOverride: "date",
            initialValue: s(c != null ? c * 1e3 : Date.now()),
            minmaxProps: {
                min: m != null ? s(m * 1e3) : void 0,
                max: d != null ? s(d * 1e3) : void 0
            },
            onChange: function(n) {
                if (n) {
                    var t = n.split("-").map(Number),
                        o = t[0],
                        i = t[1],
                        l = t[2],
                        s = new Date;
                    s.setUTCFullYear(o), s.setUTCMonth(i - 1), s.setUTCDate(l), s.setUTCHours(0, 0, 0, 0), _ != null && a(e, _, [parseInt(s.getTime() / 1e3, 10), e, r])
                }
            }
        }
    }
    var s = function(t) {
            var e = new Date(t);
            return [String(e.getUTCFullYear()).padStart(4, "0"), String(e.getUTCMonth() + 1).padStart(2, "0"), String(e.getUTCDate()).padStart(2, "0")].join("-")
        },
        u = function(t) {
            var e = new Date(t);
            return [e.getUTCHours().toString().padStart(2, "0"), e.getUTCMinutes().toString().padStart(2, "0")].join(":")
        };
    l.useWebBloksTextInputDateProps = e
}), 98)