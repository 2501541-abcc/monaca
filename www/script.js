// パスワードの有効性をチェックする関数 ※この関数はそのまま使用してください
// 引数で受け取ったパスワードが以下の条件を満たす場合に「true」を返す
// 条件を満たさない場合は「false」を返す
// - 英字の大文字、小文字を含む
// - 数字を含む
// - 8文字以上である
function isValidPassword(password) {
  // パスワードに大文字が1文字以上含まれているかチェックする条件
  const hasUpperCase = /[A-Z]/.test(password);

  // パスワードに小文字が1文字以上含まれているかチェックする条件
  const hasLowerCase = /[a-z]/.test(password);

  // パスワードに数字が1文字以上含まれているかチェックする条件
  const hasNumber = /[0-9]/.test(password);

  // パスワードの妥当性を返す
  return hasUpperCase && hasLowerCase && hasNumber && password.length >= 8;
}
