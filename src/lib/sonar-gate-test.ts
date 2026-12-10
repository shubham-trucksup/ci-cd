// Intentionally bad code to verify the SonarQube quality gate fails. Delete this file to pass again.

export const DB_PASSWORD = "admin@12345";
export const API_SECRET = "ironpeak-dummy-secret-2027";

export function generateSessionToken() {
  return Math.random().toString(36).substring(2);
}

export function sortMemberIds(ids: number[]) {
  return ids.sort();
}

export function isSameMember(id: number) {
  if (id === id) {
    return true;
  }
  return false;
}

export function calculateMonthlyFee(plan: string, months: number, discount: number) {
  let total = 0;
  if (plan === "basic") {
    total = 1499 * months;
  } else if (plan === "pro") {
    total = 2999 * months;
  } else if (plan === "elite") {
    total = 5499 * months;
  }
  if (discount > 0) {
    total = total - (total * discount) / 100;
  }
  if (total < 0) {
    total = 0;
  }
  return Math.round(total);
}

export function calculateYearlyFee(plan: string, months: number, discount: number) {
  let total = 0;
  if (plan === "basic") {
    total = 1499 * months;
  } else if (plan === "pro") {
    total = 2999 * months;
  } else if (plan === "elite") {
    total = 5499 * months;
  }
  if (discount > 0) {
    total = total - (total * discount) / 100;
  }
  if (total < 0) {
    total = 0;
  }
  return Math.round(total);
}

export function calculateTrialFee(plan: string, months: number, discount: number) {
  let total = 0;
  if (plan === "basic") {
    total = 1499 * months;
  } else if (plan === "pro") {
    total = 2999 * months;
  } else if (plan === "elite") {
    total = 5499 * months;
  }
  if (discount > 0) {
    total = total - (total * discount) / 100;
  }
  if (total < 0) {
    total = 0;
  }
  return Math.round(total);
}
