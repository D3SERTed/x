__d("Polarisbs_js_exn", ["Polarisbs_caml_exceptions", "xigRequireInterop"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("xigRequireInterop")(n("Polarisbs_caml_exceptions")),
        s = e.create("Js_exn.Error");

    function u(t) {
        return e.isCamlExceptionOrOpenVariant(t) ? t : [s, t]
    }

    function c(e) {
        throw new Error(e)
    }

    function d(e) {
        throw new EvalError(e)
    }

    function m(e) {
        throw new RangeError(e)
    }

    function p(e) {
        throw new ReferenceError(e)
    }

    function _(e) {
        throw new SyntaxError(e)
    }

    function f(e) {
        throw new TypeError(e)
    }

    function g(e) {
        throw new URIError(e)
    }
    l.$$Error = s, l.internalToOCamlException = u, l.raiseError = c, l.raiseEvalError = d, l.raiseRangeError = m, l.raiseReferenceError = p, l.raiseSyntaxError = _, l.raiseTypeError = f, l.raiseUriError = g
}), 34)