__d("polarisSentryFeedbackReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        modal: null
    };

    function l(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "SENTRY_SHOW_FEEDBACK":
                return babelHelpers.extends({}, t, {
                    modal: n.modal
                });
            case "SENTRY_DISMISS_FEEDBACK":
                return babelHelpers.extends({}, t, {
                    modal: null
                })
        }
        return t
    }
    i.INITIAL_STATE = e, i.sentryFeedbackReducer = l
}), 66)