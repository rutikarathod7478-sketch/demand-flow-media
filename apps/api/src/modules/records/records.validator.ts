import {
  createRecordSchema,
  listRecordsQuerySchema,
  recordIdParamSchema,
} from '@demandflow/shared';

export const createRecordValidation = {
  body: createRecordSchema,
};

export const getRecordByIdValidation = {
  params: recordIdParamSchema,
};

export const listRecordsValidation = {
  query: listRecordsQuerySchema,
};
