__d("polarisSetPageTitle", ["ExecutionEnvironment"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = null;

    function u(n) {
        (e || (e = r("ExecutionEnvironment"))).canUseDOM ? n != null && n !== "" ? (s = document.title, document.title = n.toString()) : s != null && s !== "" && (document.title = s) : n != null && n !== "" && (t._pageTitleText = n)
    }
    l.default = u
}), 98)