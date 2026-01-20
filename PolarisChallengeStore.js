__d("PolarisChallengeStore", ["polarisChallengeReducer", "polarisDevtoolsEnhancer", "polarisSentryFeedbackReducer", "polarisToastMiddleware", "polarisToastReducer", "redux-thunk-wwwig", "redux-wwwig"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("polarisDevtoolsEnhancer")(o("redux-wwwig").applyMiddleware(r("polarisToastMiddleware"), r("redux-thunk-wwwig")));

    function s() {
        return o("redux-wwwig").createStore(o("redux-wwwig").combineReducers({
            challenge: r("polarisChallengeReducer"),
            sentryFeedback: o("polarisSentryFeedbackReducer").sentryFeedbackReducer,
            toasts: o("polarisToastReducer").toastReducer
        }), e)
    }
    l.createChallengeStore = s
}), 98)