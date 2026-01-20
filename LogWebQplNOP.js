__d("LogWebQplNOP", ["I64", "LSIntEnum", "Promise", "QPLUserFlow", "WAHashStringToNumber", "WALogger", "qpl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c;

    function d(e) {
        var t = e == null ? null : (c || (c = o("I64"))).to_int32(e);
        switch (t) {
            case 521476165:
                return r("qpl")._(521476165, "2432");
            case 521481602:
                return r("qpl")._(521481602, "829");
            default:
                return null
        }
    }

    function m(t, a, i, l, m, p) {
        return new(s || (s = n("Promise")))(function(n, s) {
            try {
                var _ = m ? (u || (u = o("LSIntEnum"))).unwrapIntEnum(m) : null,
                    f = d(a);
                if (f != null && i != null) {
                    var g, h = {
                        int: {
                            num_messages: (c || (c = o("I64"))).to_int32(l)
                        },
                        string: {
                            message_count: String(l),
                            taskSource: (g = _ == null ? void 0 : _.toString()) != null ? g : "unknown"
                        }
                    };
                    p === !0 ? r("QPLUserFlow").endSuccess(f, {
                        annotations: h,
                        instanceKey: o("WAHashStringToNumber").hashStringToNumber(t)
                    }) : p === !1 ? r("QPLUserFlow").endFailure(f, i, {
                        annotations: h,
                        instanceKey: o("WAHashStringToNumber").hashStringToNumber(t)
                    }) : (r("QPLUserFlow").addAnnotations(f, h, {
                        instanceKey: o("WAHashStringToNumber").hashStringToNumber(t)
                    }), r("QPLUserFlow").addPoint(f, i, {
                        instanceKey: o("WAHashStringToNumber").hashStringToNumber(t)
                    }))
                }
                n()
            } catch (t) {
                o("WALogger").ERROR(e || (e = babelHelpers.taggedTemplateLiteralLoose(["LSLogWebQpl error: ", ""])), t), n()
            }
        })
    }
    l.call = m
}), 98)