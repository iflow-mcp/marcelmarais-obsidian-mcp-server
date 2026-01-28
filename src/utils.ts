import { existsSync } from "fs";

export const validateVaultPath = (path: string | undefined): string => {
  // 如果命令行参数未提供，尝试从环境变量获取
  const vaultPath = path || process.env.OBSIDIAN_VAULT_PATH;

  if (!vaultPath) {
    throw new Error(
      "Vault path must be provided as a command line argument or OBSIDIAN_VAULT_PATH environment variable.\nUsage: <command> <vault_path>"
    );
  }

  if (!existsSync(vaultPath)) {
    throw new Error(
      `Invalid vault path: "${vaultPath}"\nPlease provide a path to an existing Obsidian vault`
    );
  }

  return vaultPath;
};