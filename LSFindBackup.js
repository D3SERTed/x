__d("LSFindBackup", ["LSArrayGetObjectAt", "LSIsEncryptionVersionSecure", "LSLogMebClientEvent.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(e) {
            return t.sequence([function(e) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][LSEncryptedBackupsFindBackupStoredProcedure] Beginning execution."), t.islc(t.filter(t.db.table(168).fetch(), function(e) {
                    return t.i64.eq(e.authorityLevel, t.i64.cast([0, 80]))
                }), 0, t.i64.to_float(t.i64.cast([0, 1]))).next().then(function(e, o) {
                    var a, i = e.done,
                        l = e.value;
                    return i ? (a = [void 0, void 0, void 0, void 0, void 0, void 0, void 0, t.i64.cast([0, 1]), void 0, void 0, void 0, void 0, void 0, void 0, void 0, t.i64.cast([0, 20]), void 0, void 0], r[1] = a[0], r[2] = a[1], r[3] = a[2], r[4] = a[3], r[5] = a[4], r[6] = a[5], r[7] = a[6], r[8] = a[7], r[9] = a[8], r[10] = a[9], r[11] = a[10], r[12] = a[11], r[13] = a[12], r[14] = a[13], r[15] = a[14], r[16] = a[15], r[17] = a[16], r[18] = a[17], a) : (o = l.item, t.sequence([function(e) {
                        return r[32] = o.backupTenancy, r[31] = o.encryptionVersion, r[27] = void 0, t.i64.neq(r[27], void 0) ? t.resolve(r[28] = r[27]) : t.sequence([function(e) {
                            return r[33] = t.createArray(), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 0])).then(function(e) {
                                var t;
                                return t = e, r[34] = t[0], t
                            })
                        }, function(e) {
                            return r[34] && (r[43] = (r[33].push(t.i64.cast([0, 0])), r[33])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 2])).then(function(e) {
                                var t;
                                return t = e, r[35] = t[0], t
                            })
                        }, function(e) {
                            return r[35] && (r[43] = (r[33].push(t.i64.cast([0, 2])), r[33])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 3])).then(function(e) {
                                var t;
                                return t = e, r[36] = t[0], t
                            })
                        }, function(e) {
                            return r[36] && (r[43] = (r[33].push(t.i64.cast([0, 3])), r[33])), t.storedProcedure(n("LSIsEncryptionVersionSecure"), t.i64.cast([0, 4])).then(function(e) {
                                var t;
                                return t = e, r[37] = t[0], t
                            })
                        }, function(e) {
                            return r[37] && (r[43] = (r[33].push(t.i64.cast([0, 4])), r[33])), r[38] = t.createArray(), r[39] = t.i64.of_int32(r[33].length), t.i64.gt(r[39], t.i64.cast([0, 0])) ? t.loopAsync(r[39], function(e) {
                                return r[43] = e, t.sequence([function(e) {
                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[33], r[43]).then(function(e) {
                                        var t;
                                        return t = e, r[44] = t[0], r[45] = t[1], t
                                    })
                                }, function(e) {
                                    return r[46] = (r[38].push(r[44]), r[38])
                                }])
                            }) : t.resolve()
                        }, function(e) {
                            return t.sequence([function(e) {
                                return r[43] = t.createArray(), r[44] = t.i64.of_int32(r[38].length), t.i64.gt(r[44], t.i64.cast([0, 0])) ? t.loopAsync(r[44], function(e) {
                                    return r[46] = e, t.sequence([function(e) {
                                        return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[38], r[46]).then(function(e) {
                                            var t;
                                            return t = e, r[47] = t[0], r[48] = t[1], t
                                        })
                                    }, function(e) {
                                        return r[49] = (r[43].push(t.i64.to_string(r[47])), r[43])
                                    }])
                                }) : t.resolve()
                            }, function(e) {
                                return r[45] = r[43].join(","), r[40] = r[45]
                            }])
                        }, function(e) {
                            return r[38].some(function(e) {
                                return t.i64.eq(r[31], e)
                            }) ? r[41] = r[31] : r[41] = void 0, t.i64.neq(r[41], void 0) ? r[42] = r[41] : r[42] = void 0, r[28] = r[42]
                        }])
                    }, function(e) {
                        var n;
                        return t.i64.neq(r[28], void 0) ? r[29] = r[28] : r[29] = t.i64.cast([0, 0]), t.i64.neq(r[32], void 0) ? r[30] = r[32] : r[30] = t.i64.cast([0, 1]), n = [o.backupId, o.deviceId, o.mailboxRootKeyBlob, o.ocmfClientStateBlob, void 0, void 0, r[29], r[30], o.epochAuthPublicKeyBlob, o.epochAuthPrivateKeyBlob, o.devicePublicKeyBlob, o.devicePrivateKeyBlob, o.epochStoragePublicKeyBlob, o.epochStoragePrivateKeyBlob, o.obliviousValidationTokenBlob, o.authorityLevel, void 0, void 0], r[1] = n[0], r[2] = n[1], r[3] = n[2], r[4] = n[3], r[5] = n[4], r[6] = n[5], r[7] = n[6], r[8] = n[7], r[9] = n[8], r[10] = n[9], r[11] = n[10], r[12] = n[11], r[13] = n[12], r[14] = n[13], r[15] = n[14], r[16] = n[15], r[17] = n[16], r[18] = n[17]
                    }]))
                })
            }, function(e) {
                return t.i64.neq(r[1], void 0) ? r[20] = t.i64.to_string(r[1]) : r[20] = void 0, r[21] = t.i64.of_float(Date.now()), r[22] = t.i64.random(), r[24] = "Finishing execution. Execution time: ", r[25] = t.i64.to_string(t.i64.sub(r[21], r[0])), r[26] = " ms", r[23] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][LSEncryptedBackupsFindBackupStoredProcedure] ", r[23], r[24], r[23], r[25], r[23], r[26]].join("")), t.i64.eq(t.i64.mod_(r[22], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[27] = ",", r[28] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "LSEncryptedBackupsFindBackupStoredProcedure", [r[24], r[27], r[25], r[27], r[26]].join(""), r[28], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                return o[0] = r[20]
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsFindBackupStoredProcedure", e.__tables__ = ["secure_encrypted_backups_client_state"], a.exports = e
}), null)