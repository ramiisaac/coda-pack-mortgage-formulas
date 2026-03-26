export type Result<T, E> = Ok<T> | Err<E>;
export interface Ok<T> { ok: true; value: T; }
export interface Err<E> { ok: false; error: E; }
/* eslint-disable no-redeclare */
export const Ok = <T>(value: T): Ok<T> => ({ ok: true, value });
export const Err = <E>(error: E): Err<E> => ({ ok: false, error });
/* eslint-enable no-redeclare */
export const isOk = <T, E>(r: Result<T, E>): r is Ok<T> => r.ok;
export const isErr = <T, E>(r: Result<T, E>): r is Err<E> => !r.ok;
