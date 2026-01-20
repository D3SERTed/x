__d("useCDSButtonSpinner", ["FocusManager", "getActiveElement", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useEffect,
        c = s.useRef,
        d = {
            spinnerContainer: {
                boxSizing: "x9f619",
                left: "x1nrll8i",
                insetInlineStart: null,
                insetInlineEnd: null,
                position: "x10l6tqk",
                top: "xwa60dl",
                transform: "x11lhmoz",
                zIndex: "x1vjfegm",
                $$css: !0
            }
        };

    function m(e, t, n) {
        n === void 0 && (n = !0);
        var a = c(null),
            i = c(!1),
            l = c(!1);
        u(function() {
            var s = a.current;
            t ? (!l.current && s != null && e.current != null && r("getActiveElement")() === e.current && o("FocusManager").focusElement(s), l.current = !0) : (l.current && i.current && e.current != null && n && o("FocusManager").focusElement(e.current), l.current = !1)
        }, [e, l, i, t, n]);
        var s = function(t) {
                a.current != null && t.target === a.current && (i.current = !0)
            },
            d = function(t) {
                a.current != null && t.target === a.current && (i.current = !1)
            };
        return {
            handleContainerBlur: d,
            handleContainerFocus: s,
            spinnerRef: a
        }
    }
    l.spinnerContainerStyle = d, l.useCDSButtonSpinner = m
}), 98)