__d("WADevToolMessageChannel", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = new MessageChannel,
        l, s = function() {
            return e = new MessageChannel, l(e), e
        },
        u = function() {
            return e
        },
        c = function(n) {
            l = n, l(e)
        };
    i.createNewChannel = s, i.getMostRecentChannel = u, i.onCreateNewChannel = c
}), 66)