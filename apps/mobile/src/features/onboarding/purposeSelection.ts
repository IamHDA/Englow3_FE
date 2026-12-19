export type PurposeSelection = {
  purposeIds: number[];
  primaryPurposeId: number | null;
};

/**
 * Lựa chọn đủ để gửi đi, hoặc null khi còn thiếu: chọn từ hai mục đích thì phải
 * có mục đích chính nằm trong số đó; chọn một thì đó là mục đích chính. Cùng
 * quy tắc với backend, để nút Tiếp tục chỉ bật khi backend sẽ nhận.
 */
export function purposeSelection(
  selectedIds: number[],
  primaryId: number | null,
): PurposeSelection | null {
  if (selectedIds.length === 0) return null;
  if (selectedIds.length === 1) {
    return { purposeIds: selectedIds, primaryPurposeId: selectedIds[0]! };
  }
  return primaryId !== null && selectedIds.includes(primaryId)
    ? { purposeIds: selectedIds, primaryPurposeId: primaryId }
    : null;
}
