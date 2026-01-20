__d("LSLoadAndEncryptProtobufWithInputsV2", ["LSArrayGetObjectAt", "LSBase64Encode.nop", "LSCreateDerivedKeys.nop", "LSGetBlobFromString.nop", "LSHmac_v2.nop", "LSLogMebClientEvent.nop", "LSQueryLocalPersistenceStoreForBackup.nop", "LSQueryLocalPersistenceStoreSupplementalForBackup.nop", "LSQueryLocalPersistenceStoreTagsForBackup.nop", "LSSymmetricEncryptionCreateEncryptedData.nop"], (function(t, n, r, o, a, i) {
    function e() {
        var e = arguments,
            t = e[e.length - 1],
            r = [],
            o = [];
        return t.sequence([function(a) {
            return t.sequence([function(o) {
                return r[0] = t.i64.of_float(Date.now()), (function(e) {
                    t.logger(e).info(e)
                })("[EncryptedBackups][loadAndEncryptProtobufWithInputsV2] Beginning execution."), r[1] = t.i64.of_float(Date.now()), t.i64.eq(e[0], t.i64.cast([0, 1])) ? t.sequence([function(o) {
                    return t.nativeOperation(n("LSQueryLocalPersistenceStoreForBackup.nop"), e[1], e[2]).then(function(e) {
                        var t;
                        return t = e, r[10] = t[0], r[11] = t[1], r[12] = t[2], t
                    })
                }, function(o) {
                    return t.nativeOperation(n("LSQueryLocalPersistenceStoreTagsForBackup.nop"), e[1], e[2]).then(function(e) {
                        var t;
                        return t = e, r[13] = t[0], t
                    })
                }, function(o) {
                    var a, i, l;
                    return r[14] = new t.Map, r[14].set("message_tags", r[13]), r[15] = new t.Map, r[15].set("mt", r[14]), t.blobs.neq(r[10], void 0) ? t.sequence([function(o) {
                        return r[18] = e[5].get("message_payload_encryption_keys"), r[19] = r[18].get("payload_key"), t.nativeOperation(n("LSSymmetricEncryptionCreateEncryptedData.nop"), r[19], t.blobs.of_string(["message_thread", "_", e[1]].join("")), r[10]).then(function(e) {
                            var t;
                            return t = e, r[20] = t[0], t
                        })
                    }, function(e) {
                        return t.blobs.neq(r[20], void 0) ? t.sequence([function(e) {
                            return t.nativeOperation(n("LSBase64Encode.nop"), r[20]).then(function(e) {
                                var t;
                                return t = e, r[24] = t[0], t
                            })
                        }, function(e) {
                            return r[21] = r[24]
                        }]) : t.resolve(r[21] = void 0)
                    }, function(o) {
                        var a;
                        return r[21] !== void 0 ? t.sequence([function(e) {
                            return r[15] !== void 0 ? t.sequence([function(e) {
                                return r[27] = r[15].get("mt"), r[27] ? r[28] = !1 : r[28] = !0, r[28] ? t.resolve(r[29] = void 0) : t.sequence([function(e) {
                                    return r[31] = new t.Map, r[32] = r[27].keys(), r[33] = t.i64.of_int32(r[32].length), t.i64.gt(r[33], t.i64.cast([0, 0])) ? t.loopAsync(r[33], function(e) {
                                        return r[34] = e, t.sequence([function(e) {
                                            return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[32], r[34]).then(function(e) {
                                                var t;
                                                return t = e, r[35] = t[0], r[36] = t[1], t
                                            })
                                        }, function(e) {
                                            return r[37] = r[27].get(r[35]), r[31].set(r[35], r[37])
                                        }])
                                    }) : t.resolve()
                                }, function(e) {
                                    return r[29] = r[31]
                                }])
                            }, function(e) {
                                return r[29] !== void 0 ? (r[31] = t.toJSON(r[29]), r[30] = r[31]) : r[30] = void 0, r[24] = r[30]
                            }]) : t.resolve(r[24] = void 0)
                        }, function(n) {
                            var o;
                            return r[15] !== void 0 ? (r[27] = r[15].get("mooos"), r[25] = r[27]) : r[25] = void 0, r[26] = new t.Map, r[26].set("backup_action", e[0]), r[26].set("protobuf_encrypted", r[21]), r[26].set("supplemental_data_encrypted", void 0), r[26].set("timestamp_ms", e[4]), r[26].set("message_tags", r[24]), r[26].set("serialized_attachment_backup_payload", void 0), r[26].set("maybe_ooo_supplemental_upload", r[25]), o = [r[26], void 0], r[22] = o[0], r[23] = o[1]
                        }]) : t.resolve(((function(e) {
                            t.logger(e).info(e)
                        })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_ENCRYPTION_FAILED"), r[24] = new t.Map, r[24].set("error_code", t.i64.cast([0, 62])), r[24].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[24].set("error_message", ""), a = [void 0, r[24]], r[22] = a[0], r[23] = a[1]))
                    }, function(e) {
                        var t;
                        return t = [r[22], r[23]], r[16] = t[0], r[17] = t[1], t
                    }]) : t.resolve((r[12] ? ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_ALREADY_DELETED"), r[20] = new t.Map, r[20].set("error_code", t.i64.cast([0, 70])), r[20].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[20].set("error_message", ""), a = [void 0, r[20]], r[18] = a[0], r[19] = a[1]) : ((function(e) {
                        t.logger(e).info(e)
                    })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_NOT_FOUND_IN_TOPLEVEL_TABLE"), r[20] = new t.Map, r[20].set("error_code", t.i64.cast([0, 63])), r[20].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[20].set("error_message", ""), i = [void 0, r[20]], r[18] = i[0], r[19] = i[1]), l = [r[18], r[19]], r[16] = l[0], r[17] = l[1]))
                }, function(e) {
                    var t;
                    return t = [r[16], r[17]], r[2] = t[0], r[3] = t[1], t
                }]) : t.sequence([function(o) {
                    return t.i64.eq(e[0], t.i64.cast([0, 2])) ? t.sequence([function(o) {
                        var a;
                        return e[3] !== void 0 ? t.sequence([function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreSupplementalForBackup.nop"), e[1], e[2], e[3]).then(function(e) {
                                var t;
                                return t = e, r[14] = t[0], r[15] = t[1], t
                            })
                        }, function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreTagsForBackup.nop"), e[1], e[2]).then(function(e) {
                                var t;
                                return t = e, r[16] = t[0], t
                            })
                        }, function(o) {
                            var a;
                            return r[17] = new t.Map, r[17].set("message_tags", r[16]), r[18] = new t.Map, r[18].set("mt", r[17]), t.blobs.neq(r[14], void 0) ? t.sequence([function(o) {
                                var a;
                                return e[3] !== void 0 ? t.sequence([function(o) {
                                    var a;
                                    return r[23] = e[5].get("mailbox_root_key_v2"), t.blobs.neq(r[23], void 0) ? t.sequence([function(o) {
                                        return r[26] = e[5].get("message_payload_encryption_keys"), r[27] = r[26].get("epoch_root_key"), r[28] = t.createArray(), r[41] = (r[28].push(t.i64.cast([0, 32])), r[28]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("a2RmX2luZm86bWFpbGJveF9yb290X2tleV92Mj5zdXBwbGVtZW50YWxfcHJmX2tleQ=="), void 0, r[23], r[28]).then(function(e) {
                                            var t;
                                            return t = e, r[29] = t[0], t
                                        })
                                    }, function(e) {
                                        return r[29] !== void 0 ? t.sequence([function(e) {
                                            return r[41] = t.i64.of_int32(r[29].length), t.i64.ge(r[41], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[29], t.i64.cast([0, 0])).then(function(e) {
                                                    var t;
                                                    return t = e, r[43] = t[0], r[44] = t[1], t
                                                })
                                            }, function(e) {
                                                return r[42] = r[43]
                                            }]) : t.sequence([function(e) {
                                                return (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), r[44] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })(["[EncryptedBackups][MEBCryptoUtils] ", "", r[44]].join("")), r[43] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", r[44], r[43], t.i64.cast([0, 3]))
                                            }, function(e) {
                                                return r[42] = void 0
                                            }])
                                        }, function(e) {
                                            return r[30] = r[42]
                                        }]) : t.sequence([function(e) {
                                            return (function(e) {
                                                t.logger(e).mustfix(e)
                                            })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), r[42] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                                t.logger(e).mustfix(e)
                                            })(["[EncryptedBackups][MEBCryptoUtils] ", "", r[42]].join("")), r[41] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", r[42], r[41], t.i64.cast([0, 3]))
                                        }, function(e) {
                                            return r[30] = void 0
                                        }])
                                    }, function(e) {
                                        return t.blobs.neq(r[30], void 0) ? r[31] = !0 : r[31] = !1, r[31] || ((function(e) {
                                            t.logger(e).mustfix(e)
                                        })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), r[32] = t.createArray(), r[41] = (r[32].push(t.i64.cast([0, 32])), r[32]), t.nativeOperation(n("LSCreateDerivedKeys.nop"), t.blob("a2RmX2luZm86bWFpbGJveF9yb290X2tleV92Mj5zdXBwbGVtZW50YWxfZW5jX2tleQ=="), void 0, r[27], r[32]).then(function(e) {
                                            var t;
                                            return t = e, r[33] = t[0], t
                                        })
                                    }, function(e) {
                                        return r[33] !== void 0 ? t.sequence([function(e) {
                                            return r[41] = t.i64.of_int32(r[33].length), t.i64.ge(r[41], t.i64.cast([0, 1])) ? t.sequence([function(e) {
                                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[33], t.i64.cast([0, 0])).then(function(e) {
                                                    var t;
                                                    return t = e, r[43] = t[0], r[44] = t[1], t
                                                })
                                            }, function(e) {
                                                return r[42] = r[43]
                                            }]) : t.sequence([function(e) {
                                                return (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM."), r[44] = "CreateDerivedKeys returned an empty list of keys. This should never happen; aborting dasm VM.", (function(e) {
                                                    t.logger(e).mustfix(e)
                                                })(["[EncryptedBackups][MEBCryptoUtils] ", "", r[44]].join("")), r[43] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", r[44], r[43], t.i64.cast([0, 3]))
                                            }, function(e) {
                                                return r[42] = void 0
                                            }])
                                        }, function(e) {
                                            return r[34] = r[42]
                                        }]) : t.sequence([function(e) {
                                            return (function(e) {
                                                t.logger(e).mustfix(e)
                                            })("[EncryptedBackups][MEBCryptoUtils] CreateDerivedKeys returned null. This should never happen; aborting dasm VM."), r[42] = "CreateDerivedKeys returned null. This should never happen; aborting dasm VM.", (function(e) {
                                                t.logger(e).mustfix(e)
                                            })(["[EncryptedBackups][MEBCryptoUtils] ", "", r[42]].join("")), r[41] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "MEBCryptoUtils", r[42], r[41], t.i64.cast([0, 3]))
                                        }, function(e) {
                                            return r[34] = void 0
                                        }])
                                    }, function(o) {
                                        return t.blobs.neq(r[34], void 0) ? r[35] = !0 : r[35] = !1, r[35] || ((function(e) {
                                            t.logger(e).mustfix(e)
                                        })("LS::assert is failed. Attempting to coerce a null value to nonnull."), t.throw("LS::assert is failed. Attempting to coerce a null value to nonnull.")), t.nativeOperation(n("LSGetBlobFromString.nop"), e[3]).then(function(e) {
                                            var t;
                                            return t = e, r[36] = t[0], t
                                        })
                                    }, function(e) {
                                        return t.nativeOperation(n("LSHmac_v2.nop"), r[30], r[36]).then(function(e) {
                                            var t;
                                            return t = e, r[37] = t[0], t
                                        })
                                    }, function(e) {
                                        return t.nativeOperation(n("LSSymmetricEncryptionCreateEncryptedData.nop"), r[34], t.blob("c3VwcGxlbWVudGFsX2VuY19hYWQ="), r[36]).then(function(e) {
                                            var t;
                                            return t = e, r[38] = t[0], t
                                        })
                                    }, function(o) {
                                        var a;
                                        return t.blobs.neq(r[38], void 0) ? t.sequence([function(o) {
                                            return r[41] = new t.Map, r[41].set("sk_ciphertext", r[38]), r[41].set("sk_hash", r[37]), r[42] = e[5].get("message_payload_encryption_keys"), r[43] = r[42].get("payload_key"), t.nativeOperation(n("LSSymmetricEncryptionCreateEncryptedData.nop"), r[43], t.blobs.of_string(["message_thread", "_", e[1]].join("")), r[14]).then(function(e) {
                                                var t;
                                                return t = e, r[44] = t[0], t
                                            })
                                        }, function(e) {
                                            return t.blobs.neq(r[44], void 0) ? t.sequence([function(e) {
                                                return t.nativeOperation(n("LSBase64Encode.nop"), r[44]).then(function(e) {
                                                    var t;
                                                    return t = e, r[48] = t[0], t
                                                })
                                            }, function(e) {
                                                return r[45] = r[48]
                                            }]) : t.resolve(r[45] = void 0)
                                        }, function(o) {
                                            var a;
                                            return r[45] !== void 0 ? t.sequence([function(e) {
                                                return r[18] !== void 0 ? t.sequence([function(e) {
                                                    return r[51] = r[18].get("mt"), r[51] ? r[52] = !1 : r[52] = !0, r[52] ? t.resolve(r[53] = void 0) : t.sequence([function(e) {
                                                        return r[55] = new t.Map, r[56] = r[51].keys(), r[57] = t.i64.of_int32(r[56].length), t.i64.gt(r[57], t.i64.cast([0, 0])) ? t.loopAsync(r[57], function(e) {
                                                            return r[58] = e, t.sequence([function(e) {
                                                                return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[56], r[58]).then(function(e) {
                                                                    var t;
                                                                    return t = e, r[59] = t[0], r[60] = t[1], t
                                                                })
                                                            }, function(e) {
                                                                return r[61] = r[51].get(r[59]), r[55].set(r[59], r[61])
                                                            }])
                                                        }) : t.resolve()
                                                    }, function(e) {
                                                        return r[53] = r[55]
                                                    }])
                                                }, function(e) {
                                                    return r[53] !== void 0 ? (r[55] = t.toJSON(r[53]), r[54] = r[55]) : r[54] = void 0, r[48] = r[54]
                                                }]) : t.resolve(r[48] = void 0)
                                            }, function(n) {
                                                var o;
                                                return r[18] !== void 0 ? (r[51] = r[18].get("mooos"), r[49] = r[51]) : r[49] = void 0, r[50] = new t.Map, r[50].set("backup_action", e[0]), r[50].set("protobuf_encrypted", r[45]), r[50].set("supplemental_data_encrypted", r[41]), r[50].set("timestamp_ms", e[4]), r[50].set("message_tags", r[48]), r[50].set("serialized_attachment_backup_payload", void 0), r[50].set("maybe_ooo_supplemental_upload", r[49]), o = [r[50], void 0], r[46] = o[0], r[47] = o[1]
                                            }]) : t.resolve(((function(e) {
                                                t.logger(e).info(e)
                                            })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_ENCRYPTION_FAILED"), r[48] = new t.Map, r[48].set("error_code", t.i64.cast([0, 62])), r[48].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[48].set("error_message", ""), a = [void 0, r[48]], r[46] = a[0], r[47] = a[1]))
                                        }, function(e) {
                                            var t;
                                            return t = [r[46], r[47]], r[39] = t[0], r[40] = t[1], t
                                        }]) : t.resolve(((function(e) {
                                            t.logger(e).info(e)
                                        })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error SUPPLEMENTAL_ENCRYPTION_FAILED"), r[41] = new t.Map, r[41].set("error_code", t.i64.cast([0, 66])), r[41].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[41].set("error_message", ""), a = [void 0, r[41]], r[39] = a[0], r[40] = a[1]))
                                    }, function(e) {
                                        var t;
                                        return t = [r[39], r[40]], r[24] = t[0], r[25] = t[1], t
                                    }]) : t.resolve(((function(e) {
                                        t.logger(e).info(e)
                                    })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error NULL_MAILBOX_ROOT_KEY_V2"), r[26] = new t.Map, r[26].set("error_code", t.i64.cast([0, 27])), r[26].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[26].set("error_message", ""), a = [void 0, r[26]], r[24] = a[0], r[25] = a[1]))
                                }, function(e) {
                                    var t;
                                    return t = [r[24], r[25]], r[21] = t[0], r[22] = t[1], t
                                }]) : t.resolve(((function(e) {
                                    t.logger(e).info(e)
                                })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error SUPPLEMENTAL_KEY_NOT_SET_IN_CONTEXT_TABLE"), r[23] = new t.Map, r[23].set("error_code", t.i64.cast([0, 65])), r[23].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[23].set("error_message", ""), a = [void 0, r[23]], r[21] = a[0], r[22] = a[1]))
                            }, function(e) {
                                var t;
                                return t = [r[21], r[22]], r[19] = t[0], r[20] = t[1], t
                            }]) : t.resolve(((function(e) {
                                t.logger(e).info(e)
                            })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_NOT_FOUND_IN_SUPPLEMENTAL_TABLE"), r[21] = new t.Map, r[21].set("error_code", t.i64.cast([0, 64])), r[21].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[21].set("error_message", ""), a = [void 0, r[21]], r[19] = a[0], r[20] = a[1]))
                        }, function(e) {
                            var t;
                            return t = [r[19], r[20]], r[12] = t[0], r[13] = t[1], t
                        }]) : t.resolve(((function(e) {
                            t.logger(e).info(e)
                        })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error SUPPLEMENTAL_KEY_NOT_SET_IN_CONTEXT_TABLE"), r[14] = new t.Map, r[14].set("error_code", t.i64.cast([0, 65])), r[14].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[14].set("error_message", ""), a = [void 0, r[14]], r[12] = a[0], r[13] = a[1]))
                    }, function(e) {
                        var t;
                        return t = [r[12], r[13]], r[10] = t[0], r[11] = t[1], t
                    }]) : t.sequence([function(o) {
                        return t.i64.eq(e[0], t.i64.cast([0, 4])) ? t.sequence([function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreForBackup.nop"), e[1], e[2]).then(function(e) {
                                var t;
                                return t = e, r[14] = t[0], r[15] = t[1], r[16] = t[2], t
                            })
                        }, function(o) {
                            return t.nativeOperation(n("LSQueryLocalPersistenceStoreTagsForBackup.nop"), e[1], e[2]).then(function(e) {
                                var t;
                                return t = e, r[17] = t[0], t
                            })
                        }, function(o) {
                            var a, i, l;
                            return r[18] = new t.Map, r[18].set("message_tags", r[17]), r[19] = new t.Map, r[19].set("mt", r[18]), t.blobs.neq(r[14], void 0) ? t.sequence([function(o) {
                                return r[22] = e[5].get("message_payload_encryption_keys"), r[23] = r[22].get("payload_key"), t.nativeOperation(n("LSSymmetricEncryptionCreateEncryptedData.nop"), r[23], t.blobs.of_string(["message_thread", "_", e[1]].join("")), r[14]).then(function(e) {
                                    var t;
                                    return t = e, r[24] = t[0], t
                                })
                            }, function(e) {
                                return t.blobs.neq(r[24], void 0) ? t.sequence([function(e) {
                                    return t.nativeOperation(n("LSBase64Encode.nop"), r[24]).then(function(e) {
                                        var t;
                                        return t = e, r[28] = t[0], t
                                    })
                                }, function(e) {
                                    return r[25] = r[28]
                                }]) : t.resolve(r[25] = void 0)
                            }, function(o) {
                                var a;
                                return r[25] !== void 0 ? t.sequence([function(e) {
                                    return r[19] !== void 0 ? t.sequence([function(e) {
                                        return r[31] = r[19].get("mt"), r[31] ? r[32] = !1 : r[32] = !0, r[32] ? t.resolve(r[33] = void 0) : t.sequence([function(e) {
                                            return r[35] = new t.Map, r[36] = r[31].keys(), r[37] = t.i64.of_int32(r[36].length), t.i64.gt(r[37], t.i64.cast([0, 0])) ? t.loopAsync(r[37], function(e) {
                                                return r[38] = e, t.sequence([function(e) {
                                                    return t.nativeTypeOperation("Array", n("LSArrayGetObjectAt"), r[36], r[38]).then(function(e) {
                                                        var t;
                                                        return t = e, r[39] = t[0], r[40] = t[1], t
                                                    })
                                                }, function(e) {
                                                    return r[41] = r[31].get(r[39]), r[35].set(r[39], r[41])
                                                }])
                                            }) : t.resolve()
                                        }, function(e) {
                                            return r[33] = r[35]
                                        }])
                                    }, function(e) {
                                        return r[33] !== void 0 ? (r[35] = t.toJSON(r[33]), r[34] = r[35]) : r[34] = void 0, r[28] = r[34]
                                    }]) : t.resolve(r[28] = void 0)
                                }, function(n) {
                                    var o;
                                    return r[19] !== void 0 ? (r[31] = r[19].get("mooos"), r[29] = r[31]) : r[29] = void 0, r[30] = new t.Map, r[30].set("backup_action", e[0]), r[30].set("protobuf_encrypted", r[25]), r[30].set("supplemental_data_encrypted", void 0), r[30].set("timestamp_ms", e[4]), r[30].set("message_tags", r[28]), r[30].set("serialized_attachment_backup_payload", void 0), r[30].set("maybe_ooo_supplemental_upload", r[29]), o = [r[30], void 0], r[26] = o[0], r[27] = o[1]
                                }]) : t.resolve(((function(e) {
                                    t.logger(e).info(e)
                                })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_ENCRYPTION_FAILED"), r[28] = new t.Map, r[28].set("error_code", t.i64.cast([0, 62])), r[28].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[28].set("error_message", ""), a = [void 0, r[28]], r[26] = a[0], r[27] = a[1]))
                            }, function(e) {
                                var t;
                                return t = [r[26], r[27]], r[20] = t[0], r[21] = t[1], t
                            }]) : t.resolve((r[16] ? ((function(e) {
                                t.logger(e).info(e)
                            })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_ALREADY_DELETED"), r[24] = new t.Map, r[24].set("error_code", t.i64.cast([0, 70])), r[24].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[24].set("error_message", ""), a = [void 0, r[24]], r[22] = a[0], r[23] = a[1]) : ((function(e) {
                                t.logger(e).info(e)
                            })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error PROTOBUF_NOT_FOUND_IN_TOPLEVEL_TABLE"), r[24] = new t.Map, r[24].set("error_code", t.i64.cast([0, 63])), r[24].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[24].set("error_message", ""), i = [void 0, r[24]], r[22] = i[0], r[23] = i[1]), l = [r[22], r[23]], r[20] = l[0], r[21] = l[1]))
                        }, function(e) {
                            var t;
                            return t = [r[20], r[21]], r[12] = t[0], r[13] = t[1], t
                        }]) : t.sequence([function(n) {
                            var o;
                            return t.i64.eq(e[0], t.i64.cast([0, 3])) ? t.sequence([function(e) {
                                return t.resolve(r[16] = void 0)
                            }, function(n) {
                                var o;
                                return r[17] = void 0, r[18] = new t.Map, r[18].set("backup_action", e[0]), r[18].set("protobuf_encrypted", void 0), r[18].set("supplemental_data_encrypted", void 0), r[18].set("timestamp_ms", e[4]), r[18].set("message_tags", r[16]), r[18].set("serialized_attachment_backup_payload", void 0), r[18].set("maybe_ooo_supplemental_upload", r[17]), o = [r[18], void 0], r[14] = o[0], r[15] = o[1]
                            }]) : t.resolve(((function(e) {
                                t.logger(e).info(e)
                            })("[EncryptedBackups][LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure] Returning error UNKNOWN_PROTOBUF_TYPE"), r[16] = new t.Map, r[16].set("error_code", t.i64.cast([0, 60])), r[16].set("stored_procedure", "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure"), r[16].set("error_message", ""), o = [void 0, r[16]], r[14] = o[0], r[15] = o[1]))
                        }, function(e) {
                            var t;
                            return t = [r[14], r[15]], r[12] = t[0], r[13] = t[1], t
                        }])
                    }, function(e) {
                        var t;
                        return t = [r[12], r[13]], r[10] = t[0], r[11] = t[1], t
                    }])
                }, function(e) {
                    var t;
                    return t = [r[10], r[11]], r[2] = t[0], r[3] = t[1], t
                }])
            }, function(e) {
                return r[4] = t.i64.of_float(Date.now()), r[5] = t.i64.random(), r[7] = "Finishing execution. Execution time: ", r[8] = t.i64.to_string(t.i64.sub(r[4], r[0])), r[9] = " ms", r[6] = "", (function(e) {
                    t.logger(e).info(e)
                })(["[EncryptedBackups][loadAndEncryptProtobufWithInputsV2] ", r[6], r[7], r[6], r[8], r[6], r[9]].join("")), t.i64.eq(t.i64.mod_(r[5], t.i64.cast([0, 1e3])), t.i64.cast([0, 0])) ? (r[10] = ",", r[11] = t.createArray(), t.nativeOperation(n("LSLogMebClientEvent.nop"), "loadAndEncryptProtobufWithInputsV2", [r[7], r[10], r[8], r[10], r[9]].join(""), r[11], t.i64.cast([0, 4]))) : t.resolve()
            }, function(e) {
                var t;
                return t = [r[2], r[3]], o[0] = t[0], o[1] = t[1], t
            }])
        }, function(e) {
            return t.resolve(o)
        }])
    }
    e.__sproc_name__ = "LSEncryptedBackupsLoadAndEncryptProtobufWithInputsV2StoredProcedure", e.__tables__ = [], a.exports = e
}), null)