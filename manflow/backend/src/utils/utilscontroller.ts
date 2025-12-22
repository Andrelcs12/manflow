export const validateFields = (fields: Array<unknown>) => {
  const hasInvalidField = fields.some(
    field => field === undefined || field === null || field === ""
  );

  if (hasInvalidField) {
    throw new Error("Campos obrigatórios não preenchidos");
  }
};
