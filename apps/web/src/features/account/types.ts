import type { Me } from "@englow3/api";

/**
 * Hồ sơ người dùng lấy từ backend (`GET /api/user/me/bootstrap`). Lấy thẳng
 * hình dạng của `@englow3/api` thay vì khai báo lại.
 */
export type AccountProfile = Me;

export type AccountProfileResult = {
  profile: AccountProfile | null;
  /**
   * Gọi backend hỏng (backend sập, token hết hạn giữa chừng). Khác hẳn
   * `profile: null` khi chưa đăng nhập - cái này là đang đăng nhập nhưng không
   * lấy được tên, nên UI báo lỗi chứ không đá người dùng về trạng thái khách.
   */
  hasError: boolean;
};
