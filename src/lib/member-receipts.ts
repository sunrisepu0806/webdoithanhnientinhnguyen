export type ReceiptItem = 'shirt' | 'card';
export type MemberReceipts = Record<ReceiptItem, boolean>;
export const emptyReceipts: MemberReceipts = { shirt: false, card: false };
