__d("delegateZenonCallInviteModel", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        e.getCurrentInvite = t.getCurrentInvite.bind(t), e.startListening = t.startListening.bind(t), e.stopListening = t.stopListening.bind(t), e.dismiss = t.dismiss.bind(t), e.accept = t.accept.bind(t), e.decline = t.decline.bind(t), t.addListener("callInvite", function(t) {
            e.emit("callInvite", t)
        })
    }
    i.default = e
}), 66)