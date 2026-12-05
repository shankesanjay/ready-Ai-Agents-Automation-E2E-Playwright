import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export async function readJsonFile<T>(
  filePath: string,
  isExpectedShape: (value: unknown) => value is T
): Promise<T> {
  const absolutePath = resolve(filePath);
  const contents = await readFile(absolutePath, 'utf8');
  const parsed: unknown = JSON.parse(contents);

  if (!isExpectedShape(parsed)) {
    throw new TypeError(`JSON data in "${absolutePath}" does not match the expected shape.`);
  }

  return parsed;
}
