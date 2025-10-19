// Minimal no-op logger placeholder for future extension.
export interface Logger { info(msg: string): void; warn(msg: string): void; error(msg: string): void; }
class ConsoleLogger implements Logger { info(_msg: string){/*noop*/} warn(_msg: string){/*noop*/} error(_msg: string){/*noop*/} }
export const logger: Logger = new ConsoleLogger();
