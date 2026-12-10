const TOKEN_KEY = "accessToken";

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAccessToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);

  console.log("Access token set in tokenStorage");
  console.log("Access token:", token);
}

export function removeAccessToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}