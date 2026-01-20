__d("EBMinosHasNewerMailboxKeys", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t, n) {
        return t == null || n == null ? !1 : (e == null ? void 0 : e.epoch_head) == null || (e == null ? void 0 : e.epoch_head_creation_time) == null ? !0 : e.epoch_head_creation_time !== n && n > e.epoch_head_creation_time
    }
    i.hasNewerMailboxKeys = e
}), 66)