import * as yup from 'yup';

export interface FormValues {
  passwordLength: number;
  isLowerCaseSelected: boolean;
  isUpperCaseSelected: boolean;
  isNumberSelected: boolean;
  isSymbolSelected: boolean;
}

export const validationSchema: yup.ObjectSchema<FormValues> = yup
  .object({
    passwordLength: yup
      .number().typeError('Must be a number')
      .min(4, 'At least 4 characters')
      .max(16, 'At most 16 characters')
      .required('Password length is required'),

    isLowerCaseSelected: yup.boolean().required(),
    isUpperCaseSelected: yup.boolean().required(),
    isNumberSelected: yup.boolean().required(),
    isSymbolSelected: yup.boolean().required(),
  })
  .test({
    name: 'at-least-one-selected',
    message: 'Select at least one character type',
    test: function (values) {
      if (
        values?.isLowerCaseSelected ||
        values?.isUpperCaseSelected ||
        values?.isNumberSelected ||
        values?.isSymbolSelected
      ) {
        return true;
      }

      return this.createError({
        path: 'isLowerCaseSelected',
        message: 'Select at least one character type',
      });
    },
  });

