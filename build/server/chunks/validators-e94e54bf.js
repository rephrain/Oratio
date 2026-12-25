function validateNIK(nik) {
  if (!nik)
    return true;
  return /^\d{16}$/.test(nik);
}

export { validateNIK as v };
//# sourceMappingURL=validators-e94e54bf.js.map
