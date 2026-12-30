import { mkdir, rename, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

/**
 * 値を末尾に改行のある整形済みJSONに変換する
 *
 * @param value - 保存するJSON値
 * @returns 改行で終わるJSON文字列
 */
export function serializeJson(value: unknown): string {
	return `${JSON.stringify(value, null, 2)}\n`;
}

/**
 * 一時ファイルを使って保存先を原子的に置き換える
 *
 * @param path - 保存先のファイルパス
 * @param contents - 保存する内容
 */
export async function writeAtomic(
	path: string,
	contents: string,
): Promise<void> {
	const temporary = `${path}.${process.pid}.tmp`;
	await mkdir(dirname(path), { recursive: true });
	try {
		await writeFile(temporary, contents, "utf8");
		await rename(temporary, path);
	} finally {
		await rm(temporary, { force: true });
	}
}
