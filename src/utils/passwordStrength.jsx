/**
 * Simple password strength evaluator — used for the live strength meter
 * on Signup and Reset Password pages. No hardcoded password lists; purely
 * rule-based scoring so it works for any input.
 */
export const getPasswordStrength = (password = '') => {
  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  const levels = [
    { label: 'Very Weak', color: 'bg-red-500' },
    { label: 'Weak', color: 'bg-orange-500' },
    { label: 'Fair', color: 'bg-amber-500' },
    { label: 'Good', color: 'bg-lime-500' },
    { label: 'Strong', color: 'bg-green-500' },
    { label: 'Very Strong', color: 'bg-emerald-600' },
  ];

  const clampedScore = Math.min(score, levels.length - 1);

  return {
    score: clampedScore,
    percent: (clampedScore / (levels.length - 1)) * 100,
    ...levels[clampedScore],
  };
};