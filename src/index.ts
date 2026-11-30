import { greet } from '@nagiyu/sandbox-common';

/**
 * 利用者に返す挨拶を作る。文言は日本語。
 */
export function greeting(userName: string): string {
  return greet(userName);
}

/**
 * サービスのトップに出す文言を作る。
 */
export function topMessage(userName: string): string {
  return `${greeting(userName)}。sandbox-service-a へようこそ`;
}
