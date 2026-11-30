export declare function readProduct(id: string): Promise<{ data: { id: string }; version: number }>;
export declare function readCount(): Promise<{ data: number }>;

export type ResponseData<T> = unknown;
